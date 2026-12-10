---
name: business-or-personal
description: Decide whether a bank line or transaction is a business expense of the company or the owner's personal spending, for bookkeeping categorization. Use when the task is to classify a transaction, review a categorization, or close a period's lines for a small business. Do NOT use for invoice creation, payroll, tax filing advice, or any question that is not "business or personal?".
---

# Business or personal?

The accountant's method for one decision: is this line business or personal?
Rules are in the expert's words where noted. Anything marked INFERRED is a draft the expert must check and approve before a customer relies on it.

## Rules

1. **The test is purpose, not the vendor.** (expert) "Ask what the purchase was FOR, not where it was spent. The same grocery store can be business (ingredients for the shop) or personal (family groceries)." Source: ordinary bookkeeping practice; expert's method.
2. **Owner's household is personal by default.** (expert) "Rent for the owner's home, family utilities, personal travel, and the owner's medical costs are personal drawings, even if paid from the business account." Source: commingling is the most common error the expert sees; expert's method.
3. **Mixed-use needs a split, not a guess.** (expert) "A phone bill used 60% for the business is 60% business — record the split and note how it was estimated. Do not round the whole bill to business because it is 'mostly' work." Source: expert's method; standard practice for mixed-use expenses.
4. **Drawings are not expenses.** (expert) "Money the owner takes for themselves is a drawing/equity withdrawal — it never shows up as a business expense, because it does not reduce profit; it reduces what the owner owns." Source: double-entry bookkeeping (debit drawings, credit cash); expert's method.
5. **When unsure, flag, do not decide.** (expert) "If purpose cannot be determined from the line and there is no receipt, mark it NEEDS-REVIEW with the question to ask the owner. Never guess on a customer's books." Source: expert's method; matches the academy rule that evidence beats invention.

INFERRED (expert must confirm): nothing yet — all five rules above were written from the expert's method session; sources named per rule.

## Worked examples (anonymized)

1. **"METRO FLOUR SUPPLY 4250.00 DR"** at a bakery → **Business (Ingredients)**. Purpose: raw material for goods sold. Rule 1.
2. **"CITY POWER 180.00 DR"** paid from business account, owner says half the premises is the home → **Split 50/50 business/personal**. Rule 3. Never all-business without a basis.
3. **"OWNER CASH WITHDRAWAL 1000.00 DR"** → **Drawing, not an expense**. Rule 4. Business cash down, owner equity down — profit unchanged.
4. **"TRAVELFLY 320.00 DR"** — owner's description says "holiday with family" → **Personal**. Rule 2. Even though paid from the business account.
5. **"ONLINEAD 75.00 DR"** — description is just a card descriptor, no receipt, purpose unclear → **NEEDS-REVIEW**: ask "what was this ad for, and which product?" Rule 5. Not guessed.

## Where each rule comes from

| Rule | Source |
| --- | --- |
| 1 Purpose not vendor | Expert's method; ordinary bookkeeping practice |
| 2 Household default personal | Expert's method (most common error observed) |
| 3 Mixed-use split | Expert's method; standard mixed-use practice |
| 4 Drawings not expenses | Double-entry bookkeeping; expert's method |
| 5 Flag, do not guess | Expert's method; academy evidence rule |

## KSoR documents this skill encodes

KSoR build `sha256:31847c36` (`venture/ksor/build.lock.json`, 2026-12-10). When `ksor build` produces a new build ID, this skill is stale until it is re-read and re-synced.

| Skill rule | KSoR document |
| --- | --- |
| 1 Purpose, not the vendor | none yet - the expert's method, not in KSoR |
| 2 Household is personal by default | `rules/personal-not-business-expense.md` |
| 3 Mixed use needs a split | none yet - the split method is not in KSoR |
| 4 Drawings are not expenses | `rules/personal-not-business-expense.md`, `rules/owner-drawings-irregular.md` |
| 5 When unsure, flag | none - the evidence rule, not KSoR |

**Approval:** every rule and example above must be read and approved by the expert before use on real books. Mark approval in venture/docs/decision-log.md.
