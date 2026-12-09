# Step 34: Production Ready - NOTES

**Done when:** the load test at ten times pilot volume has run with `docs/load-report.md` (what held, what broke first, the fix, the cost); traces and logs are tied by correlation ID across the Worker, Durable Objects, Workflows, the MCP server and AI Gateway with no customer content in log lines; `docs/service-levels.md` has two or three service levels measured from usage rows with symptom alerts; a production backup was restored to a Neon branch, checked and recorded in `docs/restore-drill.md`; `docs/runbook.md` covers the five most likely incidents and one drill with a partner following it is recorded in `docs/incident-drill.md`; a status page is up and linked from the security page; the cross-tenant suite passes and the load test's made-up companies never saw each other's data; Defence 5 recorded and linked at the top of this file; tagged `step-34-done` and pushed.

## Progress 2026-12-09

- Load test done: test/load/run.mjs on staging, 10x pilot (100 companies x 100 entries, 100 closes at once, 4000 sustained calls). 0 errors, 0 isolation leaks, p95 609ms, 107 rps. Model cost  (cap , approved first). Report: docs/load-report.md.
- Two breaks fixed before the recorded run: staging deploy stole prod's monthly-close workflow (renamed to monthly-close-staging); load companies failed door authority (addMember in seed).
- Traces: observability.traces.enabled on both workers; custom span mcp.tool; log lines carry correlationId + traceId; correlationId echoed in structuredContent. Live 3-way join captured (corr-1796814303924-1 / traceId 05f42766a0e883355e7c64f0bd35ac9d).
- docs/service-levels.md: 3 SLIs from usage rows (reads, record_expense, close), symptom-only alerts, end-to-end trace walkthrough. durationMs added to usage rows.
- tsc clean, 346 tests passed / 1 skipped.
- Restore drill done and recorded (docs/restore-drill.md): migrations 0025-0033 applied to Neon production branch (previously empty), made-up seed, point-in-time restore to a new branch via Neon API, all row counts and co-drill-shop's month matched exactly. Honest note: 'yesterday' impossible - DB had no tables until the drill.
- Runbook drafted (docs/runbook.md): 5 most likely incidents (connector down, close stuck with coordinator stop switch, one tool refusing, bad deploy rollback, suspected cross-tenant leak).
