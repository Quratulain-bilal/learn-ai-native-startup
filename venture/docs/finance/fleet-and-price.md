# The fleet and its price, build or rent (step 48)

Every number here is labelled **MEASURED** (from a repo record) or **ASSUMED**. The model that uses them: `venture/product/reports/financial-model.ts`.

## The fleet

For one shop's month: the **close worker** (the product's main worker: read the books, reconcile, draft the close, wait for answers, deliver) plus, at the company level, the two internal workers (support triage, renewal tracking). The fleet's cost per shop per month from the demo statement: **$2.00 worker running + $1.00 platform share = $3.00** (ASSUMED: demo rows, `unit-economics.md`).

## The price, worked out as 37.6 does

The price is set against the work replaced, not the model's cost:

- A shop pays a munshi/accountant **PKR 5,000-8,000** (MEASURED: interviews, 3 owners) or **PKR 15,000** (MEASURED: one owner, INT-06); a full-time munshi is PKR 40,000-75,000 (MEASURED: interviews).
- Our price: **PKR 15,000 per shop per month** (the flat price) or per accepted close with a base (the founder's pricing decision, `pricing.md`). At an ASSUMED 278 PKR/USD that is **$54.00**.
- Contribution per shop: **$48.18** (ASSUMED: from demo rows - price minus direct costs; the review line dominates).
- Break-even: fixed costs $1,870/month (ASSUMED) / $48.18 = **39 shops**.

The price is not the model's cost plus a margin; it is at the top of what owners already pay a munshi and far under a full-time one. That is the honest argument, and it is an argument about value, not a measurement of willingness to pay.

## Build or rent (37.7's method)

| Piece | Rent or build | Why, with our numbers |
| --- | --- | --- |
| Compute, database, object storage | **Rent** (Cloudflare Workers + Neon) | The bill today is $0 on the free plans (MEASURED: the provider bills, `unit-economics.md`) and a serious month is tens of dollars (ASSUMED). Building this would be years for no moat |
| Model access | **Rent** (Groq / a gateway) | A fraction of a cent per job; the model is not the moat |
| The worker platform (door, KSoR, memory, evals, releases) | **Build** | This IS the product and the moat (`moat.md`); nobody sells it |
| The accounting intelligence (the expert's rules) | **Build with the expert** | A copycat cannot copy the confirmed cases |

**Decision by the numbers:** rent the infrastructure (its cost is near zero and falling per unit), build the platform and the expertise (their cost is what customers pay for). What would change it: a hosting bill above roughly 10% of revenue, or a vendor limit that blocks a customer's close - then revisit.
