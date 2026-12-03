# Review Contract — Ledger Desk (Version 1)

This contract defines what a reviewer checks in the AI worker's output before it reaches a customer, which checks are pass-or-fail, what the reviewer signs, and what happens when they reject the work.

## Reviewer

**Role:** Banking and finance professional (Assistant Vice President) — serves as the review authority for Ledger Desk's bookkeeping output.

**Owner of the rules:** Domain expert, fabric retail (approved the twenty rules in `venture/ksor/knowledge/rules/`).

## What the reviewer checks

Every piece of the worker's output is checked for:

1. **Answers verified** — every figure in the output matches the source data (stock count, cash count, bank statement screenshot).
2. **Dates correct** — transaction dates, period dates and close dates are accurate.
3. **Sources present** — each number traces back to a receipt, statement or count the worker was given.
4. **Calculations correct** — arithmetic (revenue minus expenses, stock movement, profit) is recomputed and must match.

## Pass-or-fail checks (strict)

The following are pass-or-fail. If any one fails, the output is rejected:

- [ ] All figures verified against source data
- [ ] All dates correct
- [ ] All sources cited
- [ ] All calculations recompute to the stated result

## Judgment checks (professional discretion)

The following depend on the reviewer's professional judgment:

- **Business-practice classification** — whether a transaction is a business expense, a drawing, or an asset in an ambiguous case (for example, a phone bill used partly for business).
- **Reasonableness of categorization** — whether the worker's category for a transaction is defensible under the twenty approved rules.

Business-practice questions are judgment; everything else must be completely verified, or the output is a fail.

## Approval

The reviewer can approve this contract by sending this exact reply:

> **"I approve Ledger Desk review contract v1"**

That written message, with its date, is the signature for this contract.

| | |
|---|---|
| **Approved by (role):** | Banking and finance professional (Assistant Vice President) |
| **Approval method:** | Written message (WhatsApp) |
| **Date of approval:** | 3 December 2026 |
| **Approval message:** | "I approve Ledger Desk review contract v1" — received and recorded in NOTES.md |

*(No personal details are recorded in this contract. The approval message itself is saved as evidence in the step's NOTES.md.)*

## What happens on rejection

1. A human must always review every output before it reaches a customer.
2. If an output is incorrect, the reviewer rejects it and the team checks **the prompt and the workflow** that produced it — not just the output itself.
3. The corrected output goes through the full review again before release.
4. Rejections and their causes are recorded in the venture's decision log so the same error is not repeated.

---

*Version 1 — drafted from the reviewer's guidance on 3 December 2026. Awaiting the reviewer's written approval.*
