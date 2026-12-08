# Step 29: The Worker Platform — NOTES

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
9. **Model trial** (`venture/docs/model-trial.md`): framework ready; the side-by-side run needs a key so it is not filled or claimed yet.

**Still to do:** wire `/api/v1` endpoints to API keys in `src/index.ts`, migrate the existing workers to definitions, and run the open-weight trial.

## Tests

- `npx vitest run test/platform/` → **25/25 pass**: suspended worker takes no assignment; retire is final; versions increment; company A never shares an instance with B and usage is charged once each; customer-financial data never goes to a disallowed model even on fallback; refusal when nothing is allowed; exact micro-USD cost; tool/data-class outside a contract refused; key stored as a hash only; A's key never reads B; revoked key refused at once; scopes per role; webhook signature and no double delivery; OpenAPI has visible tools and hides screen-only ones.
- `npx tsc --noEmit` → clean.

## Grades (Gilsdorf rubric, with evidence)

_(filling in)_

## What I would do differently

_(filling in)_

## Reflection

- **What I learned:** _(filling in)_
- **What was hard and how I got past it:** _(filling in)_
- **What I will learn next on my own:** _(filling in)_
