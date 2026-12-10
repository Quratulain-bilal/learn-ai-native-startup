---
type: Document
title: "Udhaar: Part Payments, Returns and Doubtful Balances"
description: "A part payment reduces the balance by what was paid, a return against udhaar reduces the receivable, and only the owner marks a balance doubtful."
status: stable
generated:
  by: human:expert
  at: 2026-12-11T10:00:00Z
ksor:
  audience: [public]
  owner: human:expert
  approval:
    by: human:expert
    at: 2026-12-11T10:00:00Z

---

1. A part payment reduces the balance by what was paid; the rest stays owed.
2. A return against an udhaar sale reduces that customer's udhaar; it never pays out cash.
3. The system only **reminds** about an old balance; the "doubtful" mark is set **by the owner**, never by the worker, and stays visible with the date and reason.

## Where it came from

- Edge cases `ec-udhaar-1` (half the udhaar paid), `ec-udhaar-4` (goods returned that were bought on udhaar), `ec-udhaar-5` (an old udhaar that may never come back). The expert's answers, translated: "Reduce it by what was received, the rest continues." / "Reduce the customer's udhaar, not cash." / "Ask the owner and mark it separately as doubtful."
- The expert's review (2026-12-10), translated: "Approved. One change: the system should not mark 'doubtful' by itself - it only reminds. The owner sets the mark."
- The expert's Urdu original: `venture/ksor/drafts/udhaar-repayments-returns-and-doubtful-balances.md`.

## Open questions for the expert

When a reminder is due, and whether a doubtful balance ever moves to bad debt (and when).
