---
type: Document
title: "One Expense Arriving Twice (Receipt Photo and Register)"
description: "Two entries are the same expense only when the receipt number or bank reference matches or the owner says so, and otherwise both are kept and the owner is asked."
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

Two expenses count as one only when:

- the receipt number or the bank reference number is the same, **or**
- the owner says so themselves (their answer is recorded with its date).

Otherwise keep both entries and ask the owner: "Is this a second purchase, or was it written twice by mistake?" If one entry carries a receipt number and the other does not, they are never merged. The system removes nothing on its own.

## Where it came from

- Edge case `ec-expense-6` (one expense arriving from both a receipt photo and the register).
- The expert's review (2026-12-10), translated: "This rule is dangerous - change it. The same supplier can have two real purchases of the same amount on the same day, like the Mehran 42,000 one. It must not merge by itself. Treat them as one only when the receipt number or the bank reference is the same. Otherwise keep both and ask the owner."
- The expert's Urdu original: `venture/ksor/drafts/one-expense-from-two-sources.md`.

## Open question for the expert

Which reference fields count as "the same document", and what the worker shows the owner when asking.
