// Failure tests: written from SPEC.md before any implementation exists.
// Every test fails until match.ts is correct. Do not edit to make them pass.

import { describe, expect, it } from "vitest";
import { matchBankLine } from "./match.js";
import type { BankLine, RecordedTxn } from "./match.js";

const line = (over: Partial<BankLine> = {}): BankLine => ({
  amount: -4250.0,
  date: "2026-03-05",
  reference: "",
  description: "METRO FLOUR SUPPLY",
  ...over,
});

const txn = (over: Partial<RecordedTxn> = {}): RecordedTxn => ({
  id: "T1",
  amount: 4250.0,
  direction: "DR",
  date: "2026-03-05",
  reference: "",
  ...over,
});

describe("matchBankLine", () => {
  it("case 1: exact amount, same day, no references -> matched", () => {
    expect(matchBankLine(line(), [txn()])).toEqual({ status: "matched", txnId: "T1" });
  });

  it("case 2: date 3 days later (boundary) -> matched", () => {
    expect(matchBankLine(line(), [txn({ date: "2026-03-08" })])).toEqual({
      status: "matched",
      txnId: "T1",
    });
  });

  it("case 3: date 4 days apart -> no_match", () => {
    expect(matchBankLine(line(), [txn({ date: "2026-03-09" })])).toEqual({
      status: "no_match",
    });
  });

  it("case 4: amount off by 0.01 -> no_match", () => {
    expect(matchBankLine(line(), [txn({ amount: 4250.01 })])).toEqual({
      status: "no_match",
    });
  });

  it("case 5: two candidates both pass -> ambiguous with sorted ids", () => {
    const result = matchBankLine(line(), [
      txn({ id: "T9" }),
      txn({ id: "T2" }),
    ]);
    expect(result).toEqual({ status: "ambiguous", txnIds: ["T2", "T9"] });
  });

  it("case 6: split payment — line equals neither half alone -> no_match", () => {
    expect(
      matchBankLine(line({ amount: -4250.0 }), [
        txn({ id: "A", amount: 2125.0 }),
        txn({ id: "B", amount: 2125.0 }),
      ]),
    ).toEqual({ status: "no_match" });
  });

  it("case 7: refund — CR line (positive) matches recorded CR refund magnitude -> matched", () => {
    expect(
      matchBankLine(line({ amount: 4250.0, description: "REFUND METRO" }), [
        txn({ direction: "CR" }),
      ]),
    ).toEqual({ status: "matched", txnId: "T1" });
  });

  it("case 8: 10x red herring (4250 vs 425.00) -> no_match", () => {
    expect(matchBankLine(line(), [txn({ amount: 425.0 })])).toEqual({
      status: "no_match",
    });
  });

  it("case 9: empty candidates -> no_match, no throw", () => {
    expect(matchBankLine(line(), [])).toEqual({ status: "no_match" });
  });

  it("case 10: references differ -> no_match", () => {
    expect(
      matchBankLine(line({ reference: "INV-1042" }), [
        txn({ reference: "INV-9999" }),
      ]),
    ).toEqual({ status: "no_match" });
  });

  it("case 11: line has reference, candidate has none -> no_match", () => {
    expect(
      matchBankLine(line({ reference: "INV-1042" }), [txn({ reference: "" })]),
    ).toEqual({ status: "no_match" });
  });

  // Added after REVIEW.md: an unreadable date must not silent-pass.
  it("case 12: invalid txn date -> no_match, not a silent match", () => {
    expect(matchBankLine(line(), [txn({ date: "not-a-date" })])).toEqual({
      status: "no_match",
    });
  });

  it("case 13: invalid line date -> no_match", () => {
    expect(matchBankLine(line({ date: "garbage" }), [txn()])).toEqual({
      status: "no_match",
    });
  });

  // Added after co-founder challenge: direction must agree.
  it("case 14: CR refund line vs DR expense txn, same amount/date -> no_match", () => {
    expect(
      matchBankLine(line({ amount: 4250.0, description: "REFUND" }), [
        txn({ direction: "DR" }),
      ]),
    ).toEqual({ status: "no_match" });
  });
});
