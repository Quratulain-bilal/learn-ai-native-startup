# Ledger Desk product — working rules

Read `../CLAUDE.md` (the company rules) first. This file adds the rules for the product codebase.

## Pinned versions (do not change without asking me)

- `agents` 0.34.x (installed: 0.34.1)
- `@earendil-works/pi-durable` 1.6.x (installed: 1.6.1)
- `@earendil-works/pi-ai` 1.6.x (installed: 1.6.1)
- `@openai/agents` 0.22.x (installed: 0.22.0)
- Vitest 4.1.x with `@cloudflare/vitest-pool-workers` 0.23.x, so tests run in the Workers runtime.

Pi Durable is experimental and changes in minor releases. Before using any Pi Durable or agents API, read the installed docs, above all `node_modules/@earendil-works/pi-durable/README.md`. Never guess an API.

## The slice

One month of books kept and closed for one small shop: transactions in, categorized, matched to the bank, exceptions chased, reports out, signed by the accountant. Two conversations: **telling** it an expense with a receipt, and **asking** it a financial question answered from the books. Not payroll, not tax returns, not a second country.

## Architecture decisions

- **One Durable Object per conversation.** Every chat with a shop gets its own object, so history survives restarts and two shops never share memory. Reason: Pi Durable's durability model needs a home per conversation.
- **One Workflow per business process (step 19).** The monthly close runs as a Cloudflare Workflow with a stable instance ID `company_<cid>_close_<yyyy-mm>` (Workflow rejects colons; the logical process ID in the case file stays `company:<cid>:close:<yyyy-mm>`), so a crash mid-close resumes and never posts twice. Reason: fixed steps beat an agent's judgment for a close.
- **Mechanism per job (book 34.1–34.2).** Chat turns → Pi Durable DO; fixed close steps + `waitForEvent` review → Workflow; bank/owner web events → signed HTTP endpoint + outbox accept-once; monthly start → Cron Trigger; budget/lock/stop switch → Coordinator DO; append-only case file → CaseFile DO now, Neon RLS in step 20. Reason: durability where the job needs it, not one tool for everything.
- **Neon with forced row-level security for records.** All customer data lives in Neon; every transaction sets the company with `set_config`, and RLS blocks cross-company reads. Reason: one database, tenant walls enforced by the database, not by app code alone.
- **The company always comes from the signed-in user**, never from tool input, a document or the model. Reason: the model can be prompted by a customer; the session cannot.
- **Side effects save their idempotency key with `api.memo()` before the outside call.** Reason: a retry must not double-post a payment.
- **Three records, one core, two faces.**
  - **KSoR** (`venture/ksor/`): the expert's approved rules are the only source the worker trusts. Skills and prompts cite document and version. Reason: Claude never records an approval.
  - **SSoR**: one append-only case file per matter (matters + case_records). Claims carry an origin (observed, confirmed, reported, inferred); corrections supersede; decisions are recorded before the action. Reason: the close must show its work.
  - **DSoR** (the governed door): one port in `src/dsor/` for the customer's own records, with adapters behind it (`native-neon` first, then QuickBooks or Xero). Every action passes identity, tenant, authority re-checked in the database, permission denied by default, idempotency, fresh state, controls from KSoR, the decision recorded before any answer, an intent record before any side effect, and money as exact decimals with a currency. No tool reads or writes customer records except through the door. Reason: one contract, many backends, and the evidence stays with the decision.
- **One tool layer shared by both faces.** The standalone worker (face 1) and the MCP connector (face 2) call the same tools in the same Worker; a rule is never written twice. Reason: two faces, one core the founder owns.

## Dependencies to avoid

- No ORM over Neon: plain SQL with Zod-validated inputs. Reason: RLS and `set_config` must be visible in every query.
- No second database, no Redis: Neon and Durable Object storage only. Reason: one source of truth per kind of data.
- No deprecated `McpAgent`: `createMcpHandler` for the stateless MCP server. Reason: Cloudflare deprecated the old class.
- No secrets in code or tests: `.dev.vars` locally, Worker secrets when deployed; tests use a scripted model. Reason: a key in a test is a key in Git.

## Trade-offs accepted

- Durable Objects need Workers Paid ($5/mo) from step 19; the free tier is enough until then.
- ksor is pre-1.0 and `ksor serve` runs on Node, not Workers, so the product indexes admitted documents itself; `ksor serve` is for my coding agent only.
- The economy model (Groq `openai/gpt-oss-20b`) answers the read-only worker; a smarter model is a setting (`PI_MODEL_ID`), not a rewrite.
- MCP Apps and generative UI arrive in steps 22 and 37; the connector itself arrives in step 21. The architecture reserves room for both now.

## Commands

```text
npm run typecheck        # TypeScript strict, no emit
npm test                 # Vitest in the Workers runtime
npx cf dev               # local Worker with Durable Objects
npx cf deploy            # deploy — only after I approve (staging: cf deploy --mode staging)
npx promptfoo eval -c evals/promptfooconfig.yaml
```

## Never list

- Never commit or push without my approval.
- Never put a key, a real person's name, contact details or customer data in any file.
- Never let a tool take the company ID as input.
- Never record an approval in the model's own words as if the expert signed it.
- Never report `OUTCOME_UNKNOWN` as success or failure; settle it by reconciliation.
- Never retry a money action blindly; the door settles it, not the agent.
- Never invent evidence: no fake interviews, users, payments or achievements.

## Decisions from the step 28 audit (2026-12-08)

- **Bulk import asks, never decides.** A whole CSV is validated first; if any row is malformed nothing is written. A repeated vendor+amount+currency row (not necessarily the same date) is returned for the owner's confirmation and posts only with `confirmDuplicates`. Reason: a real repeat purchase can look identical, and the owner's trust dies on one silent wrong entry.
- **In-memory stores are a known stand-in, not production-safe.** `MemoryUsageStore`, `MemoryEvidenceStore` and the case store lose data on restart and do not share between isolates. Do not treat them as the tenant wall; move them to Neon + RLS in steps 29-30.
- **Money answers must be exact and cited.** Pilot-01: "ek baar bhi galat cash bataya to mera bharosa khatam". Compute with exact decimals, never a float, and name the entries behind every total.
- **Never run `npm audit fix --force`.** Versions are pinned; transitive advisories are accepted in writing with revisit dates.
- **CI is the gate.** `.github/workflows/ci.yml` must stay green; `main` is protected and requires the `check` status. The tool-selection eval runs when `GROQ_API_KEY` is set and skips otherwise (debt D9: make it key-free).
