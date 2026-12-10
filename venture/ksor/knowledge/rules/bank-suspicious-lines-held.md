---
type: Document
title: "Bank Lines That Look Repeated Are Held, Not Decided"
description: "A bank line that appears twice or looks unusual is held for the owner's answer, stays on a held list, and never enters the books unasked."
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

If a bank line appears twice (for example a refund) or looks unusual, hold it and ask the owner. Until the answer comes, that line does not enter the books.

- A held line never disappears: it sits in a "held" list until it is answered.
- The difference between the bank's balance and our books is shown plainly beside it.
- If no answer comes by the month end, the close conditions in `close-checks.md` apply (no close on incomplete data).

## Where it came from

- Edge cases `ec-bank-1` (the bank showed one refund twice) and `ec-bank-3` (same supplier and amount twice). The expert's answers, translated: "Record one refund, hold the second line as doubtful and ask." and "Ask the owner: a second purchase, or twice by mistake?"
- The expert's review (2026-12-10), translated: "A held line must not vanish - show it in a 'held' list. And because of it, the difference between the bank balance and our books should be shown plainly."
- The expert's Urdu original: `venture/ksor/drafts/bank-suspicious-lines-held.md`.

## Open question for the expert

The exact question shown to the owner, and how a held line is cleared later.
