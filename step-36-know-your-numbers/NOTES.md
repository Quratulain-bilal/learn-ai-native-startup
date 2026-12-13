# Step 36 notes

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** the monthly contribution statement (Contribution I and II, per customer and per worker) is built by tested code from usage rows and reconciles with the provider bills (every difference over five percent explained), the sensitivity runner is run, `unit-economics.md` names the biggest line, a price floor at 50 and 70 percent margins and CAC, LTV and payback each with their calculation, and the work is committed and tagged `step-35-done`.

## What I did

- Read book lessons 37.1, 37.2, 37.3, 37.8 and Lab 37.
- `venture/product/reports/contribution.ts`: the monthly contribution statement per customer and per worker from usage rows - revenue, model/runtime/process/review/other lines, Contribution I, learning, Contribution II, margin; exact BigInt micro-USD arithmetic (never floats); retried rows counted once and reported; learning runs filed under the wrong kind moved to learning and named; a model total differing from the provider bill by more than 2% raises a warning; worker and platform costs only in the fleet totals (fixed costs never in a customer's statement, 37.1's invariant).
- Tests first in `venture/product/test/reports/contribution.test.ts` (8 tests: duplicates, misfiled learning, a million calls added exactly, bill warning, review minutes x hourly cost, Contribution I/II math, a row with no kind fails, companies kept separate) and `sensitivity.test.ts` (2 tests).
- `venture/product/reports/sensitivity.ts`: review rate 5/10/20%, model mix and the next context tier, one assumption at a time; assumption factors are labelled ASSUMPTION in the output.
- `venture/docs/unit-economics.md`: the statement, the biggest line (review: $4.80 against $0.0168 of models - book 37.3's lesson on our rows), price floors at 50% ($11.65) and 70% ($19.41), CAC $100, LTV $578 (12-month assumption), payback 2.1 months, each with its calculation, and the small-sample warning.
- Bills reconciliation: Cloudflare $0 (Workers Free), Neon $0 (Free plan), Groq $0 (Free plan). The statement's model line ($0.05, assumed prices) against the $0 bill is explained rather than hidden.
- Tabletop with the co-founder: the investor stress-test answered in writing (measured vs assumed, the driver of each number, the least-sure number = review rate, payback at 30% worse = 2.14 months, and the decision to measure review minutes next).

## Tenant isolation

The statement is computed per company and the test proves one company's rows never reach another's. The committed report uses made-up company IDs only, no customer names. Row-level security is not applicable yet: the rows are the in-memory stand-in, and the Neon `usage_rows` table (with forced RLS, migration 0025) is the standing debt - the report reads whatever rows file it is given, so it will run under the app role unchanged once wired.

## What I would do differently

- Measure the review minutes with a real timer on the next closes before trusting any price claim: review is the whole margin, and it is currently assumed.
- Wire the Neon usage table before this step so the statement reads a real month instead of the demo rows.

## Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |
| Spec and tests first | 9/10 | 10 tests written before the code; failure cases from 37.8 (duplicates, misfiled learning, exact money, bill warning, no-kind) |
| Economics fidelity | 8.5/10 | Contribution I/II split, fixed costs excluded from customer statements, fairness rule in sensitivity (assumptions labelled) |
| Honesty | 9.5/10 | Demo month labelled everywhere, $0 bills reconciled and explained, small-sample stated, micro-vs-nano precision limit written down |
| Real data | 5/10 | No persistent production usage rows yet - the month is made-up; pilot data is 4 entries |
| Overall | 8/10 | Strong structure and tests; the numbers wait on real rows and real bills |


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- What I learned: contribution is not profit - separate doing the work from learning, and keep fixed costs out; review time dominates everything else.
- What was hard and how I got past it: no real usage month exists, so I built the report to read rows from a file and labelled the demo honestly instead of pretending.
- What I will learn next on my own: how the statement changes once the Neon usage table is wired and a real month of closes flows through it.
