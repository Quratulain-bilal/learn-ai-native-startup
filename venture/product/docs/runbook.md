# Runbook — the five most likely incidents

For each incident: **how to find it → how to stop it → how to fix it → how to tell customers.** Written for whoever is on call at 2 a.m.; follow it literally, in order. Customer communication never contains customer data beyond the customer's own company and an opaque case ID.

**Ground rules**
- One correlation ID or trace ID follows every job. Start every investigation with it (see `docs/service-levels.md`).
- Never trust memory: check the Worker version first (`npx wrangler deployments list`), then the logs, then the data.
- Prod and staging are two Workers: `ledger-desk-product` and `ledger-desk-staging`. Fix on staging first; prod only with a re-run of the checks.
- If customer data might be exposed, stop at incident #5's steps before anything else.

## 1. The connector is down for everyone (all tools failing)

**How to find it**
- Symptoms: every chat says the connector failed; the read-error alert fires (`"Customers can't see their books"`).
- Confirm: one `tools/call` (`get_close_status`) against `https://ledger-desk-product.learn-mcp-step-01.workers.dev/mcp` with a known token. 5xx or timeout → platform problem; a single tool refusing while others work → go to #3.
- Logs: dashboard → Workers & Pages → `ledger-desk-product` → Observability. Recent deploy? `npx wrangler deployments list`.

**How to stop it**
- If it started right after a deploy: roll back now (see #4) before investigating further.
- If not a deploy: nothing to "stop" server-side; the worker is already failing. Do not redeploy blindly on top.

**How to fix it**
- Check Cloudflare status (cloudflarestatus.com) for a platform incident → if platform, wait and monitor.
- If our code: reproduce on staging (`wrangler tail ledger-desk-staging` while calling one tool), fix, test (`npx tsc --noEmit; npx vitest run`), deploy staging, verify, deploy prod.
- Durable Object errors on one object only → the object may be wedged; `wrangler tail` shows which class; restarting happens naturally on eviction, or redeploy.

**How to tell customers**
- Status page: "Investigating", then "Identified" (only once known), then "Resolved" with what was affected and the window (times in UTC). One line, no internals, no other customer's data.

## 2. A close is stuck (started, never ends)

**How to find it**
- Symptom: "A close is stuck" alert; or a customer says the month never finished.
- Logs: search `workflow:"monthly_close"` for the customer's `correlationId`/`jobId` (`company:<cid>:close:<yyyy-mm>`). A `status:"started"` with no `closed`/`timed_out`/`stopped` after 25 h is stuck (the two review windows are 1 day each).
- Case file: the matter's status in the case file DO shows where it stopped (`waiting_on_owner` = normal wait, `open` with no recent step = stuck).

**How to stop it**
- The coordinator is the stop switch: as the company owner, `halt_process` (tool) on that company/period, or `coordinator.halt(companyId, period)` from the Coordinator DO. This stops the workflow spending budget on further steps.
- Workflow instances can also be terminated from the dashboard (Workflows → monthly-close(-staging) → the instance → Terminate).

**How to fix it**
- Usual causes: a step threw and retried past its limit; the owner/accountant event never came (timeout path should handle it); budget refused (`endStep` reason `budget`).
- After halting: inspect the last completed step in the dashboard, fix the cause (e.g., raise `CLOSE_BUDGET_MICRO_USD`, or the owner answers), then re-start the close for that period. `start_close` is idempotent per instance ID, so a restarted job resumes the same instance if it is still alive, or creates a fresh one if the old one ended.
- The book is never silently re-posted: posting goes through the door with idempotency keys.

**How to tell customers**
- To the one customer: "Your December close paused while we fix X; your books are unchanged; we will resume it and confirm." Status page only if more than one customer is affected.

## 3. One tool refuses for everyone (e.g., record_expense)

**How to find it**
- Symptom: expense-recording alert; chat says "permission denied" or "the door refused".
- Logs: `{mcp_tool:"record_expense", ok:false}` lines; read the `error` in the tool's response text.
- `permission_denied` for every role → role contract/config broke; `authority_failed` → membership store/runtime problem; `control_failed` → a KSoR rule refused (expected business behaviour, not an incident).

**How to stop it**
- If it writes bad data: disable the tool for customers by redeploying with it removed from the role contract (staging first). Reads keep working.

**How to fix it**
- Compare with staging: same refusal there? Then it is code/config → fix + test + deploy (staging → prod).
- Only in prod → runtime configuration difference (secrets, bindings). Check `npx wrangler secret list` and the deploy output bindings; never print secret values.

**How to tell customers**
- "Recording expenses is temporarily unavailable; nothing you recorded was lost or duplicated; use the review screen meanwhile." Status page if it lasts more than an hour.

## 4. A bad deploy (rollback)

**How to find it**
- Errors or latency spike right after `wrangler deploy`; the version in `wrangler deployments list` matches the deploy time.

**How to stop it**
- Roll back to the previous version:

  ```text
  npx wrangler rollback
  ```

  (or `npx wrangler deployments list` → note the ID → `npx wrangler rollback <deployment-id>`). Do it on the affected worker only (`ledger-desk-product` by default; add `-c wrangler.staging.jsonc` for staging).

**How to fix it**
- Reproduce on staging, fix, full checks, redeploy staging, verify with a probe, redeploy prod.

**How to tell customers**
- If customers saw errors: one "Resolved" line with the window. If the rollback was invisible: no customer post needed.

## 5. A report that one company saw another's data (the worst one)

**How to find it**
- Treat any such report as true until proven otherwise. Get, from the customer: what they saw, when (UTC), and any screenshot with the correlation ID.
- Logs: the `correlationId` → `companyId` in the log line shows which company the request was served as. The tenant isolation suite (`npx vitest run test/tenant` or the cross-tenant suite from step 30) proves the wall in code but not in this one case.

**How to stop it**
- Immediately: pause the affected feature for everyone (disable the tool or roll back the deploy) before investigating.
- Do **not** ask the customer for more data than they already gave.

**How to fix it**
- Reproduce on staging with two made-up companies and the same call shape. If reproducible → code bug → fix with a failing test first (cross-tenant), then deploy.
- If not reproducible: audit the log lines for the window (company IDs only), the session minting path, and the row-level security of the Neon tables. Record findings.
- Per `docs/privacy-and-evidence.md`: never copy the customer's data into the repo or chat; work with synthetic data.

**How to tell customers**
- Affected customer first, privately, within 24 h: what happened, what data class was involved, what we did, what we are doing, one contact. Then the status page for the rest ("a bug affecting one account was fixed"). Follow the data-protection duties of the jurisdiction in `docs/founding-across-borders.md` if personal data was involved (notify as the law requires).
