# The API and integrations

For customers who build on Ledger Desk: an accountant's tool, a shop's own script, or a partner's system.

## Authentication

API keys, created by a company **owner** in the product. The key belongs to one company and carries a role - it can do what that role can, no more. Keys are shown once and can be revoked.

Rate limits apply per key.

## The API (versioned under `/api/v1`)

- `GET /api/v1/transactions` - a month's rows for the key's company.
- `POST /api/v1/expenses` - record one expense through the governed door.
- `POST /api/v1/approvals` - open an approval; `GET /api/v1/approvals/:id` - its state.
- `/api/v1/tools/...` - the worker's tools, exposed as a REST surface (the OpenAPI document lists them).
- `GET /api/v1/brief/latest` - the latest weekly brief (owner only).
- Outreach endpoints for the admin workflow (tracker, draft batch, approve, sent, replied).

Every error says what to do next; no endpoint takes a company ID - the key decides the company.

## Integration 1: the accountant's webhook (`month.ready`)

When a month's close is delivered, we send a signed event to the accountant's endpoint:

- Header `x-ledgerdesk-signature`: `sha256=<HMAC-SHA256 of the raw body>`.
- Header `x-ledgerdesk-delivery`: one ID per delivery - act on it once.
- Body: `{ id, event: "month.ready", companyId, period, matterId, at }`.

Verify the signature against the raw body before parsing; retries carry the same delivery ID. Full reference: `venture/product/docs/integrations/month-ready-webhook.md` in the venture's docs.

## Integration 2: the customer's accounting system (the DSoR adapters)

Ledger Desk can keep a customer's books in their own system - Xero today (live-tested), QuickBooks Online where it is available. The customer connects their own account; the adapter reads live before every write, never posts twice, and treats a timeout as UNKNOWN until a person settles it. The product's tools do not change: switching the adapter is a setting.

