# Step 49: The Financial Model - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** a tested twelve-month model (every assumption labelled measured or assumed) with break-even and runway exists; `fleet-and-price.md` decides build or rent by my numbers; `plan.md` has three scenarios, the three earning routes with their timing, and the bootstrap-or-raise decision; `reference-worker.md` states the reference worker's limits plainly; tagged `step-48-done` and pushed.

## What I did

1. **The model, with tests** - `venture/product/reports/financial-model.ts`: twelve months of shops, revenue by the three earning routes, contribution per shop from the step 36 statement, fixed costs, break-even, cash and runway, three scenarios (slow, expected, fast). Every input is a `Labelled` value: MEASURED or ASSUMED, with its source. Tests (`test/reports/financial-model.test.ts`, 7): break-even rounds up, a month's net, churn arithmetic, twelve months and runway from cash, the fast scenario beating the slow one, the route split adding up, and every input labelled with a source.
2. **The fleet and its price** - `venture/docs/finance/fleet-and-price.md`: the fleet and its $3.00 per shop running cost, the price worked out against the work replaced (a munshi's PKR 5,000-15,000, a full-time one 40,000-75,000), and the build-or-rent decision by the numbers: rent infrastructure (near zero today), build the platform and the expertise.
3. **The plan** - `venture/docs/finance/plan.md`: the three scenarios (slow/expected/fast), the runway (lowest cash -$18.7k / -$14.9k / -$8.2k over the year; only fast reaches break-even, at month 10), the three earning routes and when each pays (services now; recurring as shops stay; training only after deployments - 0 today), and the bootstrap-or-raise recommendation (bootstrap for now, revisit at the first renewal) with what would change it.
4. **The reference worker** - `venture/docs/finance/reference-worker.md`: the close worker assembled from our platform, what it can do, and what it cannot do yet (in-memory stores, KSoR search not wired, the canary not in the loop, QuickBooks from Pakistan, no signing).

## The numbers that matter

- **Break-even: 39 shops** at $1,870/month fixed costs and $48.18 contribution.
- **If the founders take nothing for a year**, fixed costs fall to ~$370 and break-even to **~8 shops** - the load-bearing choice is founders' pay, not the model's price.
- The model's weak point: contribution comes from demo rows (assumed prices), not bills.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| A tested twelve-month model with break-even and runway, every assumption labelled | `reports/financial-model.ts`, 7 tests, `Labelled` inputs | ✅ |
| `fleet-and-price.md` with build or rent by the numbers | `venture/docs/finance/fleet-and-price.md` | ✅ |
| `plan.md`: three scenarios, three routes with timing, the funding decision | `venture/docs/finance/plan.md` - the founder chose **bootstrap** (2026-12-10, on the AI's recommendation; can change) | ✅ |
| `reference-worker.md` with the limits stated | `venture/docs/finance/reference-worker.md` | ✅ |

## What I would do differently

- Put the founders' pay as the first variable of the model, not one line among fixed costs: it is what decides whether break-even is 8 shops or 39.


## Practice questions

- Score: 12/12 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** a financial model's value is in which assumption it makes visible - here, that the biggest number is not the model's cost but what the founders pay themselves.
- **What was hard and how I got past it:** keeping every number honest when the repo's numbers are demo rows and assumed rates - the answer was the `Labelled` type: no number can enter without saying measured or assumed, and where it came from.
- **What I will learn next on my own:** whether the first renewals hold, which decides the recurring route and the raise question.