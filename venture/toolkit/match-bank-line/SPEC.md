# SPEC: matchBankLine

One page. What the function must do, before any code exists.

## What it takes

```ts
type BankLine = {
  amount: number;        // signed: negative = money out (DR), positive = money in (CR)
  date: string;          // ISO date, e.g. "2026-03-05"
  reference: string;     // e.g. "INV-1042"; empty string if none
  description: string;   // raw text from the bank
};

type RecordedTxn = {
  id: string;
  amount: number;        // always positive magnitude in the books
  direction: "DR" | "CR"; // DR = money out (expense), CR = money in (deposit/refund)
  date: string;          // ISO date the txn was recorded
  reference: string;     // "" if none
};

function matchBankLine(line: BankLine, candidates: RecordedTxn[]): MatchResult
```

## What it returns

```ts
type MatchResult =
  | { status: "matched"; txnId: string }
  | { status: "ambiguous"; txnIds: string[] }   // more than one equally good match
  | { status: "no_match" };
```

## Rules (in order)

1. **Amount and direction:** the absolute value of `line.amount` must equal `txn.amount` exactly (to the cent), and the direction must agree: a DR line (negative, money out) matches only a DR txn; a CR line (positive, money in) matches only a CR txn. A refund is a CR line against a CR txn — never against a same-sized expense.
2. **Date:** `txn.date` must be within **3 days** of `line.date` (inclusive: difference of 0, 1, 2 or 3 days; either direction).
3. **Reference:** if `line.reference` is non-empty, `txn.reference` must also be non-empty and equal (case-insensitive). A line with a reference never matches a txn with no reference. If the line has no reference, reference is ignored (amount and date decide).
4. **Tie-break:** if more than one candidate passes rules 1–3, return `ambiguous` with all matching ids sorted ascending. Never pick one silently.
5. **No candidate passes all rules** → `no_match`.
6. **Empty `candidates`** → `no_match` (never throw).

## Cases (at least six, awkward ones marked)

| # | Case | Expect |
|---|------|--------|
| 1 | Exact amount, same day, no references | `matched` |
| 2 | Amount matches, date 3 days later | `matched` (boundary) |
| 3 | Amount matches, date 4 days apart | `no_match` |
| 4 | Amount off by 0.01 | `no_match` |
| 5 | Two candidates both pass all rules | `ambiguous`, both ids sorted |
| 6 | Split payment: line amount equals neither half alone | `no_match` |
| 7 | Refund: CR line (positive) vs recorded refund with same magnitude, date ok | `matched` |
| 8 | Currency-sized red herring: same digits but line is 10x the txn (4250 vs 425.00) | `no_match` |
| 9 | Empty candidates list | `no_match` |
| 10 | References differ ("INV-1042" vs "INV-9999"), amount and date ok | `no_match` |
| 11 | Line has reference "INV-1042", candidate has none (""), amount and date ok | `no_match` (decided: a line with a reference never matches a silent txn) |
| 12 | Invalid txn date ("not-a-date"), amount ok | `no_match` (unreadable is not within three days) |
| 13 | Invalid line date ("garbage"), amount ok | `no_match` |
| 14 | CR line +4250 (refund) vs DR txn 4250 (same amount, date, no ref) | `no_match` — direction must agree |

Awkward ones marked: **5 (ambiguous), 6 (split), 7 (refund sign), 8 (10x red herring), 11 (reference on one side only), 14 (direction mismatch)**.

## Out of scope

- Parsing raw CSV/bank text (caller does that).
- Currency conversion.
- Choosing among ambiguous matches (caller decides).
