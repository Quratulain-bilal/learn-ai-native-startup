# Decision log

One line per decision: date — decision — why — evidence.

- 2026-12-01 — Chose the default venture, Ledger Desk (working name), as the starting idea — bookkeeping and monthly close for small businesses and retailers; no own idea yet, and the default is ready to screen with the eight tests in step 7 — Step 00 founder checks and Step 01 setup.
- 2026-12-01 — Approved the five business-or-personal rules and five examples as my expert method (purpose, household, split, drawings, flag) — I am the expert-builder per Step 00; sources named per rule; accountant sign-off still required for anything customer-facing — Step 04 expert skill.
- 2026-12-02 — The Worker and the RLS tests connect to Neon as `ledger_worker` (no BYPASSRLS), never as `neondb_owner` — Neon's owner role has `rolbypassrls = true` and sees every row even with FORCE on, so the tenant wall only holds for a non-bypass role; connection strings stay in git-ignored `.dev.vars` and a Wrangler secret — Step 5 wall proof: 3/3 failed as owner-visible, 3/3 pass as `ledger_worker`; deployed `/rows` filtered per `X-Company`.
- 2026-12-02 — Free-plan Durable Object uses `new_sqlite_classes` migration in `wrangler.toml` — Cloudflare rejects `new_classes` for DOs on the free plan (error 10097); SQLite-backed DO is the supported free option — `wrangler deploy` failed then succeeded after the change.
