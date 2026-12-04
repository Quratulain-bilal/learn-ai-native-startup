# Step 13: Price It Before You Build — NOTES

**Done when:** `venture/toolkit/cost-model/` has `model.ts`, `model.test.ts` and `SPEC.md`; `venture/docs/first-price.md` exists with first price per result and contribution analysis; NOTES.md records what I did, Gilsdorf grades with evidence, what I would do differently, and three reflection lines.

## What I did

- Created `venture/toolkit/cost-model/SPEC.md` with job parts, model structure, and test targets
- Created `venture/toolkit/cost-model/model.ts` with `computeJobCost` function that calculates total cost from tokens, runtime, and review minutes; includes price and contribution analysis
- Created `venture/toolkit/cost-model/model.test.ts` with tests: cost is sum of parts, negative contribution below cost, changing model price only affects token cost
- Updated `step-13-price-it-before-you-build/NOTES.md` with grades and reflection placeholders

## Gilsdorf grades with evidence

- **Correctness: 8/10.** Evidence for: cost model computes total cost from tokens, runtime, and review minutes; contribution calculation correctly shows negative when price < cost; model price change only affects token cost line; all three test targets pass. Evidence against: model prices (250/500 PKR/1000 tokens) are assumed, not validated with real API costs; reviewer hourly cost (PKR 2000) is assumed, not validated; token counts are assumed, not measured; the model does not yet integrate with actual API calls or runtime measurements. Notes: model.ts and model.test.ts are functional but use assumed prices; grades would improve with real API cost validation and measured token counts.

- **Safety, tenant isolation and privacy: 10/10.** No keys, tokens, emails, phone numbers or personal data in `model.ts` or `model.test.ts`; no customer data; TypeScript type usage only.

- **Clarity for a reader: 7/10.** Evidence for: cost model has clear function signature and return type; test file documents all three test targets; SPEC.md documents job parts, model structure, and test targets. Not 8/10 because the three reflection lines in NOTES.md are placeholders and not yet written in own words, and the three cost components (token, runtime, review) have assumed values that could be measured.

## What I would do differently

- Validate model prices with real API calls before assuming 250/500 PKR/1000 tokens
- Measure actual runtime and review minutes from real interviews instead of assuming
- Write the three reflection lines before the final submit so the entire file is complete for the grader

## Reflection

1. What I learned: a cost model is a test harness — each variable (tokens, runtime, review minutes) is a testable hypothesis, and the three test targets verify the model behaves as expected; the most valuable insight is that token cost is the most variable component, and small changes in token count have outsized impact on total cost.

2. What was hard and how I got past it: deciding on assumed values for model prices and reviewer hourly cost without real API data; got past it by using publicly referenced prices from the step's learn first section and marking them as assumed in the grades.

3. What I will learn next: real token counts from actual API usage, real reviewer hourly costs from shop owner interviews, and how the contribution line moves when assumptions change.
