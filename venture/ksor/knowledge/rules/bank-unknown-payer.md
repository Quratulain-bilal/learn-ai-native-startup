---
type: Document
title: "An Unclear Payer Stays Unknown"
description: "A transfer whose sender cannot be identified is marked identity pending and the owner is asked, never assigned to a guessed customer."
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

When the sender of a transfer cannot be identified, write "identity pending" (pehchan baaqi) and ask the owner. Never attach a customer's name by guessing. When the owner identifies it, the line is updated and the reason kept.

The month's report shows how many lines are still pending. A small pending amount does not stop the close; a large pending amount keeps it open without the owner's written consent (the same rule as `close-checks.md`).

## Where it came from

- Edge case `ec-bank-6` (an Easypaisa or Raast transfer with no clear name). The expert's answer, translated from Urdu: "Write 'identity pending' and ask the owner."
- The expert's review (2026-12-10), translated: "Approved. Show the pending count in the month's report. A small amount should not stop the close, but a large pending amount means no close without the owner's written consent."
- The expert's Urdu original: `venture/ksor/drafts/bank-unknown-payer.md`.

## Open question for the expert

What counts as "small" versus "large pending", and what the report shows for each pending line.
