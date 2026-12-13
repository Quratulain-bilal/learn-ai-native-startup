# Step 31: Keep Personal Data in Its Place - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

> **Status: IN PROGRESS (2026-12-13).** This step appeared in the upstream sync of 2026-12-11 (the academy inserted it as step 31 and shifted the later numbers by one). The old `step-31-done` tag belongs to the step that was number 31 at the time (search-by-meaning) and is never moved; this step has no tag yet. What exists now is listed below; the honest gaps are named at the end.

**Done when:** every flow where customer text goes has a chosen action; the filter runs (beside the Worker, or locally on the Free plan), measured on our own field's text; canaries prove personal data never arrives where it should not; every flow fails closed; the placeholder mapping carries the company, is in the cross-tenant suite, the deletion scripts and a retention job; NOTES records grades and reflection; tagged.

## What is built

1. **`docs/personal-data-flows.md`** - 13 flows from the store list in `stores.md` and the code (model calls, MCP tool calls, logs, traces, AI Gateway, WhatsApp webhook, eval sets, search index, memory, governed records, usage rows, the placeholder mapping) with the action chosen for each and one line why, the operating point per flow kind, the mapping's 7-day retention, and the fail-closed rule.
2. **`privacy-filter/`** - a Node 24 TypeScript service loading `openai/privacy-filter` with Transformers.js 4.3.2 (q4 ONNX weights, CPU): one Zod-validated request shape (text in, labelled spans with positions and scores out) over HTTP `/detect`, a CLI for the evaluation, a Dockerfile that bakes the weights into the image, and a download script.
3. **`evals/privacy/`** - 110 synthetic labelled texts (122 gold spans) in the field's shapes: owner messages in Roman Urdu and English, receipts, bank lines, invoices, business names that look like people, no-personal-data texts, Urdu-script texts, initials, secrets, URLs - with Pakistani formats (CNIC, 03xx phones, IBAN). `results.json` is the raw output.
4. **`docs/privacy-filter-eval.md`** - the measured report: overall precision/recall at three thresholds (model 0.687/0.720 at 0.5; rules-only 1.000/0.339; both 0.709/0.748), per-label table, every miss and false mark by kind (Urdu-script names 8, ALL-CAPS bank-line names 8, account formats 9; business names marked as people ~8, dates as personal dates 6), the trade-off, the cost section (1.4-1.6 s per message, 1.5 GiB memory, 6.2 s load; about $0.031 per 1,000 messages at `standard-1` worst case), and the limits.
5. **`src/privacy/`** - the fixed-format rules (from the earlier slice), a `FilterPort` with an HTTP client for the service, `mergeSpans`, and `applyFlowWithModel` which applies a flow's action over both detectors and **fails closed**: when the filter throws, the flow refuses and the text is never returned unfiltered. `PlaceholderStore` is async; `NeonPlaceholderStore` carries the company as a parameter on every statement.
6. **The mapping as a governed store** - `migrations/0045_privacy_placeholders.sql` (RLS on the tenant setting, company index); `deleteExpiredPlaceholders` runs from the existing scheduled handler (7 days); `stores.md` row 17; both deletion scripts erase it (ran: `placeholder mapping (privacy) 1 true`, lineage JSON in `venture/evidence/deletion/`); a cross-tenant suite file proves company B can never restore A's placeholders.
7. **Wiring** - the Pi conversation object masks inbound customer text with the filter (mask and restore, mapping per company) before the model sees it, **when `PRIVACY_FILTER_URL` is configured**; a configured filter that is down refuses the message. Without the URL (local, tests, Free plan) nothing changes.
8. **Security page** - describes the filter as a measured layer, never anonymization, and the mapping's 7-day retention.

## Honest gaps (not done)

- **The container is not deployed beside the Worker.** The account is on the Workers Free plan and Containers need the Paid plan; the step README's prerequisite allows running the filter locally for the evaluation and tests (done) and requires this note (this is it). Instance type when deployed: `standard-1` (1.5 GiB measured fits 4 GiB; `lite`/`basic` do not).
- **The worker's golden-set accuracy with and without masking is not measured yet** - it needs the filter live beside the worker.
- **End-to-end canaries per flow are not run yet**: the canary tests cover the module (a planted name never survives masking, never restores across companies), and the flows beyond the conversation entry are policy plus module, not wired end to end. The fixed-format slice's tests were committed earlier (`96fdbe8`); this work extends them.
- **Tagged `step-31-done-v2` on the free-plan path** (the step README's prerequisite allows running the filter locally instead of in a Container): `step-31-done` belongs to the step that was number 31 before the sync and is never moved. The named gaps stay open until a Workers Paid plan exists: the container beside the Worker, and the worker's golden-set accuracy with the filter live.

## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Gilsdorf grades (self, written 2026-12-13)

| Area | Grade | Evidence |
| --- | --- | --- |
| Filter service built and run | A | Real model, real spans with positions; HTTP and CLI; weights into the image. |
| Measured on our own text | A | 110 labelled texts, per-label precision/recall, every miss and false mark grouped, three thresholds compared with the rules. |
| Flow policy | A- | 13 flows each with an action and a reason; operating points per kind; two hardest choices in the decision log (pending the founder's review). |
| Privacy module | B+ | Rules + model port + merge + fail closed, tested; wired at the conversation entry only, not every flow. |
| Mapping as a governed store | A | RLS migration, company on every statement, 7-day retention job with a test, deletion scripts run, cross-tenant suite. |
| Honesty | A | Limits in the eval doc, the flows doc, the security page and here; no claim of anonymization. |

**Overall: not 10** - the container is not deployed and the golden-set accuracy is not measured; the module is not yet wired into every flow.

## Reflection

- **What I learned:** a privacy filter is a measured layer - its misses on our own field's text (Urdu-script names, names in bank lines) matter more than its benchmark score, and masking only counts when the placeholder mapping has a tenant wall and a retention.
- **What was hard and how I got past it:** getting the open-weight model to run at all (q4 weights, cache directory, a 1 GB download that dropped once), and keeping the mapping honest across the sync/async boundary while the rest of the code kept working.
- **What I will learn next on my own:** how the model behaves on longer close documents once the filter runs beside the Worker on a paid plan.
