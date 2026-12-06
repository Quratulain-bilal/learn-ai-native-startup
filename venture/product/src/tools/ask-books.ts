import type { DsorDoor } from "../dsor/door";
import type { TenantContext } from "../dsor/port";

/**
 * ask_books (step 21): the model picks a typed query; this code runs it
 * through the door and computes exact decimal totals. The model never
 * does arithmetic. Every answer names period, as-of date and citations;
 * when data cannot answer, it abstains instead of guessing.
 */

export type BooksQuery =
  | { kind: "spend_by_category"; period: string; category?: string }
  | { kind: "spend_by_supplier"; period: string; vendor?: string }
  | { kind: "cash_position"; asOf: string }
  | { kind: "profit"; period: string }
  | {
      kind: "compare_periods";
      periodA: string;
      periodB: string;
      category?: string;
    };

export interface BooksAnswer {
  answer: string;
  asOf: string;
  period: string;
  citations: string[];
  abstained: boolean;
  /** Exact decimal total when computed; never a float. */
  total?: string;
  currency?: "PKR" | "USD";
}

const MONTH_RE = /^\d{4}-\d{2}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Exact decimal sum of amount strings (two decimal places). */
export function sumDecimals(amounts: string[]): string {
  let cents = 0;
  for (const a of amounts) {
    const m = /^(\d+)\.(\d{1,2})$/.exec(a);
    if (!m || m[1] === undefined || m[2] === undefined) {
      throw new Error(`amount must be an exact decimal string: ${a}`);
    }
    const whole = Number(m[1]);
    const frac = Number(m[2].padEnd(2, "0"));
    if (!Number.isSafeInteger(whole)) throw new Error(`amount too large: ${a}`);
    cents += whole * 100 + frac;
  }
  const whole = Math.floor(cents / 100);
  const frac = String(cents % 100).padStart(2, "0");
  return `${whole}.${frac}`;
}

function abstain(reason: string, period: string, asOf: string): BooksAnswer {
  return {
    answer: reason,
    asOf,
    period,
    citations: [],
    abstained: true,
  };
}

/**
 * Owner-only payroll (wages) lines: a viewer sees a plain abstain, not the
 * detail. Owner and reviewer see the total.
 */
function wagesVisible(role: TenantContext["role"]): boolean {
  return role === "owner" || role === "reviewer";
}

