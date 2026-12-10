---
type: Document
title: "Sales Returns and Discounts Are Shown, Not Absorbed"
description: "A return is its own line dated today, linked to the original sale, marked cash or udhaar, and a discount is its own line too."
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

A return against an old sale does **not** change the old sale. It is written as its own "return" line, dated today, linked to the original sale, and subtracted then - so a closed month is never touched.

- An udhaar return reduces the customer's balance and pays no cash; a cash return pays cash.
- A discount is its own line, never folded into the sale silently.

## Where it came from

- Edge case `ec-sale-1`. The expert's answer, translated from Urdu: "Reduce the sale by the return and show the discount separately."
- The expert's review (2026-12-10), translated: "Change it. Do not change the old sale for the return - write a separate 'return' line dated today and link it to the original sale. That way a closed month is not touched either."
- The expert's Urdu original: `venture/ksor/drafts/sales-returns-and-discounts.md`.

## Open question for the expert

How the return line names the original sale, and how the discount is labelled.
