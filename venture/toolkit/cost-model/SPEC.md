# SPEC: Cost model for Ledger Desk job costing

## Job parts

One job of keeping books for a small shop consists of:

1. **Categorizing transactions** — daily entries of sales, purchases, expenses. Model: GPT-4o or Claude 3.5 Sonnet for transaction categorization. Tokens in: ~500 per job. Runtime: ~2 minutes. Review minutes: 10 minutes per job by the shop owner. Reviewer hourly cost: shop owner's time value.

2. **Matching bank lines** — matching downloaded bank transactions to recorded entries. Model: Same model as above. Tokens in: ~300 per job. Runtime: ~3 minutes. Review minutes: 5 minutes. Reviewer hourly cost: same.

3. **Preparing the month's reports** — generating a closed monthly set of books: sale, stock, outstanding, cost and profit. Model: Same model. Tokens in: ~800 per job. Runtime: ~5 minutes. Review minutes: 15 minutes. Reviewer hourly cost: same.

## Model structure

- **model.ts** exports a `computeJobCost` function that takes a job description object and returns:
  - `totalTokensIn`: sum of all model token inputs
  - `totalRuntimeMinutes`: sum of all runtime minutes
  - `totalReviewMinutes`: sum of all review minutes
  - `costInPKR`: total cost in PKR, calculated as `(totalTokensIn * modelPricePerToken) + (totalRuntimeMinutes * runtimeCostPerMinute) + (totalReviewMinutes * reviewerHourlyCost / 60)`
  - `contributionInPKR`: `pricePerResult - costInPKR` for one customer per month

- **Test targets:**
  - A job's cost is the sum of its parts
  - A price below cost shows a negative contribution
  - Changing one assumption changes only what it should (e.g., changing model price only affects token cost)

## SPEC requirements:

- Kinds of work: categorizing transactions, matching bank lines, preparing monthly reports
- Tokens in/out per item: see above
- Items per job: ~1 job per shop per month
- Model: GPT-4o or Claude 3.5 Sonnet
- Runtime per job: ~2-5 minutes depending on part
- Review minutes per job: ~10-30 minutes total
- Reviewer hourly cost: shop owner's time value in PKR per hour
- Prices in one place with the date read
- Every input labelled as measured, quoted, or guessed

## Tests (must pass):

1. `computeJobCost` returns correct total when all parts are included
2. When price < cost, contribution is negative
3. Changing model price only affects token cost line
4. Changing runtime only affects runtime cost line
5. Changing review minutes only affects review cost line