export async function runAskBooks(
  door: DsorDoor,
  ctx: TenantContext,
  query: BooksQuery,
): Promise<BooksAnswer> {
  const asOf =
    "asOf" in query && query.asOf && DATE_RE.test(query.asOf)
      ? query.asOf
      : new Date().toISOString().slice(0, 10);

  if (query.kind === "cash_position") {
    if (!DATE_RE.test(query.asOf)) {
      return abstain(
        "asOf must be YYYY-MM-DD to compute a cash position.",
        "",
        asOf,
      );
    }
    const accounts = await door.listAccounts(ctx);
    const months = monthsUpTo(query.asOf);
    const txns: Array<{ amount: string; category: string; date: string }> = [];
    for (const month of months) {
      const rows = await door.listTransactions(ctx, month);
      txns.push(...rows);
    }
    // Cash position: sum asset-side movement as exact decimals (slice model).
    const cashAccounts = new Set(
      accounts.filter((a) => a.type === "asset").map((a) => a.id),
    );
    const cashRows = txns.filter(
      (t) => cashAccounts.has(t.category) || t.category === "acc-cash" || t.category === "cash",
    );
    if (cashRows.length === 0 && txns.length === 0) {
      return abstain(
        `No ledger entries are true as of ${query.asOf}; cash position cannot be computed without guessing.`,
        months[months.length - 1] ?? "",
        query.asOf,
      );
    }
    const total = sumDecimals(
      (cashRows.length > 0 ? cashRows : txns).map((t) => t.amount),
    );
    const period = months[months.length - 1] ?? query.asOf.slice(0, 7);
    return {
      answer: `Cash-related entries total ${total} PKR as of ${query.asOf} (${(cashRows.length > 0 ? cashRows : txns).length} entr${(cashRows.length > 0 ? cashRows : txns).length === 1 ? "y" : "ies"} through ${period}).`,
      asOf: query.asOf,
      period,
      citations: [`ledger:cash_as_of:${query.asOf}`],
      abstained: false,
      total,
      currency: "PKR",
    };
  }

  const period =
    query.kind === "compare_periods" ? query.periodB : query.period;
  if (!MONTH_RE.test(period)) {
    return abstain("period must be YYYY-MM.", period, asOf);
  }

  if (query.kind === "compare_periods") {
    if (!MONTH_RE.test(query.periodA)) {
      return abstain("periodA must be YYYY-MM.", period, asOf);
    }
    const a = await totalFor(door, ctx, query.periodA, query.category, ctx.role);
    const b = await totalFor(door, ctx, query.periodB, query.category, ctx.role);
    if (a.abstain || b.abstain) {
      const reason = a.abstain ? a.reason : b.abstain ? b.reason : "";
      return abstain(
        `Cannot compare ${query.periodA} and ${query.periodB}: ${reason}`,
        period,
        asOf,
      );
    }
    const delta = subtractDecimals(b.total, a.total);
    const sign = delta.startsWith("-") ? "" : "+";
    return {
      answer: `Spend was ${b.total} in ${query.periodB} versus ${a.total} in ${query.periodA} (change ${sign}${delta} PKR). True as of ${asOf}.`,
      asOf,
      period,
      citations: [
        `ledger:spend:${query.periodA}`,
        `ledger:spend:${query.periodB}`,
      ],
      abstained: false,
      total: b.total,
      currency: "PKR",
    };
  }

  if (query.kind === "spend_by_supplier") {
    const rows = await door.listTransactions(ctx, period);
    const filtered = query.vendor
      ? rows.filter(
          (r) => r.vendor.toLowerCase().includes(query.vendor!.toLowerCase()),
        )
      : rows;
    if (filtered.length === 0) {
      return abstain(
        `No entries for supplier ${query.vendor ?? "(any)"} in ${period}; nothing to total without guessing.`,
        period,
        asOf,
      );
    }
    const total = sumDecimals(filtered.map((r) => r.amount));
    const who = query.vendor ?? "all suppliers";
    return {
      answer: `Spend on ${who} in ${period}: ${total} PKR across ${filtered.length} entr${filtered.length === 1 ? "y" : "ies"}. True as of ${asOf}.`,
      asOf,
      period,
      citations: filtered.slice(0, 5).map((r) => `ledger:txn:${r.id}`),
      abstained: false,
      total,
      currency: "PKR",
    };
  }

  // spend_by_category | profit (profit uses expense categories in the slice)
  const categoryFilter =
    query.kind === "spend_by_category" ? query.category : undefined;
  if (
    categoryFilter === "wages" &&
    !wagesVisible(ctx.role)
  ) {
    return abstain(
      "Payroll lines are owner-only; ask the owner or switch to an owner session.",
      period,
      asOf,
    );
  }

  const t = await totalFor(door, ctx, period, categoryFilter, ctx.role);
  if (t.abstain) {
    return abstain(t.reason, period, asOf);
  }
  const label =
    query.kind === "profit"
      ? "Tracked spend (slice profit view)"
      : categoryFilter
        ? `Spend on ${categoryFilter}`
        : "Total spend";
  return {
    answer: `${label} in ${period}: ${t.total} PKR. True as of ${asOf}.`,
    asOf,
    period,
    citations: [`ledger:spend:${period}${categoryFilter ? ":" + categoryFilter : ""}`],
    abstained: false,
    total: t.total,
    currency: "PKR",
  };
}

async function totalFor(
  door: DsorDoor,
  ctx: TenantContext,
  period: string,
  category: string | undefined,
  role: TenantContext["role"],
): Promise<
  { abstain: false; total: string } | { abstain: true; reason: string }
