# Claude connector directory - listing package

Rules read: 2026-12-09 (Anthropic Connectors Directory FAQ, which moved the current rules to claude.com/docs/connectors/building/submission; check them again before submitting).

## Listing text (draft)

**Name:** Ledger Desk
**Short description (under 100 chars):** Month-end close and expense questions for small shops, with a human sign-off.
**Long description:**
Ledger Desk keeps a small shop's books: it records expenses through a governed door, answers money questions exactly (cash, spend by category or supplier, profit), and runs a monthly close that the owner or accountant reviews and signs. Every answer cites the entries behind it, and a close is only "done" when a person approves it. You can read your books even when the plan has lapsed; new closes and writes wait for payment.

**Category:** Accounting / Business
**Connector URL:** `https://ledger-desk-product.learn-mcp-step-01.workers.dev/mcp`
**Support:** `https://ledger-desk-product.learn-mcp-step-01.workers.dev/support` (the email there is a placeholder until launch)
**Privacy:** `https://ledger-desk-product.learn-mcp-step-01.workers.dev/privacy` (served by the worker; text is a draft until a lawyer reviews it)
**Terms:** `https://ledger-desk-product.learn-mcp-step-01.workers.dev/terms` (served by the worker; draft, lawyer review pending)

## Screenshots to take

1. Claude: "Show me a dashboard of November" → the dashboard screen.
2. Claude: close status answer for one month.
3. Claude: an expense recorded with its confirmation.
4. Text-only: the same question answered in words (for hosts without screens).

## Privacy and data-use statement (from venture/docs/security/)

- What the connector receives: the signed-in person's company and role, and the tool arguments.
- What it stores: bookkeeping records under the company's own key; usage rows with identifiers only; no consumer health or advertising data.
- What leaves the company: nothing - one company's data is never served to another (tested).
- Retention: see the security page's table (chat drafts 30 days, usage 400 days, audit 2 years, books 7 years).
- Model providers process text under their own terms; customer content is never used to train shared models by us.

## Test account for reviewers (made-up company, never a customer's)

- Company `co-demo-shop` (made-up), role owner, with a seeded October 2026 month (3 lines) and a November month.
- Reviewer steps:
  1. Connect the connector URL; sign in.
  2. Ask: "Show my transactions for October 2026" → 3 made-up lines.
  3. Ask: "What did I spend by category in November?" → an answer citing entries.
  4. Ask: "Where is my close?" → status with open questions / exceptions.
  5. Try to start a close for December → it starts or asks for confirmation (never auto-approves).
  6. If the plan is unpaid in the test account: a write returns the plans link, a read still works.
- The test account sees only made-up data; it cannot see any real customer's data.

## Rules checklist (each with where we meet it)

- [x] Remote MCP server over HTTPS - the Worker URL.
- [x] Tool descriptions say what each tool does and when - `src/tools/index.ts`.
- [x] A complete text answer behind every screen - `show_dashboard` requires `answer`; the review tool returns text.
- [x] Untrusted record text never runs as code - React text rendering (tested).
- [x] Tenant isolation - cross-tenant tests, step 30 and step 37.
- [x] Paid check on the server - step 36; the connector sends people to our plans page, never a checkout in chat.
- [x] Privacy policy + terms at public URLs (`/privacy`, `/terms`) - text is a draft (lawyer review pending) - **marked: not final**.
- [x] OAuth - authorization code + PKCE (S256), dynamic client registration and discovery metadata; 401 with resource metadata on unauthenticated calls (`src/oauth/`, tested).
- [ ] Support address - the `/support` page exists; the email is a placeholder until launch.
