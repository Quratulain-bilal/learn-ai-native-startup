---
type: Document
title: "Cheques: Cash Moves When the Bank Clears It"
description: "A written cheque is a pending payment that does not reduce cash until the bank clears it, and pending cheques are shown as their own line."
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

A written cheque is a pending payment (recorded with its number) and does **not** reduce cash until the bank clears it. The bank line is matched to the cheque, and only then is cash reduced.

- The answer to "how much cash is left" shows pending cheques as their own line, so the owner never spends money that is about to leave the bank.
- A post-dated cheque is pending until its date.
- A bounced cheque returns the amount.

## Where it came from

- Edge case `ec-bank-7`. The expert's answer, translated from Urdu: "Reduce cash only when the money leaves the bank."
- The expert's review (2026-12-10), translated: "Approved. Later, also handle post-dated cheques and bounced cheques." and "In the 'how much cash is left' answer, pending cheques should be a separate line, or the owner may spend money that is going to leave the bank."
- The expert's Urdu original: `venture/ksor/drafts/cheques-and-pending-payments.md`.

## Open question for the expert

How long a cheque may stay pending before a reminder, and what the owner sees when one bounces.
