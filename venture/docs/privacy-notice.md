# Privacy notice — Ledger Desk (pilot)

**Last updated:** 8 December 2026  
**Status:** draft for the pilot. **A lawyer should read this before any real customer data arrives.** This is not legal advice.

## What we collect

| Data | Why | Where it is stored | Who can see it |
| --- | --- | --- | --- |
| Expense lines (amount, currency, vendor, category, date) | Record expenses and answer questions about the books | Neon Postgres, row-level security per company | Members of that company only |
| Receipt photos you send | Evidence for a recorded expense | Cloudflare R2, referenced by ID | Same as the expense row |
| Sign-in identity and company membership | Authenticate you and set which company's books you may use | Neon (Better Auth tables) | The account itself; owners see memberships |
| Conversation history with the worker | Continue a conversation after a restart | Durable Object storage (ephemeral per conversation) | That company's members |
| Case file (matters and case records) | Show the work of the monthly close | Neon, append-only | That company's members |

**Not collected in the pilot:** bank login passwords, national IDs, payroll beyond what you choose to record, or data about people who are not your staff or suppliers.

## Why we process it

To record what you ask us to record, run the monthly close you ask us to run, and answer questions about your own books. We do not sell your data. We do not use your books to train a foundation model.

## Which model providers see it

When the worker answers a question or categorises a line, the relevant text (question, line fields, approved rules) is sent to the model provider configured for your company (Cloudflare AI Gateway routing; Claude by default in this build). Prompts and answers are not written into this repository. Receipt image bytes stay in our storage unless you ask us to send them for reading; if we do, only the fields needed for that expense are used.

Model providers process data under **their** terms. We choose providers that do not train on our business prompts by default; check the current terms of the provider named in your pilot agreement before you rely on this.

## How long we keep it

- Books, receipts and case file: until you delete the company or ask us to delete them (pilot: within 30 days of a written request, confirmed in writing).
- Conversation history: until the conversation is cleared or the company is deleted.
- Audit and security logs: up to 90 days, then deleted or aggregated.

## How to get your data deleted

Email the founder contact named in your pilot agreement with the company name and what to delete. We confirm in writing when it is done. Deletion of the company removes books, receipts and case file; we keep only what the law forces us to keep (for example, invoices we issued).

## Your choices

- You can stop the pilot at any time; see `pilot-terms.md`.
- You can ask what we hold about your company.
- You can refuse optional receipt photo processing and type the fields yourself.

## Security in short

Signed approval links, role checks in code, company isolation on every query, webhook signatures, and a written security review in `venture/docs/security-review.md`. No system is perfect; we tell you if something affects your data.

## Contact

The founder contact in your pilot agreement. Do not put personal details of your staff into this repository.
