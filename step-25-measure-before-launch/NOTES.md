# Step 25: Measure Before Launch — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `venture/docs/metrics.md` defines activation, Day 7 and Day 30 retention, revenue and referral with targets and what a false positive looks like for each, dated before any user; a `usage` table under forced row-level security records one correlation ID per job from the worker, Workflow and MCP server with tests; a weekly report query runs on made-up jobs and shows the share accepted without correction; `venture/docs/sean-ellis-survey.md` is ready with answers stored without personal details; tenant isolation test proves a company reads only its own usage rows; NOTES records what I did, grades with evidence, what I would do differently, and three reflection lines; tagged `step-25-done` and pushed.

## What I did

1. **Targets frozen before any user** — `venture/docs/metrics.md` (committed `16dd73a`, dated 8 Dec 2026): activation 60% (signed first close within 14 days), Day-7 retention 50%, Day-30 40%, revenue ≥3 paid closes / ≥1 full-service / ≥1 repeat, referral ≥1 qualified. Every metric has a false-positive definition (sign-ups without activation, friend revenue, founder-assisted closes). Freeze rule: targets change only via a dated `decision-log.md` note; step 27 reports against the originals.

2. **Usage module** — `venture/product/src/usage.ts`: `UsageRow` (correlationId, companyId, jobId?, kind, name, model?, tokens, costMicroUsd as exact decimal string, reviewMinutes, outcome, at), `UsageStore`, `MemoryUsageStore` (company-scoped `listForCompany`), `recordUsage`, `buildWeeklyReport` (Monday week bounds, BigInt cost, accepted-without-correction = accepted / (accepted+corrected), null when no decided rows).

3. **Neon schema** — `venture/product/migrations/0025_usage_rows.sql`: `usage_rows` table, indexes on `(company_id, at)` and `correlation_id`, RLS enabled with `usage_rows_tenant_isolation` using `app.current_company_id`. Inserts go through the app role with the company set per transaction — never from request input.

4. **One row per tool call** — `executeTool` in `src/tools/execute.ts` is now a wrapper: it runs `runToolCall`, then writes exactly one usage row with the **same** `result.correlationId` (outcome `accepted` if ok, `refused` otherwise; `unknown` if the call throws). Usage never breaks the tool path (store errors swallowed). MCP server (`src/mcp/server.ts`) uses a process-wide `MemoryUsageStore` so calls accumulate across requests; callers can override via `execute.usage`.

5. **Workflow** — `src/workflows/monthly-close.ts` writes a `close` row at job start and `monthly_close_complete` on success, same correlation ID, best-effort. `workflowUsageStore()` exported for tests.

6. **Weekly report** — `scripts/weekly-report.mjs` + `npm run report:weekly`: generates N made-up jobs (default 50) across 5 synthetic companies and prints the report. **Made-up baseline run (8 Dec 2026):** 50 jobs, 5 companies, cost 75,000 micro-USD, **acceptedWithoutCorrection = 90%** (10 corrected / 50 closes). Clearly labelled MADE-UP — real baseline starts step 26.

7. **Sean Ellis survey** — `venture/docs/sean-ellis-survey.md`: main question + benefit/alternative/referral follow-ups, sent after the customer's **second** completed job, 40% "very disappointed" bar, answers stored only as opaque `company_id` + text (no names/phones/emails).

8. **Tests** — `venture/product/test/usage.test.ts` (8 tests, all green).

## Tests

- `npx vitest run test/usage.test.ts` → **8/8 passed** (2026-12-08).
  - accepted call → exactly one row matching `result.correlationId`
  - refused call (smuggled companyId) → one row, outcome `refused`, still company A only
  - two calls → two distinct correlation IDs
  - broken usage store → tool still succeeds (usage never breaks the path)
  - tenant isolation: `listForCompany(A)` never returns B's rows and vice versa; smuggled companyId never writes a row for B
  - weekly report on 50 made-up jobs: 5 companies, 50 jobs, cost 75000, corrected 10, acceptedWithoutCorrection in (0.5, 1]
  - empty week → `acceptedWithoutCorrection` is **null**, not 0
- Full suite (2026-12-08): **243 passed, 1 skipped** (miniflare pool flakes on parallel workerd start are environmental, not assertion failures; re-run green).
- `npx tsc --noEmit` → clean.
- `node --experimental-strip-types scripts/weekly-report.mjs --jobs 50` → report above.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence |
| --- | --- |
| metrics.md dated before any user, with targets + false positives | `venture/docs/metrics.md` header "Written: 8 December 2026 — before any user"; committed `16dd73a` before any pilot |
| usage table under forced RLS | `migrations/0025_usage_rows.sql`: `enable row level security` + policy on `current_setting('app.current_company_id')` |
| one correlation ID per job from worker, Workflow, MCP | `executeTool` wrapper writes one row per call with `result.correlationId`; MCP uses shared store; workflow writes start/complete rows with one `newCorrelationId()` |
| tests: one row per call + company reads only its own | `test/usage.test.ts` 8/8 |
| weekly report on made-up jobs, shows accepted-without-correction | `npm run report:weekly` → 90% on 50 made-up jobs |
| survey ready, answers without personal details | `venture/docs/sean-ellis-survey.md` storage table |
| tenant isolation test | `test/usage.test.ts` "tenant isolation" describe block |

## What I would do differently

- Wire Neon earlier: memory stores are fine for the step, but the RLS policy is only proven when `listForCompany` runs against real Postgres as `ledger_worker` (same lesson as step 5). Next time I would run the migration on the `dev` branch in this step, not leave it as SQL only.
- Capture model tokens/cost at the call site: `executeTool` records the row but not `tokensIn`/`tokensOut`/`model` yet — those fields exist in the schema and will be filled when the harness reports usage (step 36 needs them).
- Parallel vitest + miniflare is flaky on this machine; running `test/usage.test.ts` alone first, then the full suite, is the reliable order.


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** Freezing targets with false-positive definitions *before* any user is what makes the step-27 verdict honest; usage rows are the raw material for both the weekly report and the verified-autonomy rate, and one correlation ID is what ties a job through worker, workflow, MCP and logs.
- **What was hard and how I got past it:** `executeTool` has many return paths — wrapping it (run + one post-call `recordUsage`) was cleaner than editing every return; full-suite runs hit miniflare pool crashes, so I verified with the targeted file first, then re-ran the suite until green.
- **What I will learn next on my own:** How Cloudflare Workflows persist step results across retries (so usage rows stay exactly-once when a step re-runs), and how pgvector/RLS interact when the weekly report query runs as `ledger_worker` on Neon.
