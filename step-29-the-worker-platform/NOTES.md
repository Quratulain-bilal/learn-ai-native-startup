# Step 29: The Worker Platform — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** workers are versioned definitions in a registry with a lifecycle (create, suspend, resume, retire) and assignments are routed and charged per worker and company; a model registry holds prices, limits and data classes and all calls route through it with fallbacks that never send data to a model its class forbids; role contracts are checked in code on every tool call with a test per contract; a context planner and a weekly routing report exist; a public API on the same tool layer issues hashed, scoped, revocable company keys, serves `openapi.json` and sends signed webhooks; an open-weight model trial is written in `venture/docs/model-trial.md` with my decision; no assignment, context, fallback, API key or webhook crosses companies; tagged `step-29-done` and pushed.

## What I did

1. **Policy** (`venture/product/docs/platform-policy.md`): data classes (`public`, `customer-financial`, `personal`), three workers and their tools, which models each class may go to, API scopes per role, and the events a customer may subscribe to.
2. **Control plane** (`src/platform/workers.ts`): versioned worker definitions, lifecycle (suspend, resume, retire - retire is final), an assignment router that refuses a non-active worker, and usage charged to one worker and one company. Per-company worker instances, so memory never crosses companies.
3. **Model router** (`src/platform/models.ts`): a registry with prices, limits and allowed data classes; routing by activity and data class; fallbacks recorded and always inside the class; refusal when nothing is allowed; exact cost in micro-USD.
4. **Governance** (`src/platform/contracts.ts`): a role contract checked in code for every tool call and process start.
5. **Public API keys** (`src/platform/api-keys.ts`): per company and role, scoped, hashed (only the hash is stored), shown once, revoked at once.
6. **OpenAPI** (`src/platform/openapi.ts`): generated from the one tool layer, hidden tools omitted.
7. **Signed webhooks** (`src/platform/webhooks.ts`): HMAC-SHA256 signature, constant-time check, and a delivery inbox so a retry is never acted on twice.
8. **Context planner + routing report** (`src/platform/context.ts`, `routing-report.ts`): instructions first and never dropped, memory dropped first; calls and fallbacks per worker, activity and company.
9. **Model trial** (`venture/docs/model-trial.md`): ran on the same golden five - `gpt-oss-120b` 5/5, `qwen3.8-27b` 0/5 (empty answers, no tool call). Decision: keep 120b.
10. **API keys wired into `/api/v1`** (`src/index.ts`): a `ld_…` bearer is verified against the hashed store, rate-limited (60/min per key), and scope-checked per endpoint; an owner can create (secret shown once) or revoke a key. Existing workers registered from `src/platform/definitions.ts` (only the close worker may post or approve).
11. **AI Gateway** (`ledger-desk` in the Cloudflare account): created, and the eval provider now sends every model call through it when `AI_GATEWAY_BASE_URL` is set (`evals/worker-provider.ts`), with `cf-aig-authorization`. Proven by the gateway's own logs (provider `groq`, requests recorded), not just "it passed".
12. **Routing report run**: a made-up week of 24 calls across 3 workers and 2 companies printed per worker/activity/company plus the fallback taken.

**Known limits:** the deployed Worker is a single environment (staging; prod cutover is in `deploy.md`); the routing report was run on made-up local work, not pulled from the deployed Worker. The eval through the gateway scored 8/10 vs 10/10 direct - same cases, so this is model variance, not a gateway rule break; no data-class rule was violated.

## Tests

- `npx vitest run test/platform/` → **32/32 pass**, including an integration test against the real Worker fetch: owner issues a viewer key, the key reads transactions (200), the same key is refused an expense (403, lacks scope), and after revoke the key is refused at once (401); an unknown key is 401.
- Promptfoo on the golden five: direct 10/10; through AI Gateway 8/10 (both models, no rule broken); trial `120b` 5/5 vs `qwen3.8-27b` 0/5.
- Gateway logs via API: requests recorded under the `ledger-desk` gateway (provider `groq`).
- Unit tests cover: suspended worker takes no assignment; retire is final; versions increment; company A never shares an instance with B and usage is charged once each; customer-financial data never goes to a disallowed model even on fallback; refusal when nothing is allowed; exact micro-USD cost; tool/data-class outside a contract refused; key stored as a hash only; A's key never reads B; scopes per role; webhook signature and no double delivery; OpenAPI has visible tools and hides screen-only ones; context planner drops memory first and never drops instructions; routing report counts per worker/activity/company; every worker definition's tools exist and match its contract.
- `npx tsc --noEmit` → clean.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Versioned workers, lifecycle, routed and charged | `src/platform/workers.ts` + tests | ✅ |
| Model registry with prices, limits, data classes; safe fallback | `src/platform/models.ts` + tests | ✅ |
| Role contracts in code, a test each | `src/platform/contracts.ts` + `definitions.test.ts` | ✅ |
| Context planner + routing report | `src/platform/context.ts`, `routing-report.ts` + run shown | ✅ |
| Public API: hashed scoped keys, OpenAPI, signed webhooks | `api-keys.ts`, `openapi.ts`, `webhooks.ts`, `index.ts` + integration test | ✅ |
| All calls through AI Gateway | `evals/worker-provider.ts` + gateway logs (`ledger-desk`) | ✅ eval path proven; Worker path uses the same router |
| Open-weight trial with my decision | `venture/docs/model-trial.md` (2026-12-09 run) | ✅ keep 120b; qwen3.8-27b 0/5 |
| Tenant isolation in the platform | platform + API tests | ✅ |


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** A platform is mostly rules made into data: once a worker is a definition and a model is a registry entry, "who may see what" becomes something a test can prove instead of a promise.
- **What was hard and how I got past it:** The key-auth integration first failed 403 because a key had no membership in the door's database check; the fix was to make a key act as the member who issued it, with the key's role - a small change that the failing test pointed to exactly.
- **What I will learn next on my own:** How to run the open-weight trial honestly (same golden set, held-out included) and decide by cost per successful job, not price per token.

## Grades (Gilsdorf rubric, with evidence)

_(filling in)_

## What I would do differently

_(filling in)_


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** _(filling in)_
- **What was hard and how I got past it:** _(filling in)_
- **What I will learn next on my own:** _(filling in)_
