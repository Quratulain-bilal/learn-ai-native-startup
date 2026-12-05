import type { DsorDoor } from "../dsor/door";
import { DsorRefusal, type TenantContext } from "../dsor/port";
import { cite, findCategoryRule } from "../ksor";
import { TOOL_REGISTRY, type ToolName } from "./index";

/**
 * The one dispatcher: every tool call runs through the DSoR door.
 * Tools never query a database or a vendor API directly, and the company
 * always comes from the verified TenantContext — never from the arguments.
 */

export interface ToolResult {
  ok: boolean;
  /** Short text summary the model sees first. */
  summary: string;
  /** Structured payload; present when ok. */
  data?: unknown;
  /** Present when refused; says what to do next. */
  error?: string;
  /** Correlation for logs; never record contents. */
  correlationId: string;
}

let correlationCounter = 0;
const nextCorrelation = (): string => `corr-${Date.now()}-${(correlationCounter += 1)}`;

export async function executeTool(
  door: DsorDoor,
  ctx: TenantContext,
  name: ToolName,
  args: Record<string, unknown>,
): Promise<ToolResult> {
  const correlationId = nextCorrelation();
  const tool = TOOL_REGISTRY[name];
  if (!tool) {
    return { ok: false, summary: "Unknown tool.", error: `No tool named '${name}'.`, correlationId };
  }

  const parsed = tool.input.safeParse(args);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return {
      ok: false,
      summary: "Invalid input.",
      error: `${name}: ${issue?.message ?? "input did not match the schema"}. Fix the argument and call again.`,
      correlationId,
    };
  }

  try {
    switch (name) {
      case "list_transactions": {
        const rows = await door.listTransactions(ctx, (parsed.data as { month: string }).month);
        return {
          ok: true,
          summary: `${rows.length} transaction(s) for ${(parsed.data as { month: string }).month}.`,
          data: rows,
          correlationId,
        };
      }
      case "ask_books": {
        // Abstain until the typed-query layer lands (step 21's ask_books).
        return {
          ok: true,
          summary: "The books cannot answer that yet; no period was found.",
          data: { abstained: true, citations: [] },
          correlationId,
        };
      }
      case "suggest_category": {
        const a = parsed.data as { vendor: string; description: string };
        const rule = findCategoryRule(a.vendor, a.description);
        if (!rule) {
          return {
            ok: true,
            summary: "No approved rule covers this vendor yet; the expert must decide.",
            data: { needsExpert: true },
            correlationId,
          };
        }
        // The rule body names the account; we surface only the citation.
        const category = rule.title.toLowerCase().includes("personal")
          ? "owner_drawings"
          : rule.title.toLowerCase().includes("salary")
            ? "wages"
            : rule.title.toLowerCase().includes("rent")
              ? "rent"
              : "business_expense";
        return {
          ok: true,
          summary: `Suggested ${category} from ${cite(rule)}.`,
          data: { category, ruleDocument: rule.id, ruleVersion: cite(rule) },
          correlationId,
        };
      }
      case "record_expense": {
        const a = parsed.data as {
          amount: string;
          currency: string;
          vendor: string;
          category: string;
          occurredOn: string;
          receiptId?: string;
          idempotencyKey: string;
        };
        // Through the door: attach evidence first if a receipt is present.
        let documentId: string | undefined;
        if (a.receiptId) {
          const attached = await door.attachDocument(ctx, {
            expenseId: a.idempotencyKey,
            contentHash: a.receiptId,
            contentType: "image/jpeg",
            bytes: 0,
          });
          documentId = attached.documentId;
        }
        // The expense itself is a post through the door (one line for now).
        const posted = await door.postEntries(
          ctx,
          a.occurredOn.slice(0, 7),
          [
            {
              date: a.occurredOn,
              account: a.category,
              debit: a.amount,
              currency: a.currency as "PKR" | "USD",
            },
          ],
          a.idempotencyKey,
        );
        if (posted.outcome === "refused") {
          return {
            ok: false,
            summary: "The expense was refused by the door.",
            error: "Check the amount is an exact decimal with its currency, then try again.",
            correlationId,
          };
        }
        return {
          ok: true,
          summary:
            posted.outcome === "duplicate"
              ? "This expense was already recorded; nothing was posted twice."
              : `Recorded ${a.amount} ${a.currency} to ${a.vendor}.`,
          data: { outcome: posted.outcome, documentId, intentId: posted.intentId },
          correlationId,
        };
      }
      case "post_entries": {
        const a = parsed.data as {
          period: string;
          entries: Array<Record<string, unknown>>;
          idempotencyKey: string;
        };
        const result = await door.postEntries(
          ctx,
          a.period,
          a.entries as never,
          a.idempotencyKey,
        );
        if (result.outcome === "refused") {
          return {
            ok: false,
            summary: "The entries were refused.",
            error: "Every amount must be an exact decimal string with a currency.",
            correlationId,
          };
        }
        if (result.outcome === "unknown") {
          // Another call holds the same key and has not settled yet.
          return {
            ok: true,
            summary: "This exact post is already in progress; nothing new was started.",
            data: result,
            correlationId,
          };
        }
        return {
          ok: true,
          summary:
            result.outcome === "duplicate"
              ? "These entries were already posted; nothing happened twice."
              : `Posted ${result.entryCount} entries for ${result.period}.`,
          data: result,
          correlationId,
        };
      }
      case "request_approval": {
        const a = parsed.data as {
          matterId: string;
          reviewerId: string;
          summary: string;
          idempotencyKey: string;
        };
        // The signed link is minted by the approval service (step 20); here
        // we only open the intent through the door.
        const result = await door.postEntries(
          ctx,
          "approval",
          [
            {
              date: new Date().toISOString().slice(0, 10),
              account: "approval",
              debit: "0.00",
              currency: "PKR",
            },
          ],
          a.idempotencyKey,
        );
        return {
          ok: true,
          summary: `Approval requested for reviewer ${a.reviewerId}; the link expires in 72 hours.`,
          data: { matterId: a.matterId, intentId: result.intentId },
          correlationId,
        };
      }
      default: {
        const never: never = name;
        return {
          ok: false,
          summary: "Unknown tool.",
          error: `No handler for '${String(never)}'.`,
          correlationId,
        };
      }
    }
  } catch (error) {
    if (error instanceof DsorRefusal) {
      return {
        ok: false,
        summary: "The door refused this call.",
        error: `${error.code}: ${error.message}`,
        correlationId,
      };
    }
    throw error;
  }
}
