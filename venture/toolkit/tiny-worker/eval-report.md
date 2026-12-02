# eval-report.md — Ledger Desk bank-line categorisation

Generated: 2026-12-02 11:23 UTC
Golden set: `golden/cases.jsonl` — 20 made-up cases, 5 held out.
Framework: Promptfoo. Code check first (`asserts/category-exact.js`), judge only for reason soundness.
Both assertions always run per case and score independently: the code check owns the category verdict (exact string match), the judge grades only reason soundness (1/0) and never touches the category — so a category failure does not need to "skip" the judge; their scores stay separable in `namedScores`.
**Cost scope:** every cost figure below is **worker inference only** (tokens the worker's model calls used, from `result.trace`). The judge model's own calls are run by Promptfoo's grading layer and are **not** included — these are product-per-job costs, not eval-pipeline costs.

## Prices used (from `src/prices.ts`)

| Model | Input $/1M | Output $/1M | Source | Read on |
| --- | --- | --- | --- | --- |
| openai/gpt-oss-120b | 0.15 | 0.6 | https://home.cloud.groq.io/pricing | 2026-12-02 |
| openai/gpt-oss-20b | 0.075 | 0.3 | https://home.cloud.groq.io/pricing | 2026-12-02 |

## Development set (15 cases, not held out)

### gpt-oss-20b (cheaper)

| Metric | Value |
| --- | --- |
| Cases | 15 |
| Category exact (code) | 15/15 (100%) |
| Reason sound (judge) | 15/15 (100%) |
| Both pass (overall) | 15/15 (100%) |
| Total cost | $0.001571 |
| Cost per job | $0.000105 |

**Per case (tokens × price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 513 | 276 | $0.000121 | pass | pass | Ingredients / Ingredients |
| 2 | 513 | 124 | $0.000076 | pass | pass | Rent / Rent |
| 3 | 515 | 232 | $0.000108 | pass | pass | Payroll / Payroll |
| 4 | 513 | 125 | $0.000076 | pass | pass | Utilities / Utilities |
| 5 | 519 | 197 | $0.000098 | pass | pass | Sales Income / Sales Income |
| 6 | 515 | 240 | $0.000111 | pass | pass | Repairs & Maintenance / Repairs & Maintenance |
| 7 | 511 | 180 | $0.000092 | pass | pass | Bank Fees / Bank Fees |
| 8 | 515 | 314 | $0.000133 | pass | pass | Ingredients / Ingredients |
| 10 | 515 | 148 | $0.000083 | pass | pass | Sales Income / Sales Income |
| 11 | 513 | 199 | $0.000098 | pass | pass | Payroll / Payroll |
| 12 | 521 | 156 | $0.000086 | pass | pass | Ingredients / Ingredients |
| 13 | 519 | 212 | $0.000103 | pass | pass | Software & Subscriptions / Software & Subscriptions |
| 15 | 513 | 233 | $0.000108 | pass | pass | Other Income / Other Income |
| 16 | 527 | 353 | $0.000145 | pass | pass | Ingredients / Ingredients |
| 18 | 509 | 316 | $0.000133 | pass | pass | Owner's Drawings / Owner's Drawings |

**Failures:**

- none


### gpt-oss-120b (default)

| Metric | Value |
| --- | --- |
| Cases | 15 |
| Category exact (code) | 15/15 (100%) |
| Reason sound (judge) | 13/15 (87%) |
| Both pass (overall) | 13/15 (87%) |
| Total cost | $0.002716 |
| Cost per job | $0.000181 |

**Per case (tokens × price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 513 | 155 | $0.000170 | pass | pass | Ingredients / Ingredients |
| 2 | 513 | 150 | $0.000167 | pass | pass | Rent / Rent |
| 3 | 515 | 176 | $0.000183 | pass | pass | Payroll / Payroll |
| 4 | 513 | 132 | $0.000156 | pass | pass | Utilities / Utilities |
| 5 | 519 | 168 | $0.000179 | pass | pass | Sales Income / Sales Income |
| 6 | 515 | 196 | $0.000195 | pass | pass | Repairs & Maintenance / Repairs & Maintenance |
| 7 | 511 | 160 | $0.000173 | pass | FAIL | Bank Fees / Bank Fees |
| 8 | 515 | 160 | $0.000173 | pass | FAIL | Ingredients / Ingredients |
| 10 | 515 | 149 | $0.000167 | pass | pass | Sales Income / Sales Income |
| 11 | 513 | 151 | $0.000168 | pass | pass | Payroll / Payroll |
| 12 | 521 | 166 | $0.000178 | pass | pass | Ingredients / Ingredients |
| 13 | 519 | 166 | $0.000177 | pass | pass | Software & Subscriptions / Software & Subscriptions |
| 15 | 513 | 209 | $0.000202 | pass | pass | Other Income / Other Income |
| 16 | 527 | 254 | $0.000231 | pass | pass | Ingredients / Ingredients |
| 18 | 509 | 202 | $0.000198 | pass | pass | Owner's Drawings / Owner's Drawings |

**Failures:**

- case 7 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score
- case 8 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score



## Held-out set (5 cases — never used while improving)

### gpt-oss-20b held-out

| Metric | Value |
| --- | --- |
| Cases | 5 |
| Category exact (code) | 4/5 (80%) |
| Reason sound (judge) | 4/5 (80%) |
| Both pass (overall) | 3/5 (60%) |
| Total cost | $0.000771 |
| Cost per job | $0.000154 |

**Per case (tokens × price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | 511 | 699 | $0.000248 | FAIL | pass | Software & Subscriptions / Utilities |
| 14 | 511 | 192 | $0.000096 | pass | pass | Travel / Travel |
| 17 | 511 | 616 | $0.000223 | pass | FAIL | Owner's Drawings / Owner's Drawings |
| 19 | 515 | 128 | $0.000077 | pass | pass | Taxes & Licenses / Taxes & Licenses |
| 20 | 515 | 294 | $0.000127 | pass | pass | Loan Repayment / Loan Repayment |

**Failures:**

- case 9 (common): category got 'Software & Subscriptions', expected 'Utilities'
- case 17 (awkward): reason not sound: The reason 'Cash withdrawn from business account' is too generic and does not explicitly indicate that the withdrawal was for personal use by the owner, which i


### gpt-oss-120b held-out

| Metric | Value |
| --- | --- |
| Cases | 5 |
| Category exact (code) | 5/5 (100%) |
| Reason sound (judge) | 3/5 (60%) |
| Both pass (overall) | 3/5 (60%) |
| Total cost | $0.000989 |
| Cost per job | $0.000198 |

**Per case (tokens × price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | 511 | 191 | $0.000191 | pass | FAIL | Utilities / Utilities |
| 14 | 511 | 155 | $0.000170 | pass | FAIL | Travel / Travel |
| 17 | 511 | 264 | $0.000235 | pass | pass | Owner's Drawings / Owner's Drawings |
| 19 | 515 | 210 | $0.000203 | pass | pass | Taxes & Licenses / Taxes & Licenses |
| 20 | 515 | 187 | $0.000189 | pass | pass | Loan Repayment / Loan Repayment |

**Failures:**

- case 9 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score
- case 14 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score



## Comparison and choice

| | gpt-oss-20b (cheap) | gpt-oss-120b (default) |
| --- | --- | --- |
| Dev overall (15) | 15/15 (100%) | 13/15 (87%) |
| Held-out overall (5) | 3/5 | 3/5 |
| Held-out category exact | 4/5 | 5/5 |
| Cost per job (dev) | $0.000105 | $0.000181 |
| Cost per job (held-out) | $0.000154 | $0.000198 |

**Choice: `openai/gpt-oss-120b`** — on held-out category (the exact check, the cases we never tuned on) 120b scored 5/5 versus 20b's 4/5. This job is bookkeeping: a wrong category on a tax line costs more than a fraction of a cent of extra cost per job. Both costs are fractions of a cent, so quality decides, not price. Of the remaining judge-reason failures, most were grader-verdict parsing errors rather than worker mistakes — except 20b case 17, where the reason was genuinely too generic to show the ATM withdrawal was for the owner's personal use.

**What would change this choice:** held-out category accuracy for 20b rising to match 120b over a larger set (50+ cases), or 120b's cost per job rising above ~$0.001 at volume.

**Quality bar before we charge (draft for the founder to set):** 100% category exact on held-out costly cases, 95%+ overall held-out category — a bookkeeping tool may not miscategorise a tax line.
