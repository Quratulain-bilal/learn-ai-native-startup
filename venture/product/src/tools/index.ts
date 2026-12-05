import { z } from "zod";

/**
 * Shared tool layer: one definition, two callers (the worker and the MCP server).
 * Each tool carries what the model needs to choose it, what the code needs to
 * validate it, and what the door needs to authorise it.
 */

export type ToolRole = "viewer" | "reviewer" | "owner";

export interface ToolDefinition<
  Input extends z.ZodType = z.ZodType,
  Output = unknown,
> {
  name: string;
  description: string;
  input: Input;
  /** Short text summary the model sees first; the structured payload follows. */
  outputSummary: string;
  role: ToolRole;
  readOnly: boolean;
  /** Destructive tools need at least the reviewer role. */
  destructive: boolean;
  execute: (args: z.infer<Input>) => Promise<Output>;
}

export const rolesAtLeast = (have: ToolRole, need: ToolRole): boolean => {
  const order: ToolRole[] = ["viewer", "reviewer", "owner"];
  return order.indexOf(have) >= order.indexOf(need);
};

// ---------------------------------------------------------------------------
// Read-only tools
// ---------------------------------------------------------------------------

export const listTransactions: ToolDefinition<
  z.ZodObject<{ month: z.ZodString }>,
  { month: string; entries: Array<{ date: string; vendor: string; amount: string; currency: string }> }
> = {
  name: "list_transactions",
  description:
    "List a month's recorded transactions for the signed-in company. Use when the user asks what was recorded, spent or received in a period. Read-only. Does not guess missing months: an empty list means no entries exist for that month.",
  input: z.object({ month: z.string().regex(/^\d{4}-\d{2}$/, "month must be YYYY-MM") }),
  outputSummary: "Transactions for the month, each with date, vendor, exact amount and currency.",
  role: "viewer",
  readOnly: true,
  destructive: false,
  execute: async ({ month }) => ({ month, entries: [] }),
};

export const suggestCategory: ToolDefinition<
  z.ZodObject<{ vendor: z.ZodString; description: z.ZodString }>,
  { category: string; ruleDocument: string; ruleVersion: string } | { needsExpert: true }
> = {
  name: "suggest_category",
  description:
    "Suggest a bookkeeping category for a vendor and description, using only the expert's approved rules. Use when recording or reviewing an expense that has no category yet. Read-only. Returns the rule document and version it relied on, or says the expert has no rule for it — never invents a category.",
  input: z.object({
    vendor: z.string().min(1).max(200),
    description: z.string().min(1).max(500),
  }),
  outputSummary: "A category with the approved rule that supports it, or an explicit 'needs expert'.",
  role: "viewer",
  readOnly: true,
  destructive: false,
  execute: async () => ({ needsExpert: true as const }),
};

export const askBooks: ToolDefinition<
  z.ZodObject<{
    question: z.ZodString;
    asOf: z.ZodOptional<z.ZodString>;
  }>,
  {
    answer: string;
    asOf: string;
    period: string;
    citations: string[];
    abstained: boolean;
  }
> = {
  name: "ask_books",
  description:
    "Answer a financial question from the signed-in company's books: totals by category or supplier, cash position, profit for a period, comparisons between periods. Use when the user asks how much, what for, cash left, or how this month compared. The model never does arithmetic — the code computes exact decimals. Every answer names its period, the date it is true as of, and the entries behind it; if the data cannot answer, it says so instead of guessing. Read-only.",
  input: z.object({
    question: z.string().min(1).max(500),
    asOf: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "asOf must be YYYY-MM-DD")
      .optional(),
  }),
  outputSummary: "A cited answer with period, as-of date, and whether it abstained.",
  role: "viewer",
  readOnly: true,
  destructive: false,
  execute: async () => ({
    answer: "",
    asOf: new Date().toISOString().slice(0, 10),
    period: "",
    citations: [],
    abstained: true,
  }),
};

// ---------------------------------------------------------------------------
// Write tools (side effects go through the DSoR door only)
// ---------------------------------------------------------------------------

const receiptInput = z.object({
  contentBase64: z.string().min(1),
  contentType: z.enum(["image/jpeg", "image/png", "application/pdf"]),
  extracted: z
    .object({
      vendor: z.string().optional(),
      occurredOn: z.string().optional(),
      amount: z.string().optional(),
      currency: z.enum(["PKR", "USD"]).optional(),
      tax: z.string().optional(),
    })
    .nullish(),
});

