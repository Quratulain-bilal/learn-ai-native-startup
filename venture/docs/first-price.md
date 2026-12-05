# First price

**Date set:** 5 December 2026. Inputs below are marked as measured, quoted, or assumed; replace the assumed ones before charging a real customer.

**Price per result:** **PKR 5,000** for one shop's month-end close (one monthly report).

Why this number: in the interviews shop owners already pay a munshi PKR 5,000–15,000 a month (quoted: INT-05 PKR 5,000; INT-01 PKR 7,000; INT-02 PKR 8,000; INT-04 PKR 10,000; INT-06 PKR 15,000). PKR 5,000 sits at the bottom of what they already pay, so it is the easiest first price to test.

**This is the close alone.** DL-001 quotes the full monthly service (daily entries + close + expert sign-off) at PKR 15,000; the cost model below covers the close only, so the PKR 15,000 offer needs its own cost lines before it is quoted. The idea gate records this reconciliation.

## Cost of one result (cost model, Sonnet defaults)

| Line | Basis | Cost |
| --- | --- | --- |
| Tokens | 1.6k tokens × PKR 250 per 1,000 | PKR 400 |
| Runtime | 10 min × PKR 33.33 per min | PKR 333 |
| Owner review | 30 min × PKR 33.33 per min | PKR 1,000 |
| **Total cost** | | **PKR 1,733** |

## Contribution per customer per month

| | Amount |
| --- | --- |
| Price | PKR 5,000 |
| Cost | PKR 1,733 |
| **Contribution** | **PKR 3,267 (65%)** |

## The line that matters most

**Owner review time.** At 30 minutes it is about 58% of the cost and the only line a better model cannot shrink. If review grows to 45 minutes, cost becomes PKR 2,233 and contribution falls to PKR 2,767; at 60 minutes, cost is PKR 2,733 and contribution PKR 2,267. The product must keep the owner's review short, which is exactly what the step 14 prop tested.

## Assumptions to replace before charging

- **Token price PKR 250 per 1,000 (Sonnet)** — assumed; replace with the provider's invoice.
- **Reviewer time PKR 2,000 per hour** — assumed as the shop owner's time value; replace with a real quote.
- **1.6k tokens, 10 minutes runtime, 30 minutes review** — assumed; replace with measured runs.
