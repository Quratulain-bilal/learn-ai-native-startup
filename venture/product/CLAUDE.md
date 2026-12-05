# Ledger Desk product — working rules

Read `../CLAUDE.md` (the company rules) first. This file adds the rules for the product codebase.

## Pinned versions (do not change without asking me)

- `agents` 0.34.x (installed: 0.34.1)
- `@earendil-works/pi-durable` 1.6.x (installed: 1.6.1)
- `@earendil-works/pi-ai` 1.6.x (installed: 1.6.1)
- `@openai/agents` 0.22.x (installed: 0.22.0)
- Vitest 4.1.x with `@cloudflare/vitest-pool-workers` 0.23.x, so tests run in the Workers runtime.

Pi Durable is experimental and changes in minor releases. Before using any Pi Durable or agents API, read the installed docs, above all `node_modules/@earendil-works/pi-durable/README.md`. Never guess an API.

## Rules

- TypeScript strict mode; Node 24; one Cloudflare Worker.
- Tests run in the Workers runtime (`@cloudflare/vitest-pool-workers`), Durable Objects included.
- Write the spec and the failure tests before the code; a task is not done until its tests pass.
- Any tool with a side effect saves its idempotency key with `api.memo()` before the outside call.
- Keys and secrets never go in files. Use `.dev.vars` locally (gitignored) and Worker secrets when deployed.
- Use made-up data only. No real person's name, contact details or customer data.
- Never commit, push or deploy without my approval.
