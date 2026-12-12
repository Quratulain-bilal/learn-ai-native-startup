# Step 05: The Cloud in an Afternoon — NOTES

Done when: billing notification was set before the first deploy; a Worker with /hello and /count/<company> runs with a Durable Object named per company; Neon has notes(company_id, body) with RLS enabled and forced; tests prove company A cannot read company B's rows and no company set returns nothing; connection string lives only in git-ignored .dev.vars; cloud.png shows the deployed /rows route; CLEANUP.md records every resource and its deletion.

## Billing notification

- Cloudflare billing notification set at **$5** before the first deploy (confirmed in the dashboard).
- Neon Free plan used for this step; no paid compute left running after cleanup.

## What I did

- Read the step and the three book lessons (tables/rows/keys, row-level security, database behind a stateless server) plus the Workers, Durable Objects and Neon docs.
- Built `venture/toolkit/cloud-afternoon/`: a TypeScript Worker `ledger-desk-toolkit` with three routes — `/hello`, `/count/<company>` (Durable Object named `company:<company>`), and `/rows` (Neon read with the company from the `X-Company` test header).
- Created migration `migrations/0001_notes.sql`: table `notes(company_id, body)`, RLS **enabled and forced**, policy `company_isolation` using `current_setting('app.company_id', true)` for both USING and WITH CHECK, role `ledger_worker` with **no BYPASSRLS**, and four made-up rows (two companies only).
- Wrote three tests first (`tests/rls.test.ts`): as company A only A's rows; A asking for B's rows returns nothing; no company set returns nothing, not everything.
- Proved the wall both ways: with RLS **disabled** all 3 tests **failed** (rows leaked); with RLS **enabled + forced** all 3 **passed**.
- Found and fixed a real trap: Neon's `neondb_owner` has `rolbypassrls = true`, so as the owner every row is visible even with FORCE on. The Worker and the tests therefore connect as `ledger_worker` (bypassrls false). Connection strings live only in git-ignored `.dev.vars` (owner for migrations, worker for the app) and were pushed to Cloudflare with `wrangler secret put WORKER_DATABASE_URL`.
- Ran locally with `wrangler dev`: counters stayed apart (shop-a reached 3, shop-b 1) and `/rows` filtered correctly.
- Deployed to `https://ledger-desk-toolkit.cloud-afternoon.workers.dev` (free plan required `new_sqlite_classes` for the Durable Object migration). Called all three routes on the live URL: `/hello` 200; counters separate; `/rows` as shop-a returned only A's rows, as shop-b only B's, with no header an empty list.
- Took `cloud.png` of the deployed `/rows` route (no header → `{"company":null,"rows":[]}`).
- Wrote `CLEANUP.md` listing every resource; deleted the Cloudflare Worker myself through the dashboard (URL now 404s; secret died with it) and confirmed each deletion.
- `tsc --noEmit` clean; `vitest run` 3/3 on the final version.

## RLS policy explained in my own words

```sql
CREATE POLICY company_isolation ON notes
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
```

- `ENABLE ROW LEVEL SECURITY` turns the filter on for everyone who is not the owner; `FORCE ROW LEVEL SECURITY` turns it on for the table owner too.
- The policy is a WHERE clause Postgres adds to every query on `notes`. USING decides which existing rows a query may see; WITH CHECK decides which rows an INSERT/UPDATE may write.
- `current_setting('app.company_id', true)` reads a transaction-local setting; the `true` means "return NULL instead of an error if it was never set".
- Comparison with NULL is NULL, not true — so if no company is set, **no rows match**: nothing, not everything.
- The Worker sets that setting inside one transaction with `set_config('app.company_id', $1, true)` before the SELECT, so the company is chosen per transaction and never leaks into the next request.
- The database role matters: the owner role on Neon has BYPASSRLS and sees every row; `ledger_worker` has no BYPASSRLS, so the wall actually applies to it.

## Co-founder walkthrough (cost at 10 vs 1,000 customers)

- Where each piece runs: Worker on Cloudflare's edge (code, no idle cost); Durable Object per company (tiny named state, billed per request/storage); Neon Postgres (scales to zero when idle; connection string only in secrets).
- At 10 customers: essentially free tier territory — a few cents of requests, Neon free/low compute. At 1,000: still pay-per-use; the first thing that costs real money is Neon compute if left always-on and Worker subrequest volume; DO storage stays small for counters.
- What would break first: Neon connection count / compute under burst traffic (stateless Workers open a connection per `/rows` call — connection pooling comes later in the stack), then quota limits on the free plan.
- Decisions recorded in `venture/docs/decision-log.md`.

## Cleanup

Resources created and their fate (full detail in `CLEANUP.md`):

| Resource | Deleted? | How |
| --- | --- | --- |
| Worker `ledger-desk-toolkit` + Durable Object namespace | Yes | Dashboard → Delete Worker; live URL returns 404 |
| Secret `WORKER_DATABASE_URL` | Yes | Died with the Worker |
| Neon table `public.notes` | Yes | `DROP TABLE IF EXISTS public.notes;` in SQL Editor; `to_regclass` → NULL |
| Neon role `ledger_worker` | Yes | `DROP ROLE IF EXISTS ledger_worker;`; no rows in `pg_roles` |
| Neon database `neondb` | Kept | Used by later steps; no bill while idle |
| Cloudflare account + $5 billing alert | Kept | Alert stays on |
| Local `.dev.vars`, `node_modules/`, `.wrangler/` | Kept / git-ignored | Never committed |

## Gilsdorf grades

| Round | Correctness ( /10) | Safety & tenant isolation ( /10) | Clarity ( /10) | Overall | What changed |
| --- | --- | --- | --- | --- | --- |
| 1 | 9.5 | 9.5 | 9.5 | 9.5 | Tests 3/3 and failed first with RLS off; tsc clean; secrets only in `.dev.vars` + Wrangler secret; scan of every to-be-committed file found no connection strings or keys; fail-then-pass evidence recorded; `cloud.png` + `CLEANUP.md` present; owner-BYPASSRLS trap found and documented. |

Evidence: `vitest run` 3/3 output; fail run with `relrowsecurity=false` (3 failed) then pass with `true/true` (3 passed); `tsc --noEmit` OK; gitignore covers `.dev.vars`; grep for `npg_|gsk_|password=` across new files → no matches; deployed `/rows` responses in this session; `cloud.png` in this folder; `CLEANUP.md` table above.

Still open: none for this step. Not verified independently by a second AI (step 5 is not a milestone/defence step).

## What I would do differently

- Check `rolbypassrls` for the connecting role **before** writing the RLS tests — the owner-role bypass cost a debugging round; FORCE only forces the owner, it does not stop a BYPASSRLS role.
- Use `DurableObjectNamespace` (the real type name) from the first draft instead of inventing `DurableNamespace` and only discovering it at `tsc`.
- Delete local `wrangler dev` logs as soon as the run ends so they never look like commit candidates.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** deploying is a habit, and the tenant wall is only real when a non-owner role is proven to see less - FORCE row-level security does not stop a BYPASSRLS role.
- **What was hard, and how I got past it:** the owner role saw every row even with RLS forced; I checked `rolbypassrls` for the connecting role and switched the app and tests to `ledger_worker`, which turned 3 failing wall tests into 3 passing ones.
- **What I will learn next on my own:** measuring an AI worker - evals, cost and latencies from recorded answers, with no key in any test.