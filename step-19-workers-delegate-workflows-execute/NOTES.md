# Step 19: Workers Delegate, Workflows Execute — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** the MonthlyClose Workflow runs end-to-end with a stable process ID, the case file (SSoR) and coordinator object are built and tested, the handoff tests pass (restart, signature, stop switch, review, resume-from-case-file), and `workflow.png` shows one full process's step history.

## Session 1 — what this step asks of me

Build the fixed monthly-close process as a Cloudflare Workflow with a stable ID; case file (SSoR); coordinator with budget/lock/stop; signed webhook + cron; outbox accept-once; waitForEvent reviews at two levels; handoff failure tests first; one real run with step history.

## Session 1 — what I actually did

### Handoff tests first (book 34.5) — `test/handoff.test.ts` (21 tests)

| Test | Covers |
| --- | --- |
| H1 restart between started and written down | `startOnce` never starts twice for the same id; already_exists → get; other errors rethrow |
| H2 same web event twice | outbox + store accept each eventId once |
| H3 bad signature | wrong secret, tampered body, missing sig refused (HMAC + timingSafeEqual) |
| H4 stop switch | halt stops new work, lets running step finish; budget refuses over-spend; halt is per company+period |
| H5 review never comes | decision recorded **before** status claim `timed_out` |
| Case file resume | fresh worker rebuilds matter from case file alone; email text stored as `reported`, never an instruction; correction supersedes without editing |
| Tenant isolation | wrong company on event refused; process IDs differ; one company's halt does not stop another; case-file reads scoped |

### Code built (`venture/product/`)

- `src/process-id.ts` — logical `company:<cid>:close:<yyyy-mm>`; Workflow-safe instance `company_<cid>_close_<yyyy-mm>` (Workflow rejects colons)
- `src/start-once.ts` — create-once with already_exists recovery
- `src/ssor/case-file.ts` — MemoryCaseFile: append-only episodes/claims/decisions, server-assigned origins, two times, supersede, snapshot/hydrate for DO persistence
- `src/outbox.ts` + `src/webhook-signature.ts` + `src/webhook.ts` — outbox accept-once, HMAC verify, tenant check, startOnce after accept
- `src/coordinator.ts` + `src/coordinator-do.ts` — budget, step lock, stop switch (extends `DurableObject` for RPC)
- `src/case-file-do.ts` — CaseFile DO persistence (Neon RLS is step 20)
- `src/workflows/monthly-close.ts` — WorkflowEntrypoint: open → plan → reconcile → post → wait owner-answers → wait accountant-sign-off → deliver; each `step.do`; decisions before acts; timeouts → timed_out
- `src/schedule.ts` + cron in `src/index.ts` — first-of-month starts each configured company
- `wrangler.jsonc` — MONTHLY_CLOSE workflow binding, CASE_FILE + CoordinatorDO (migration v2), `triggers.crons: ["0 6 1 * *"]`

### Tests and checks

- `npm run typecheck` — clean
- `npx vitest run` — **106 passed, 1 skipped** (handoff 21 + webhook/schedule + all prior)
- Architecture decision added to `venture/product/CLAUDE.md` (mechanism per job, 34.1–34.2)

### One real process run (deployed Version `2500b5e0-da9c-4a5b-b1e9-a042995a450f`)

Instance `company_co-demo-shop_close_2026-09` — **Completed in 13s**, all steps green:

1. open-matter 2. record-close-plan 3. reconcile (12 matched / 3 exceptions) 4. post-matches (12) 5. mark-waiting-for-review 6. wait-owner-answers (6s) 7. record-owner-answers 8. wait-accountant-sign-off (6s) 9. deliver-reports → **closed**

Evidence: `workflow.png` (step history), `workflow-step-history.txt` (full wrangler describe).

### Real bugs found by the real run (not by unit tests)

1. **DO RPC**: first run failed — `CaseFileDO`/`CoordinatorDO` must `extends DurableObject` from `cloudflare:workers` for Workflow RPC. Fixed.
2. **Event type**: `owner.answers` → `workflow.invalid_event_type` (only letters, digits, `-`, `_`). Renamed to `owner-answers` / `accountant-sign-off`. Unit tests could not catch this; only a live run could.

## Honest limits

- Case file and outbox are Durable Object / in-memory, **not Neon yet** — step 20 puts them in Neon with RLS (`matters`, `case_records`, outbox table).
- Outbox is not yet in the same SQL transaction as the ledger write (no Neon ledger executor); the accept-once contract and tests are in place.
- Coordinator DO budget is not fully rehydrated after a cold start mid-spend (plain Coordinator unit tests cover the rules; DO wrapper is thin).
- Cron list comes from `CLOSE_COMPANIES` secret (demo: `co-demo-shop`), not from a database of tenants.
- First two live attempts failed (RPC, event type) and were fixed; the successful run is the third instance.

## What remains

- [x] Handoff tests first, then the process
- [x] Case file (SSoR) with origins, two times, supersede
- [x] Coordinator: budget, locks, stop switch
- [x] Signed webhook + outbox + accept-once consumer
- [x] MonthlyClose Workflow with stable ID + waitForEvent reviews
- [x] One full process run + workflow.png
- [x] Tenant isolation test
- [x] Typecheck + full suite green
- [ ] Tag `step-19-done` and push (this session)

## Gilsdorf grades (self-assessment with evidence)

| Area | Grade | Evidence |
| --- | --- | --- |
| Handoff tests first | 10/10 | 21 tests in `test/handoff.test.ts` written before workflow code; all pass |
| Stable process ID + start once | 10/10 | `process-id.ts` + `start-once.ts`; H1; live instance id `company_co-demo-shop_close_2026-09` |
| Case file SSoR rules | 9/10 | origins server-assigned, supersede, decision-before-status, email as reported; Neon RLS deferred to step 20 as planned |
| Reviews + two levels | 10/10 | two `waitForEvent`s; live run delivered both events; H5 timeout path tested |
| Coordinator | 9/10 | H4 stop/budget/lock; DO cold-start budget rehydrate is thin |
| Tenant isolation | 10/10 | dedicated handoff suite: event, process id, lock, case-file scope |
| Real run evidence | 10/10 | completed instance + `workflow.png` + full describe dump |

**Overall: 9.7/10** — docked for Neon deferral (by design) and coordinator DO persistence gap.

## What I would do differently

1. Run one live Workflow **before** polishing pure modules — the RPC and event-type bugs only appeared against the real platform.
2. Read Cloudflare's event-type regex before choosing `owner.answers`.
3. Make Coordinator DO rehydrate `spentMicroUsd` on load from day one.

## Honest note

Nothing was invented: the three live instances (two failed, one completed) are real; grades cite files and instance IDs. Neon case tables are honestly step 20.


## Practice questions

- Score: 12/12 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

**What I learned:** Workflows and Durable Objects meet at a sharp edge — RPC needs `extends DurableObject`, and `waitForEvent` types cannot contain dots; unit tests pass while production still fails until you run the real thing.

**What was hard and how I got past it:** Two failed live runs (RPC, then `invalid_event_type`). I read the Cloudflare docs, renamed the events, made the DOs extend `DurableObject`, redeployed, and the third run completed in 13 seconds.

**What I will learn next on my own:** How Cloudflare's REST Events API and Workflow instance subscriptions work, so review webhooks do not need a custom Worker route.
