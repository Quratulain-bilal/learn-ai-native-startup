# Step 39 notes

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** a shared skill and per-company skills are served over MCP with the standard extension (tenant-checked, privately cached), versions are drafts until approved (expert for shared, owner for per-company) with approvals in the audit log, each company's owner decides who may connect (enforced at sign-in, tested), company A's skill is never listed or served to company B (tested), the apps tested are recorded with `skills.png`, and the work is committed and tagged `step-38-done`.

## Client support tested

| App | Skills over MCP supported? | What it did |
| --- | --- | --- |
| Claude (web, connected connector) | No (2026-12-09) | Did not load the skills from the server; searched documents instead and honestly said the approval limits and chart of accounts were not found. The skills ARE served (`skills/list` returns 2, private) - the app just does not load them yet. Fallback: the skill can ship inside the plugin (step 40). |
| ChatGPT (web) | Not observed (2026-12-09) | Answered from general knowledge about fuel expenses; no connector call in the answer, so the skill was not loaded either. |

## What I did

## What I would do differently

## Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |
| Standard extension, not a client API | 8/10 | skills/list, skills/get and skill:// reads with SHA-256 manifests and private caching; the EMA extension (20.13) is replaced by our own owner-rules check, documented honestly |
| Tenant isolation | 9/10 | Cross-company test (A's skill never listed or served to B) plus a live staging probe |
| Tests first | 9/10 | 6 tests written before the code, covering every case the step names |
| Versions and approvals | 8/10 | Drafts never served; approvals in the audit log with version and manifest hash; the shared skill's seeded approval is provisional |
| Honesty | 9/10 | Claude/ChatGPT did not load the skills - recorded as observed, not hidden; provisional approval stated |
| Real data | 6/10 | Memory store; the Neon migration exists but is not wired into the worker yet |
| Overall | 8/10 | The server side is real, tested and live; the app side is Beta and did not load skills yet |


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- What I learned: a skill that travels with the connector is easy to keep up to date but never secret - the value must stay in the tools the skill calls.
- What was hard and how I got past it: the extension has no SDK support, so I implemented the standard methods by hand and verified them over the wire with live probes.
- What I will learn next on my own: how AI apps' skills support evolves - and how the plugin fallback in step 40 carries the same skill.
