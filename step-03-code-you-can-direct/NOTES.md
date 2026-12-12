# Step 03: Code You Can Direct — NOTES

Done when: venture/toolkit/match-bank-line/ has a one-page SPEC.md with at least six cases (including awkward ones), match.test.ts written by me first and committed before match.ts, match.ts passing every test without any test being changed, and REVIEW.md using the checklist with at least one mistake I caught.

## What I did

- Wrote SPEC.md for matchBankLine by hand: inputs, outputs, five rules, 11 cases (awkward: ambiguous ties, split payment, refund sign, 10x red herring, reference on one side only).
- Co-founder challenge on the spec: decided rule 3 — a line with a reference never matches a candidate with an empty reference (option B). Recorded in SPEC as case 11.
- Wrote match.test.ts first (11 cases), ran it, saw every test fail because match.ts did not exist. Committed SPEC + failing tests as `step-03: SPEC and failing tests first` before any code existed.
- Developer (AI) wrote match.ts to the spec only. Tests were not changed: git diff on match.test.ts after the failing commit was empty. 11/11 passed.
- REVIEW.md used the checklist. Mistake caught: invalid date strings made daysApart return NaN, and NaN > 3 is false, so an unreadable date silently passed the date rule. Fix: daysApart returns null on unparseable dates; the filter rejects null. Added cases 12 and 13 (invalid txn date, invalid line date). 13/13 passed after the fix.

## TypeScript I learned to read

- Type labels: `: number`, `: string`, `: boolean` — checked before the code runs.
- Function shape: name, input types in parentheses, output type after — e.g. `run(input: string): boolean` returns true/false, not a number.
- `await` = wait for something slow (network, database).
- `import`/`export` = files sharing code (worker.ts exported, run-once.ts imported).

## Review and the mistake I caught

- Checklist answers in REVIEW.md.
- Mistake: silent pass on invalid dates (NaN comparison). Caught in review, fixed with a null guard, proven by cases 12 and 13.

## Co-founder check (missing test)

- Q: which failure would hurt a customer most that we have not tested? A: a refund (CR line) matching a same-sized expense (DR txn) — a refund booked as a payment. Fixed by adding a direction field and rule 1; case 14 proves CR line vs DR txn is no_match. 14/14 green.

## Decision log

- 2026-12-01 — Rule 3: line with reference vs candidate without reference = no_match — a silent txn must not absorb a referenced line; decided by Annashah during spec review — SPEC.md case 11.
- 2026-12-01 — Invalid dates reject the candidate — unreadable is not "within three days"; silent NaN pass could match a wrong payment — REVIEW.md, cases 12 and 13.
- 2026-12-01 — Direction rule (DR/CR) must agree — a CR refund line must not match a same-sized DR expense; worst untested failure was a refund booked as a payment — co-founder challenge, SPEC rule 1, case 14.

## Gilsdorf grades

| Round | Clear ( /10) | Specific ( /10) | Honest ( /10) | Overall | What changed |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | 9 | 9.5 | 9.2 | SPEC with 11 cases, tests-first commit proven by empty diff, review with a real NaN bug and fix, 13/13 green. |

Evidence: two commits show tests before code; diff on tests empty; review names a concrete bug with failing behaviour and the fix test.

## What I would do differently

- Write the date-validity case into the first spec draft, not only after review — bookkeepers see broken exports often.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** I can direct code without writing it: a precise spec plus tests that fail first is how I stay the architect and keep the AI as the builder.
- **What was hard, and how I got past it:** the date-validity case only surfaced in review - next time I write the edge cases into the first spec draft, not after.
- **What I will learn next on my own:** agent skills - packaging instructions a worker can reuse.