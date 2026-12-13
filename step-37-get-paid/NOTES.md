# Step 37 notes

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** Stripe (test mode) holds the plans from `pricing.md` with a customer per company and usage reported per accepted result from usage rows (idempotent, never charged twice), the paid check runs on the server on every API call, MCP call and process start (unpaid companies read but cannot start new work; no payment inside a chat - the connector sends people to our own payment page), disputes and credits work, the billing tests pass (rejected never charged, repeated report charged once, unpaid cannot start work, one company's usage never on another's invoice), the five paperwork docs are written, and the work is committed and tagged `step-36-done`.

## What I did

## What I would do differently

## Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |
| Tests first | 9/10 | 13 billing tests written with the code: rejected never charged, repeated report once, unpaid reads-but-no-work, company separation, upheld dispute credit, webhook mapping, no checkout/card terms in the refusal |
| Payment outside the AI | 9.5/10 | Plans page on our own site; URL-mode elicitation to it; tool error with the same link; card details never in the chat |
| Server-side paid check | 9/10 | Checked on MCP calls, REST API calls and the scheduled close; plan counters for closes/writes; reads always open |
| Honesty | 9/10 | Stripe test mode only; exchange rate and prices are assumptions; registration country not settled; docs say where to check |
| Real data | 7/10 | One subscription paid in test mode (sub_1Uknfb..., price_1UkmFm...); no real customer paying yet |
| Overall | 8.5/10 | The mechanism is real and tested end to end in test mode; real money waits on a registered company and a processor |

## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- What I learned: the paid check belongs on the server on every call, and payment belongs outside the chat - the chat only ever gets a link.
- What was hard and how I got past it: Stripe's meter API details (default_aggregation, meter_events path); I fixed them by reading the API's own errors instead of guessing.
- What I will learn next on my own: Stripe Billing's subscription webhooks in production, and how a real processor for the company's country changes this design.