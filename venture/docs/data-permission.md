# Data permission — first slice

## What data the slice touches

| Data | Why | Where it is stored | Who can see it | How long it is kept |
| --- | --- | --- | --- | --- |
| Shop's bank lines and expenses (amounts, currency, vendor, category, date) | Record expenses and answer books questions; run the close | Neon Postgres, row-level security per company | Members of that company only (viewer reads, reviewer approves, owner invites) | Until the customer deletes the company; deletion is step 30 |
| Receipt photos (expense evidence) | Evidence for a recorded expense | Cloudflare R2, referenced by ID from Neon | Same as the expense row | Same as the expense row |
| Sign-in identity (email, company membership, role) | Authenticate and set the tenant | Neon (Better Auth tables) | The account itself; owners see memberships | Until the account is deleted |
| Conversation history with the worker | Continue a conversation after a restart | Durable Object storage (ephemeral per conversation) | That company's members | Not exported; cleared with the conversation |
| Case file (`matters`, `case_records`) | Show the work of the close: claims, origins, decisions | Neon, append-only | That company's members; the accountant via a signed link | Until the customer deletes the company |

**Not touched in this slice:** payroll, tax identifiers, national IDs, bank login credentials, data outside the shop's own books. The worker never asks for a bank password; it reads statements the owner provides.

## Where data lives

- All records: Neon Postgres (production and dev branches), forced row-level security, company set per transaction.
- Receipts: Cloudflare R2, private buckets, access only through the tenant module.
- Nothing about a customer is stored in an AI app (Claude, ChatGPT). The MCP connector reads through the same tools and returns answers; the host never becomes the store.

## Permission request (draft to send to a pilot customer)

> Subject: Permission to use your books data while we run the pilot
>
> Hello [first name],
>
> As we discussed, I am building Ledger Desk: it records your expenses with their receipts and closes your month by the fifth working day.
>
> To run the pilot I need your permission to process this data inside the product:
>
> - your expense lines (amount, currency, vendor, category, date)
> - photos of receipts you send
> - which team members may see or approve
>
> Where it is kept: a database I control, visible only to your team members. It is not shared with any AI app, not sold, and not used to train a model. When the pilot ends you can ask me to delete everything, and I will confirm in writing.
>
> Reply with one line: "I agree" — or tell me what to change.
>
> Thank you,
> [my first name]

## Redacted copies of replies

<!-- Paste each pilot's written permission here with the name and email redacted, e.g.:
> "I agree" — redacted@..., 2026-12-05, screenshot stored in venture/evidence/
-->

- _Pending — no pilot has replied yet._
