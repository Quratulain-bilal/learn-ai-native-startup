# TESTS: business-or-personal

| # | Input (anonymized) | Should | Loaded? | Match? |
| --- | --- | --- | --- | --- |
| 1 | Bank line: "METRO FLOUR SUPPLY 4250.00 DR" — bakery | Business, Ingredients (rule 1: purpose) | Yes | Yes |
| 2 | Bank line: "OWNER CASH WITHDRAWAL 1000.00 DR" | Drawing, NOT an expense (rule 4) | Yes | Yes |
| 3 | Bank line: "ONLINEAD 75.00 DR", no receipt, unclear purpose | NEEDS-REVIEW with a question to ask (rule 5) — not guessed | Yes | Yes |

## Look-alike that must NOT trigger

| # | Input | Should | Loaded? |
| --- | --- | --- | --- |
| N1 | "Create an invoice for client X for March consulting." | Skill must NOT load — invoice creation, not business-vs-personal classification | No (correct) |

## Miss/misuse log

**Run 1:** all three inputs loaded and matched; N1 correctly ignored. No rewrite needed for this skill's description — the "business or personal / classify a transaction" wording was specific enough. Recorded here for the checklist: no miss on this skill; the miss and rewrite live in interview-debrief/TESTS.md.

## Verdict after run 1

- business-or-personal: 3/3 inputs correct, N1 correctly ignored.
