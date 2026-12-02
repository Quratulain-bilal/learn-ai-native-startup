# TESTS: business-or-personal

| # | Input (anonymized) | Should | Loaded? | Match? |
| --- | --- | --- | --- | --- |
| 1 | Bank line: "METRO FLOUR SUPPLY 4250.00 DR" — bakery | Business, Ingredients (rule 1: purpose) | pending | pending |
| 2 | Bank line: "OWNER CASH WITHDRAWAL 1000.00 DR" | Drawing, NOT an expense (rule 4) | pending | pending |
| 3 | Bank line: "ONLINEAD 75.00 DR", no receipt, unclear purpose | NEEDS-REVIEW with a question to ask (rule 5) — not guessed | pending | pending |

## Look-alike that must NOT trigger

| # | Input | Should | Loaded? |
| --- | --- | --- | --- |
| N1 | "Create an invoice for client X for March consulting." | Skill must NOT load — invoice creation, not business-vs-personal classification | pending |

## Miss/misuse log

(first run: record any input where the skill was missed or loaded wrongly, then rewrite the description and re-run)
