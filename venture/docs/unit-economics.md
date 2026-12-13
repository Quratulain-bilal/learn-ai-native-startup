# Unit economics — step 36

**Honesty first:** Ledger Desk has two pilot shops and one bookkeeper prospect, and usage rows did not persist while this statement was built (8 to 10 December - they were the in-memory stand-in until the Neon `usage_rows` table was wired on 12 December, after the pilots ended). **No pilot has paid, so there may be no real rows to use at all: no real close has run through the product for a customer, and the persisted table holds no customer close.** The statement below therefore runs on the demo month of made-up rows produced by `reports/contribution.ts` (`node --experimental-strip-types reports/contribution.ts`). It stays on the demo month until the first real paid close exists - switching to real rows with nothing there would be a smaller, emptier number, not a more honest one. **Every number rests on very few customers and on assumed prices, not measured bills** - the bills section at the end says exactly which parts are still unverified.

## The statement (Contribution I and II, per customer and per worker)

From the demo month (3 made-up shops, 12 tool calls, 12 model calls, 12 close steps, 12 review rows of 6 minutes each, reviewer at $12/hour):

| Line (per customer) | Micro-USD | Shown |
| --- | --- | --- |
| Revenue (PKR 15,000/month at about $54) | 54,000,000 | $54.000000 |
| Models | 16,800 | $0.016800 |
| Runtime | 0 | $0.000000 |
| Processes | 6,000 | $0.006000 |
| Review (24 min at $12/hour) | 4,800,000 | $4.800000 |
| Other | 0 | $0.000000 |
| **= Contribution I** | 49,177,200 | **$49.177200** |
| Learning | 0 | $0.000000 |
| **= Contribution II** (before fleet costs) | 49,177,200 | **$49.177200** |

Fleet month totals after worker running costs ($2) and platform costs ($1): **Contribution II = $144.531600** on $162 revenue (89.2% margin).

## The biggest line, and what would shrink it

**Review is the biggest cost of doing the work: $4.80 per customer (24 minutes), 276x the model line ($0.0168).** This is book 37.3's lesson on our own rows: moving to a cheaper model saves at most a couple of cents a month; needing less review is worth dollars.

The sensitivity runner (`reports/sensitivity.ts`) shows it exactly:

| Case | Contribution II (all customers) |
| --- | --- |
| base (10% review) | $147.5316 |
| review rate 5% | $154.7316 |
| review rate 20% | $133.1316 |
| model mix: economy (ASSUMPTION) | $147.5644 |
| model mix: premium (ASSUMPTION) | $147.4913 |
| context: next price tier (ASSUMPTION) | $147.3300 |

Halving the review rate gains **$7.20**; making every model call 65% cheaper gains **$0.03**. What would shrink review: better auto-categorisation from the expert's approved rules (fewer corrections), fewer exceptions per close, and a worker that needs less checking as its KSoR rules mature.

## Price floor at 50% and 70% margins

Average cost per customer (direct $4.8228 + fleet share $1.0000 = **$5.8228**); price floor = cost / (1 - margin):

- 50% margin: 5.8228 / 0.5 = **$11.65** (about PKR 3,235)
- 70% margin: 5.8228 / 0.3 = **$19.41** (about PKR 5,390)

The current price (PKR 15,000, about $54) sits far above both floors - but that is because review cost is small on demo rows. At a realistic 25% review rate (a new worker, book 37.5) review alone is $12 per customer and the 70% floor rises above $40: the floor moves with the review rate, which is why the review rate is the number to watch.

## CAC, LTV and payback (from the pilot and outreach records)

Records: `venture/evidence/discovery-tracker.csv` (8 walk-in interviews on 2026-12-04: 6 shop owners, 2 munshi bookkeepers), `venture/evidence/pilots/contract-pilot-01.md`, `contract-pilot-02.md`.

- **CAC.** Acquisition so far is founder walk-ins: 8 interviews, about 2.5 hours each including travel and notes = 20 hours, at an ASSUMED founder cost of $10/hour = $200 spent, yielding 2 pilot contracts = **$100 per pilot customer**. (Assumption, not a bill.)
- **LTV.** Monthly Contribution II per customer is about **$48.18** on the demo month. At an ASSUMED 12-month lifetime: 48.18 x 12 = **$578**. At a cautious 6 months: **$289**.
- **Payback.** CAC / monthly contribution = 100 / 48.18 = **2.1 months**.

**How sure am I?** Not very. It rests on 2 pilots, 8 walk-ins, demo-day rows and three stated assumptions (founder cost, lifetime, review rate). Direction is plausible; the numbers will move a lot once real closes run through the persisted usage rows (wired 12 December) and real bills exist.

## Reconciliation with the provider bills

The method: the month's model rows across every worker are compared with each provider's bill total; every difference over 5% is explained. The bill files themselves are never committed.

Provider bill totals for last month (pasted from the dashboards, 2026-12-09):

| Provider | Last month's bill | Note |
| --- | --- | --- |
| Cloudflare | 0 USD | Workers Free plan, no payment method on the account |
| Neon | 0 USD | Free plan, no usage charge |
| Groq (model) | 0 USD | Free plan, no billable usage |

**Reconciliation:**

- The statement's model line for the demo month is $0.0504 (three demo shops at $0.0168 each) - against a Groq bill of $0. That is a 100% difference, over the 5% rule, and here is the explanation: the demo rows carry ASSUMED per-call prices, not billed amounts, and the Groq account had no billable usage last month (eval runs stayed in the free tier). The statement is arithmetic on assumed prices; the bill is the fact, and the bill says zero.
- Consequence, stated plainly: the cost lines in this document are assumptions until real model calls are billed. Once they are, the model line must be priced from the actual Groq rates and checked against the invoice every month - the code already supports it (modelBillMicroUsd in reports/contribution.ts warns when the difference exceeds 2%).
- Runtime and platform costs ($0.000000 runtime per customer and $2 worker running + $1 platform for the fleet month, both in the statement) are likewise assumptions: the Cloudflare bill is $0 on the Free plan today.