const recordExpenseInput = z.object({
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, "amount must be an exact decimal string"),
  currency: z.enum(["PKR", "USD"]),
  vendor: z.string().min(1).max(200),
  category: z.string().min(1).max(100),
  occurredOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "occurredOn must be YYYY-MM-DD"),
  receipt: receiptInput.optional(),
  idempotencyKey: z.string().min(8).max(200),
});

type RecordExpenseInput = z.infer<typeof recordExpenseInput>;

export const recordExpense: ToolDefinition<
  typeof recordExpenseInput,
  {
    expenseId: string;
    recorded: boolean;
    duplicate: boolean;
    evidence: "evidenced" | "claimed-unverified";
    needsApproval?: boolean;
    question?: string;
  }
> = {
  name: "record_expense",
  description:
    "Record one expense for the signed-in company through the governed door. Use when the owner states what they paid, ideally with a receipt. Requires an idempotency key so a retry never records twice. Amount must be an exact decimal string with its currency — never a float. A receipt is stored as evidence under the company key; if it cannot be read, ask the owner for the missing fields instead of guessing. The same supplier, date and amount is flagged as a possible duplicate. At or above the approval threshold the expense waits for the reviewer on a signed link and is not posted. Destructive: changes the books.",
  input: recordExpenseInput,
  outputSummary:
    "The expense ID, whether it was recorded, duplicate flag, evidence status, and a question or approval when the flow cannot finish alone.",
  role: "reviewer",
  readOnly: false,
  destructive: true,
  execute: async () => ({
    expenseId: "",
    recorded: false,
    duplicate: false,
    evidence: "claimed-unverified" as const,
  }),
};

// Keep the inferred type exported for callers that annotate arguments.
export type { RecordExpenseInput };

export const requestApproval: ToolDefinition<
  z.ZodObject<{
    matterId: z.ZodString;
    reviewerId: z.ZodString;
    summary: z.ZodString;
    idempotencyKey: z.ZodString;
  }>,
  { approvalId: string; signedLink: string; expiresAt: string }
> = {
  name: "request_approval",
  description:
    "Open an approval for a named reviewer on a signed, expiring link. Use when a rule requires sign-off before a close or a post. The reviewer must be signed in to the right company; nothing runs while it waits. Returns the approval ID, the link and its expiry. Destructive: starts a workflow that can post.",
  input: z.object({
    matterId: z.string().min(1).max(200),
    reviewerId: z.string().min(1).max(200),
    summary: z.string().min(1).max(1000),
    idempotencyKey: z.string().min(8).max(200),
  }),
  outputSummary: "Approval ID, signed link and expiry timestamp.",
  role: "reviewer",
  readOnly: false,
  destructive: true,
  execute: async () => ({ approvalId: "", signedLink: "", expiresAt: "" }),
};

export const postEntries: ToolDefinition<
  z.ZodObject<{
    period: z.ZodString;
    entries: z.ZodArray<
      z.ZodObject<{
        date: z.ZodString;
        account: z.ZodString;
        debit: z.ZodOptional<z.ZodString>;
        credit: z.ZodOptional<z.ZodString>;
        currency: z.ZodEnum<{ PKR: "PKR"; USD: "USD" }>;
      }>
    >;
    idempotencyKey: z.ZodString;
  }>,
  { posted: boolean; period: string; entryCount: number }
> = {
  name: "post_entries",
  description:
    "Post balanced journal entries for a period through the governed door. Use only after the close is approved by the named reviewer. Requires an idempotency key: a retry after a crash posts nothing new. Amounts are exact decimal strings with a currency. Destructive: changes the ledger.",
  input: z.object({
    period: z.string().regex(/^\d{4}-\d{2}$/, "period must be YYYY-MM"),
    entries: z
      .array(
        z.object({
          date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
          account: z.string().min(1).max(100),
          debit: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
          credit: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
          currency: z.enum(["PKR", "USD"]),
        }),
      )
      .min(1)
      .max(500),
    idempotencyKey: z.string().min(8).max(200),
  }),
  outputSummary: "Whether the entries were posted, the period, and how many entries.",
  role: "reviewer",
  readOnly: false,
  destructive: true,
  execute: async () => ({ posted: false, period: "", entryCount: 0 }),
};

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------

export const TOOL_REGISTRY = {
  list_transactions: listTransactions,
  suggest_category: suggestCategory,
  ask_books: askBooks,
  record_expense: recordExpense,
  request_approval: requestApproval,
  post_entries: postEntries,
} as const;

export type ToolName = keyof typeof TOOL_REGISTRY;

export const toolNames = Object.keys(TOOL_REGISTRY) as ToolName[];
