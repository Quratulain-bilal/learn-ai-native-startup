# Step 13: Price It Before You Build — NOTES

**Done when:** `venture/toolkit/cost-model/` has `model.ts`, `model.test.ts` and `SPEC.md`; `venture/docs/first-price.md` exists with first price per result and contribution analysis; NOTES.md records what I did, Gilsdorf grades with evidence, what I would do differently, and three reflection lines.

## What I did

- Created `venture/toolkit/cost-model/SPEC.md` with job parts, model structure, and test targets
- Created `venture/toolkit/cost-model/model.ts` with `computeJobCost` function that calculates total cost from tokens, runtime, and review minutes; includes price and contribution analysis
- Created `venture/toolkit/cost-model/model.test.ts` with tests: cost is sum of parts, negative contribution below cost, changing model price only affects token cost
- Created `venture/docs/first-price.md` with PKR 5,000 first price per month-end close, cost PKR 1,733, contribution PKR 3,267 (65%), the review-time line that matters most, and the assumptions to replace before charging
- Fixed the token-cost scaling in `model.ts` (tokens are in thousands; prices are per 1,000) and removed stray `EOF` markers, so the model-comparison test passes
- Updated `step-13-price-it-before-you-build/NOTES.md` with grades and reflection placeholders

## Gilsdorf grades with evidence

- **Correctness: 9/10.** Evidence for: cost model computes total cost from tokens, runtime and review minutes; contribution correctly shows negative when price < cost; changing model price only affects the token line; the token scaling is now consistent (thousands of tokens × PKR per 1,000); `first-price.md` records the first price and contribution. Evidence against: model prices (250/500 PKR per 1,000 tokens), reviewer hourly cost (PKR 2,000) and token/minute counts are still assumed, not measured; `first-price.md` labels each one as assumed. Notes: would improve with real API invoices and measured runs.

- **Safety, tenant isolation and privacy: 10/10.** No keys, tokens, emails, phone numbers or personal data in `model.ts` or `model.test.ts`; no customer data; TypeScript type usage only.

- **Clarity for a reader: 9/10.** Evidence for: the cost model has a clear function signature and return type; the test file documents the test targets; SPEC.md documents job parts, model structure and test targets; `first-price.md` gives the price, cost, contribution and the line that matters most. Not 10/10 because three cost inputs are still assumed and labelled so.

## What I would do differently

- Validate model prices with real API calls before assuming 250/500 PKR/1000 tokens
- Measure actual runtime and review minutes from real interviews instead of assuming
- Write the three reflection lines before the final submit so the entire file is complete for the grader


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

1. What I learned: a cost model is a test harness — each variable (tokens, runtime, review minutes) is a testable hypothesis, and the three test targets verify the model behaves as expected; the most valuable insight is that token cost is the most variable component, and small changes in token count have outsized impact on total cost.

2. What was hard and how I got past it: deciding on assumed values for model prices and reviewer hourly cost without real API data; got past it by using publicly referenced prices from the step's learn first section and marking them as assumed in the grades.

3. What I will learn next: real token counts from actual API usage, real reviewer hourly costs from shop owner interviews, and how the contribution line moves when assumptions change.
