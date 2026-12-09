# Step 36 notes

**Done when:** Stripe (test mode) holds the plans from `pricing.md` with a customer per company and usage reported per accepted result from usage rows (idempotent, never charged twice), the paid check runs on the server on every API call, MCP call and process start (unpaid companies read but cannot start new work; no payment inside a chat - the connector sends people to our own payment page), disputes and credits work, the billing tests pass (rejected never charged, repeated report charged once, unpaid cannot start work, one company's usage never on another's invoice), the five paperwork docs are written, and the work is committed and tagged `step-36-done`.

## What I did

## What I would do differently

## Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |

## Reflection

- What I learned:
- What was hard and how I got past it:
- What I will learn next on my own:
## Progress 2026-12-09

- Lessons read: 37.4, 17.9, value-stays-on-server, Stripe usage-based overview.
- pricing.md: four models laid out with last-month charges and margins; decision recorded (per accepted close + band + base, founder delegated to the recommendation while away).
- Code built tests-first: src/billing/index.ts (plan store, paid check, metering of accepted results with idempotency, disputes/credits, fake port), src/billing/stripe.ts (Stripe adapter: customer per company, meter events, credits), src/billing/webhook.ts (event -> plan mapping), src/billing/routes.ts (plans page, checkout, verified webhook). Wired into the MCP server (URL-mode elicitation on refusal), the REST API (402 with plans link) and the scheduled close.
- 13 billing tests pass (+5 more with mcp), including: rejected never charged, repeated report once, unpaid reads-but-no-work, company separation, upheld dispute credit, webhook mapping.
- Paperwork drafts: order-form.md, terms.md, renewal.md, payments-from-abroad.md (lawyer-review notes; registration country not settled).
- Pending: Stripe test-mode keys from the founder to create the live test-mode objects and show the whole flow (sign up, pay, job, accept, meter, dispute, credit). Not tagged until then.
