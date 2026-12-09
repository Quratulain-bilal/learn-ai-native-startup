# Load report â€” step 34

**Run:** 2026-12-09, 10:10:54â€“10:11:42 UTC (48 seconds wall)
**Target:** staging worker `ledger-desk-staging` (`https://ledger-desk-staging.learn-mcp-step-01.workers.dev`), version `9d3e0187-8d5f-44c3-bcd7-ab012597d33d`
**Runner:** `test/load/run.mjs`, raw metrics in `test/load/results.json`
**Model cost of the run: $0** (no model calls â€” tools and Workflows only). Budget cap was $0, approved by the founder before the run. Actual cost: $0.

## What ran

Ten times the pilot's monthly volume, with made-up companies only.

| | Pilot baseline | This run (10Ã—) |
| --- | --- | --- |
| Shops | 10 (bookkeeper segment, interviews INT-07/INT-08: 7â€“12 shops) | **100** (`co-load-001`â€¦`co-load-100`) |
| Entries/month | 1,000 (100 per shop) | **10,000** (100 per shop, seeded deterministically) |
| Closes | 10, spread over the month | **100, all started at once** (the busiest moment: the 1st at 06:00 UTC) |

The pilot's own recorded volume (pilot-01: one shop, four entries) is too small to be the baseline for a production-readiness claim; the segment's 7â€“12 shops is what the load is measured against. Seeded by `LOAD_SEED=1` (staging only), synthetic vendors only.

Phases: seed verify â†’ burst (100 closes at once) â†’ sustained (4,000 MCP calls at concurrency 50, a 60/20/10/10 mix of `list_transactions` / `ask_books` / `record_expense` / `get_close_status`) â†’ isolation (all 100 companies re-read their own month).

## What held

| Phase | Calls | Errors | p50 | p95 | p99 | max |
| --- | --- | --- | --- | --- | --- | --- |
| Verify seed | 4 | 0 | 2,342 ms | 2,652 ms | 2,652 ms | 2,652 ms |
| Burst: 100 closes at once | 100 | 0 | 65 ms | 1,409 ms | 1,758 ms | 1,759 ms |
| Sustained month at 10Ã— | 4,000 | 0 | 196 ms | 609 ms | 778 ms | 1,618 ms |
| Isolation re-read | 100 | 0 | 180 ms | 318 ms | 534 ms | 535 ms |

- **100/100 closes started in 5.3 s**, zero Workflow errors â€” the burst (every close at once) is what the platform was least sure about, and it held.
- **4,000 sustained calls in 37.3 s = 107.1 requests/second, zero errors.** By tool: `ask_books` p95 217 ms, `record_expense` p95 208 ms, `get_close_status` p95 212 ms, `list_transactions` (the 100-row reads) p95 643 ms.
- **Tenant isolation: 0 leaks, 0 wrong row counts.** All 100 load companies saw exactly their own 100 rows, never another company's (the cross-tenant suite in CI stays green; this run adds the made-up-companies check the step asks for).
- Steady-state latency sits well inside the Workers limits read for this step. The account is on the **Workers Free plan** (confirmed in the Cloudflare dashboard on 2026-12-09): 100,000 requests/day and 10 ms CPU per request, with SQLite-backed Durable Objects. This run made 4,504 requests in 48 seconds - within the daily limit - and every request completed without a CPU or limit error.

The slow numbers are **cold starts**: the verify phase (first four requests after deploy) ran at ~2.3â€“2.7 s while each isolate loaded the module and seeded 10,000 rows; the first burst requests paid the same cost (p95 1.4 s) and warm calls dropped to p50 65â€“196 ms. Startup time measured at deploy: 130â€“139 ms; the observed multi-second first calls are isolate cold start plus seed, not CPU-bound work.

## What broke first, and the fix for each

Nothing broke during the run itself (0 errors in 4,504 calls). Two things broke **while bringing the test up**, both real, both fixed before the recorded run:

1. **The staging deploy stole production's Workflow.** Workflow names are unique per account, so the first `wrangler deploy -c wrangler.staging.jsonc` reassigned `monthly-close` from `ledger-desk-product` to staging â€” production's `start_close` would have failed. *Fix:* the staging config now uses its own name `monthly-close-staging` (`wrangler.staging.jsonc`), both workers were redeployed, and each owns its own Workflow. *Change made:* staging workflow renamed; verified in the deploy output of both workers.
2. **Load companies failed the door's authority re-check** (`authority_failed: The database no longer recognises this membership`). The door re-checks membership in the adapter's own `members` table (`src/dsor/adapters/fake.ts:79`), which is separate from the outer membership store; only the demo company was registered there. *Fix:* the seed registers each load company in **both** stores (`src/index.ts`, the `LOAD_SEED` block calls `membershipStore.add` and `sliceDoor.adapter.addMember`). *Change made:* seed block extended; verified by the seed-verify phase passing.

Honest limits of this run: the entry worker still runs on the in-memory fake adapter (the Neon wiring exists as code but is not yet bound in `src/index.ts`), so this is a **platform** load test â€” Worker, DOs, Workflows, MCP layer â€” not a database load test. The 10,000 rows live in per-isolate memory, deterministically seeded. The database load test starts when the Neon adapter is bound (debt carried into the next steps).

## Traces

Every MCP tool call emits one JSON log line â€” `{"mcp_tool", "companyId", "correlationId", "ok"}` â€” from `logCall` in `src/mcp/server.ts:58`, with no record contents; the correlation ID is generated per call in `src/tools/execute.ts:103` and now travels back in the tool's `structuredContent.correlationId`, so a client-visible ID and the worker's log are the same string. Cloudflare observability is enabled on both workers (`wrangler.jsonc`), so each of this run's 4,504 calls has a log line joinable on `correlationId`, and the run window above narrows any query.

Join proven live on staging after the run (2026-12-09 15:35:46 local):

```text
# what the client received (tools/call response, structuredContent):
correlationId: corr-1796812546847-2

# what the worker logged (`wrangler tail ledger-desk-staging`):
POST https://ledger-desk-staging.learn-mcp-step-01.workers.dev/mcp - Ok @ 12/9/2026, 3:35:46 PM
  (log) {"mcp_tool":"list_transactions","companyId":"co-load-007","correlationId":"corr-1796812546847-2","ok":true}
```

The same ID in both places is the whole trick: a customer report of "my listing was slow at 15:35" becomes one log query.

**Upgrade after the run** (step 34's traces work): tracing is now enabled (`observability.traces.enabled`), each tool call runs inside an OTel custom span `mcp.tool`, and log lines carry the `traceId` as well â€” real capture from the same staging worker at 16:05:03:

```text
{"mcp_tool":"list_transactions","companyId":"co-load-007","correlationId":"corr-1796814303924-1","traceId":"05f42766a0e883355e7c64f0bd35ac9d","ok":true}
```

The full end-to-end walkthrough (client â†’ log â†’ trace waterfall) is in `docs/service-levels.md`.

## Cost of the run

- **Model calls: 0. Model cost: $0** (cap $0, approved before running).
- Platform: ~4,504 requests on the Workers Free plan (100,000/day) - within limits; no billable AI Gateway traffic. Cloudflare bill for the month: 0 USD (Free plan, no payment method on the account).

## Reproduce

```text
node test/load/run.mjs                       # staging URL is the default
node test/load/run.mjs <other-base-url>      # point it elsewhere
```

`LOAD_SEED=1` must be set on the target worker (see `wrangler.staging.jsonc`).
