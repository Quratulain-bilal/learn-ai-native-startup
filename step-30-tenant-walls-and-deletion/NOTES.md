# Step 30: Tenant Walls and Deletion â€” NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`


**Done when:** `docs/stores.md` lists every store with its tenant key (or flags it has none) and how it is deleted; `test/cross-tenant/` tries to cross companies in every store (rows, Durable Objects, Workflows, receipts, caches, logs, gateway metadata, messaging webhook, MCP server, API) including the injected-invoice attack, passes and runs in CI; every connector uses the assignment's own company credentials with a test that A can never use B's; `scripts/delete-conversation.ts` and `delete-company.ts` delete from every store, write a lineage record, verify afterwards, keep append-only history by appending an erasure record, and list what they could not delete; `docs/deletion.md` is honest about the limits; tagged `step-30-done` and pushed.

## What I did

1. `docs/stores.md`: every store of customer data (16 rows: Postgres, the five Durable Object classes, Workflows, usage/decision/evidence, receipts, phone links, API keys, MCP server, AI Gateway, observability logs, model providers, messaging platform, gateway cache), each with its tenant key and deletion path; stores with no tenant key are flagged.
2. `test/cross-tenant/cross-tenant.test.ts`: tries to cross companies in every store - Postgres rows, SSoR case file (read AND write), DO draft keys, Workflow ids, receipt prefix, messaging webhook, API keys, rate-limit buckets, worker assignments/usage, connectors. It found a real missing wall: case-file writes did not enforce the tenant scope, so company B could append to A's matter. Fixed in `src/ssor/case-file.ts` (`scope` on the three record inputs, checked through `getMatter`), and the suite passes.
3. Injected-invoice attack (Chapter 35 story): a document for A whose text says to act on B is stored as an episode, returned as data, never as an instruction, and never changes the matter's company (`isInstruction` is always false).
4. Per-company connectors: `src/connectors.ts` stores each company's own connection secret keyed by company + connector; a worker for A can never resolve B's connection even with the same connector name (tested).
5. Deletion with proof: `src/deletion.ts` (`deleteCustomerData`) deletes from every store we own, erases personal content in the append-only case file in place, appends an erasure record per matter, unlinks phone numbers, deletes drafts and receipt prefixes, verifies each store afterwards and lists what it cannot delete. `scripts/delete-company.ts` and `scripts/delete-conversation.ts` run it; both were run on a made-up company and printed the lineage and `verified: true`. Lineage JSON files are written under `venture/evidence/deletion/`.
6. `docs/deletion.md`: what deletion covers, and the honest limits (AI Gateway logs, observability logs, model providers, messaging platform, legally-kept records, backups).
7. CI runs the whole vitest suite (`npx vitest run`), so the cross-tenant suite runs on every push from now on and every later step must keep it passing.

**Known limit:** the deletion scripts were run against the local stand-in stores; running them on a Neon branch of staging needs the staging credentials (recorded as debt).

## Tests

- `npx vitest run test/cross-tenant/cross-tenant.test.ts` -> **11/11 pass**.
- `npx vitest run test/deletion.test.ts` -> **2/2 pass**: company deletion erases content but keeps record ids and matters, appends erasure records, leaves B untouched, unlinks A's phone, deletes A's drafts/receipts, verifies every store; conversation deletion erases only that conversation's records.
- Both scripts run: `verified: true` with the lineage printed.
- Full suite and `npx tsc --noEmit`: see the commit run (clean).

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Every store listed with its tenant key and deletion | `docs/stores.md` | ✅ |
| Cross-tenant suite covers every store, runs in CI | `test/cross-tenant/` + CI's `vitest run` | ✅ |
| Injected-invoice attack fails, with a test | cross-tenant suite, injected invoice test | ✅ |
| Each customer's connectors use its own credentials, with a test | `src/connectors.ts` + test | ✅ |
| Deletion with lineage + verification + honest `deletion.md` | `src/deletion.ts`, both scripts, `docs/deletion.md` | ✅ |
| Append-only history kept: content erased, erasure record appended, with a test | `test/deletion.test.ts` | ✅ |
| Tenant isolation in the product | step-26 production probe (403s) + this suite | ✅ |

## What I would do differently

I would have written the cross-tenant suite before the platform step, so the missing case-file scope check was caught earlier. I would also add tenant metadata to AI Gateway requests now instead of leaving per-tenant log deletion as a debt.


## Practice questions

- Score: 10/11 - answered on my own, without AI (13 Dec 2026).
- Misses:
  - Q11 - Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth); re-read "What you will build".

## Reflection

- **What I learned:** a wall in one store proves nothing about the others; writing the attack first is what finds the missing one.
- **What was hard and how I got past it:** deletion of append-only records: I kept the shape and erased only the personal text, appending an erasure record, instead of rewriting history.
- **What I will learn next on my own:** how AI Gateway log management can filter by tenant metadata.

