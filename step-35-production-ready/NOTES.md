# Step 35: Production Ready - NOTES

> Numbering note: this was step 34 before the 2026-12-11 upstream sync added a new step 31. The old tag `step-34-done` stays as it was; this folder is now `step-35-production-ready`.
>
> **Defence 5 recording:** https://drive.google.com/file/d/1oe0XnYtSuFa75Ylir8b_VeQfa-_98FES/view?usp=sharing (recorded 2026-12-11; tagged `step-34-done` by founder decision)

**Done when:** the load test at ten times pilot volume has run with `docs/load-report.md` (what held, what broke first, the fix, the cost); traces and logs are tied by correlation ID across the Worker, Durable Objects, Workflows, the MCP server and AI Gateway with no customer content in log lines; `docs/service-levels.md` has two or three service levels measured from usage rows with symptom alerts; a production backup was restored to a Neon branch, checked and recorded in `docs/restore-drill.md`; `docs/runbook.md` covers the five most likely incidents and one drill with a partner following it is recorded in `docs/incident-drill.md`; a status page is up and linked from the security page; the cross-tenant suite passes and the load test's made-up companies never saw each other's data; Defence 5 recorded and linked at the top of this file; tagged `step-34-done` and pushed.

## What was built, in order

1. **Load test** - `test/load/run.mjs` against staging, ten times the pilot segment's monthly volume: 100 made-up companies (`co-load-001..100`) x 100 entries, 100 closes started at once, then 4,000 sustained MCP calls at concurrency 50 (60/20/10/10 mix of `list_transactions` / `ask_books` / `record_expense` / `get_close_status`), then an isolation re-read.
2. **What held:** 0 errors, 0 isolation leaks, p95 609 ms, p99 778 ms, ~107 requests/second, 4,504 calls total. Model cost $0 (no model calls; budget cap $0 agreed first).
3. **What broke first, and the fixes:** the staging deploy stole production's `monthly-close` Workflow (Workflow names are unique per account) - staging renamed to `monthly-close-staging`; load companies failed the door's authority re-check - the seed now adds each member to both the outer membership store and the door's own authority table. Both recorded in `docs/load-report.md`.
4. **Traces and logs** - `observability.traces.enabled` on both workers; a custom span `mcp.tool`; every log line carries `correlationId` + `traceId` and no record contents; the correlation ID is echoed in `structuredContent` so a client-visible ID and the worker log are the same string. A live three-way join was captured (corr-1796814303924-1 / traceId 05f42766a0e883355e7c64f0bd35ac9d).
5. **Service levels** - `docs/service-levels.md`: 3 SLIs measured from usage rows (reads, record_expense, close), symptom-only alerts (no cause alerts), `durationMs` added to usage rows, and an end-to-end trace walkthrough.
6. **Restore drill** - `docs/restore-drill.md`: migrations 0025-0033 applied to the Neon production branch (it was empty before), made-up seed, point-in-time restore to a new branch via the Neon API, every row count and co-drill-shop's month matched exactly. Honest note: "yesterday" was impossible - the DB had no tables until the drill.
7. **Runbook** - `docs/runbook.md`: the 5 most likely incidents (connector down, close stuck with the coordinator stop switch, one tool refusing, bad deploy rollback, suspected cross-tenant leak).
8. **Incident drill** - `docs/incident-drill.md`: a friend of the founder followed only the runbook through an injected 09:12 connector-down scenario. It found **16 gaps** (deploy timing vs rollback, missing cross-links, undefined probe token and correlation-ID source, no escalation/access owner, no rollback success criteria, status-page process, customer reply + case ID, "books unchanged" verification, wedged DO follow-up, 200-with-error-body, alert handling, closing steps). All 16 are addressed in the runbook and the decisions are logged.
9. **Status page** - live at https://quratulain-bilal.github.io/learn-ai-native-startup/ (GitHub Pages through `.github/workflows/status-page.yml`, source `status/index.html`, linked from the security page).
10. **Cross-tenant suite** - passes, and the load companies only ever read their own month.

## Honest limits (kept, not hidden)

- The load run's entry path still ran the in-memory fake adapter: the Neon adapter exists as code but is not bound into the request path. Fixing that needs settings/membership persistence; it is open and written down in `docs/load-report.md`.
- Usage rows for the SLIs come from the in-memory stand-in until the Neon `usage_rows` table is wired into every path.
- The incident drill had one follower (a friend), not a real on-call team.
- tsc clean; 346 tests passed / 1 skipped at this step (the suite has grown since).


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** production readiness is not more code - it is drills and written runbooks: a restore that really restored, an incident someone else followed from paper alone.
- **What was hard, and how I got past it:** the incident drill found 16 gaps in my own runbook - missing access owner, undefined probe token, no rollback success criteria. I fixed all 16 and logged each decision instead of defending the first draft.
- **What I will learn next on my own:** my numbers - unit economics, CAC and the pricing that decides whether this business can stand.
