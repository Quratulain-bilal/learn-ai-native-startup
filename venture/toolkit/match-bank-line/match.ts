// Implementation for SPEC.md. Tests in match.test.ts decide what is correct.
// Amount: exact to the cent (integer cents, no float drift).
// Date: within 3 days either direction, inclusive.
// Reference: a line with a reference never matches a txn with none.

export type BankLine = {
  amount: number;
  date: string;
  reference: string;
  description: string;
};

export type RecordedTxn = {
  id: string;
  amount: number;
  direction: "DR" | "CR";
  date: string;
  reference: string;
};

export type MatchResult =
  | { status: "matched"; txnId: string }
  | { status: "ambiguous"; txnIds: string[] }
  | { status: "no_match" };

function toCents(n: number): number {
  // Round to nearest cent so 4250.00 vs 4250.0000001 still compares equal,
  // while 4250.00 vs 4250.01 stays different.
  return Math.round(n * 100);
}

function daysApart(a: string, b: string): number | null {
  const t1 = new Date(a).getTime();
  const t2 = new Date(b).getTime();
  // Unreadable date is not "within three days" — reject, never silent-pass.
  if (Number.isNaN(t1) || Number.isNaN(t2)) return null;
  return Math.round(Math.abs(t1 - t2) / 86_400_000);
}

function refsEqual(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function matchBankLine(
  line: BankLine,
  candidates: RecordedTxn[],
): MatchResult {
  if (candidates.length === 0) return { status: "no_match" };

  const lineCents = toCents(Math.abs(line.amount));
  const lineRef = line.reference.trim();

  const matches = candidates.filter((txn) => {
    if (toCents(txn.amount) !== lineCents) return false;
    // SPEC rule 1: direction must agree (DR line vs DR txn, CR vs CR).
    const lineDir = line.amount < 0 ? "DR" : "CR";
    if (txn.direction !== lineDir) return false;
    const days = daysApart(line.date, txn.date);
    if (days === null || days > 3) return false;
    // SPEC rule 3: line with a reference needs an equal, non-empty txn reference.
    if (lineRef !== "" && (txn.reference.trim() === "" || !refsEqual(lineRef, txn.reference))) {
      return false;
    }
    return true;
  });

  if (matches.length === 0) return { status: "no_match" };
  if (matches.length > 1) {
    const txnIds = matches.map((t) => t.id).sort();
    return { status: "ambiguous", txnIds };
  }
  return { status: "matched", txnId: matches[0]!.id };
}
