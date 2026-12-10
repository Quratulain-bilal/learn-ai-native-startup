---
type: Document
title: "A Credit Note Reverses the Invoice It Belongs To"
description: "A credit note is matched to the invoice it reverses and says which month's figures changed, and is never booked as new income."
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

A credit note is matched to the invoice it reverses, and the worker says which month's figures changed as a result. It is never booked as new income of the current month.

If the original invoice cannot be found, the credit note is never booked as new income: it is held and the owner is asked. If its month is already closed, the correction path of `corrections-after-close.md` applies.

## Where it came from

- Edge case `ec-bank-2`. The expert's answer, translated from Urdu: "Match it to the previous invoice and say which month's figures changed."
- The expert's review (2026-12-10), translated: "Approved. If the real invoice is not found, do not write the credit note as new income - hold it and ask. If that month is already closed, use the route in file 11."
- The expert's Urdu original: `venture/ksor/drafts/credit-notes-match-prior-invoice.md`.

## Open question for the expert

How the owner is told which month changed, and what they see when the invoice is missing.