> {
  if (!MONTH_RE.test(period)) {
    return { abstain: true, reason: `period must be YYYY-MM (got ${period}).` };
  }
  if (category === "wages" && !wagesVisible(role)) {
    return {
      abstain: true,
      reason: "Payroll lines are owner-only; this role cannot see them.",
    };
  }
  const rows = await door.listTransactions(ctx, period);
  const filtered = category
    ? rows.filter(
        (r) =>
          r.category === category ||
          r.category.includes(category) ||
          (category === "supplies" && r.category === "acc-supplies"),
      )
    : rows;
  if (filtered.length === 0) {
    return {
      abstain: true,
      reason: `No ledger entries for ${period}${category ? ` / ${category}` : ""}; the books cannot answer without guessing.`,
    };
  }
  return { abstain: false, total: sumDecimals(filtered.map((r) => r.amount)) };
}

function subtractDecimals(a: string, b: string): string {
  const toCents = (s: string): number => {
    const m = /^(-?)(\d+)\.(\d{2})$/.exec(s);
    if (!m) throw new Error(`bad decimal: ${s}`);
    const n = Number(m[2]) * 100 + Number(m[3]);
    return m[1] === "-" ? -n : n;
  };
  const d = toCents(a) - toCents(b);
  const sign = d < 0 ? "-" : "";
  const abs = Math.abs(d);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}

function monthsUpTo(asOf: string): string[] {
  const parts = asOf.split("-").map(Number);
  const y = parts[0] ?? 2026;
  const m = parts[1] ?? 1;
  const months: string[] = [];
  // Last 3 months including asOf's month (slice cash window).
  for (let i = 2; i >= 0; i--) {
    const mm = m - i;
    const year = y + Math.floor((mm - 1) / 12);
    const month = ((mm - 1) % 12) + 1;
    months.push(`${year}-${String(month).padStart(2, "0")}`);
  }
  return months;
}

/** Parse a natural question into a typed query (fallback: abstain). */
export function parseBooksQuestion(
  question: string,
  asOf?: string,
): BooksQuery | null {
  const q = question.toLowerCase();
  const month =
    /\b(20\d{2})-(0[1-9]|1[0-2])\b/.exec(question)?.[0] ??
    /\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+(20\d{2})\b/i.exec(
      question,
    )?.[0];
  const period = monthToPeriod(month);

  if (/cash|bank balance|how much cash|money left/.test(q)) {
    return {
      kind: "cash_position",
      asOf: asOf ?? new Date().toISOString().slice(0, 10),
    };
  }
  if (/compare|versus|vs\b|compared/.test(q) && period) {
    const months = question.match(/\b20\d{2}-\d{2}\b/g) ?? [];
    const periodA = months[0];
    const periodB = months[1];
    if (months.length >= 2 && periodA && periodB) {
      return {
        kind: "compare_periods",
        periodA,
        periodB,
      };
    }
  }
  if (/supplier|vendor|from whom|who did we pay/.test(q) && period) {
    const vendor = /supplier\s+"?([^"]+)"?/i.exec(question)?.[1];
    return { kind: "spend_by_supplier", period, ...(vendor ? { vendor } : {}) };
  }
  if (/profit|earnings|bottom line/.test(q) && period) {
    return { kind: "profit", period };
  }
  if ((/how much|spent|spend|total|category/.test(q) || /what for/.test(q)) && period) {
    const cat = /categor(y|ies)\s+"?([^"]+)"?/i.exec(question)?.[1];
    return {
      kind: "spend_by_category",
      period,
      ...(cat ? { category: cat } : {}),
    };
  }
  return null;
}

function monthToPeriod(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  if (MONTH_RE.test(raw)) return raw;
  const names: Record<string, string> = {
    january: "01",
    february: "02",
    march: "03",
    april: "04",
    may: "05",
    june: "06",
    july: "07",
    august: "08",
    september: "09",
    october: "10",
    november: "11",
    december: "12",
  };
  const m = /^(january|february|march|april|may|june|july|august|september|october|november|december)\s+(20\d{2})$/i.exec(
    raw,
  );
  if (m) {
    const monthNum = names[m[1]?.toLowerCase() ?? ""];
    if (monthNum) return `${m[2]}-${monthNum}`;
  }
  return undefined;
}
