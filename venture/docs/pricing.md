# Pricing — step 37

Built from step 36's floors (`venture/docs/unit-economics.md`) and the two pilot contracts of success (`venture/evidence/pilots/`). Cost per customer last month: about $5.82 assumed (PKR ~1,620 at an assumed 278 PKR/USD). These are small numbers from 2 pilots; every price here is a decision, not a measurement.

## The four ways to charge, laid out for Ledger Desk

Pilot reality last month: each pilot is 1 shop, 2 people with access (owner + advisor/munshi), 1 close in progress, no close accepted yet.

| Model | How it works | What it would have charged a pilot | Margin (at PKR 1,620 cost) |
| --- | --- | --- | --- |
| By seat | PKR 5,000 per person per month | 2 people = PKR 10,000 | 83.8% |
| By organization | Flat PKR 15,000 per company per month | PKR 15,000 | 89.2% |
| By subscription | Monthly plan, unlimited closes | PKR 15,000 | 89.2% |
| By use | PKR 5,000 per accepted close | 0-1 closes = PKR 0-5,000 | 0-67.6% |

## Recommendation: by use, with a volume band and a small base

**Charge per accepted close (the month the accountant signs), by volume band, invoiced at sign-off** - a shop with 1-3 closes a month pays PKR 5,000 per close, a band of 4+ gets a per-close discount, and a PKR 2,500/month base keeps the worker running between closes. Reasons:

- It is 37.4's rule: price the work the client accepts. A month the accountant rejected is not charged - the strongest trust argument with these owners ("hisaab galat ho to paisa kyun?").
- It tracks the cost that actually moves: review minutes per close (step 36's biggest line).
- The pilot contracts already list it (`per close: PKR 5,000`).

But it is the lowest-margin model on last month's numbers (few closes), which is why the base exists. The alternative the data also supports is the flat organization price (PKR 15,000, 89% margin) - simpler to sell, but it charges a shop the same whether the month was closed well or not.

**Decision (founder, 2026-12-09):** by use - per accepted close, with a volume band and a small base. The founder asked the AI to proceed with its recommendation while she was away; she can change it, and a change resets nothing because no real invoice exists yet.

## Limits per plan, and what happens at each

Paid check on the server, every call (never in a prompt or skill file):

| Limit | Standard plan | What the customer sees at the limit |
| --- | --- | --- |
| Reads (`list_transactions`, `ask_books`, `get_close_status`) | Always allowed, even unpaid | Nothing blocked - reading the books never stops |
| New closes per month | 3 included, more by band | Tool error: "This month's closes are used (3/3). See ledgerdesk.example/plans to add volume." |
| Expense writes | 500/month included | Tool error with the plans link |
| Users | 5 | Invite refused with the plans link |
| Unpaid past due | 7-day grace | After grace: reads still work, `start_close` and writes refuse with the plans link |

The refusal is a tool error with a link (17.9), never an HTTP 403 the model cannot read, and never a checkout inside the chat.
