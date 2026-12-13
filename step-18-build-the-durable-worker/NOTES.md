# Step 18: Build the Durable Worker — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** the worker runs on Pi Durable with one Durable Object per conversation; its tools come from the shared registry in `src/tools/`; every side effect is replay-safe with `api.memo()`; an approval waits for the named reviewer on a signed link with nothing running while it waits; the hard tests pass (crash after a side effect, two messages at once, a rejection, a deadline); and `docs/cost-report.md` prices fifty jobs against the step 13 model.

## Session 1 — what this step asks of me

- Build the worker on Pi Durable from `spec.md`, with tools in a registry under `src/tools/` (one definition, two callers for step 21)
- One Durable Object per conversation, named `company:<companyId>:conversation:<conversationId>`
- The governed door (DSoR) in `src/dsor/`: port + `native-neon` and `fake` adapters + contract tests
- `record_expense` with receipt as data, exact decimals, duplicate flag, approval threshold
- KSoR rules loaded from what `ksor build` admitted, cited by document and version
- Neon record (assignments, steps, approvals, outcomes) with forced row-level security
- Signed, expiring approval link with approve / reject / expiry; hibernation while waiting
- Hard tests from recorded model answers: crash after `post_entries`, two messages at once, rejection, deadline
- `docs/cost-report.md`: fifty jobs on the dev branch, cost per job, compared with step 13

## Session 1 — what I actually did (honest)

- **Shared tool layer built:** `venture/product/src/tools/index.ts` defines all six tools from the slice spec — `list_transactions`, `suggest_category`, `ask_books`, `record_expense`, `request_approval`, `post_entries` — each with a model-facing description, a tight Zod schema, an output summary, the role it needs, and read-only / destructive annotations. No tool takes a company or user ID. `rolesAtLeast` implements the role contract.
- **Tool dispatcher:** `src/tools/execute.ts` runs every call through the DSoR door (Zod validation first; refusals returned as `ToolResult.error` with the DSoR code; `suggest_category` answers from admitted KSoR rules or says `needsExpert`).
- **Governed door (DSoR) built:** `src/dsor/` with the section 21 pipeline in order — identity, tenant (a company ID in arguments is refused), authority re-checked in the database, permission denied by default, idempotency claim, fresh state, controls from KSoR, decision recorded before any answer, refusals included, intent before any side effect, outcome settled (unknown never reported as success), money as exact decimals with a currency.
  - `src/dsor/port.ts` — `TenantContext`, `LedgerPort`, domain types, `DsorRefusal`.
  - `src/dsor/door.ts` — `DsorDoor` runs the pipeline, then calls the port only.
  - `src/dsor/adapters/fake.ts` — in-memory adapter, one state per company; `postEntries` persists lines so a crash replay can prove nothing posted twice.
  - `src/dsor/adapters/native-neon.ts` — Neon adapter with an injected `SqlQuery`, company-scoped statements; wired to the real Neon client in step 20.
  - `src/dsor/index.ts` — `createDoor`: the adapter comes from company settings, never from tool input.
- **KSoR loaded at build time:** `scripts/build-ksor.mjs` reads `venture/ksor/knowledge/rules/` and writes `src/ksor/admitted.ts` (20 rules; only `status: stable` with `ksor.approval`). `src/ksor/` exposes `listRules`, `cite` (`rules/…@2026-12-03`), `findCategoryRule`. `src/ksor/controls.ts` compiles rules into door `Control`s (personal expense, closed period, exact money); a refusal records the rule citation.
- **One DO per conversation:** `src/conversation.ts` builds and parses `company:<cid>:conversation:<id>` (rejects ids that could escape the shape). `PiWorker` parses its own name for `companyId` / `conversationId`; `getConversationStub` looks up the object. Test T4 proves two conversations and two companies never share state.
- **Signed expiring approvals:** `src/approval.ts` — HMAC-SHA256 links, `resolveApproval` / `actOnApproval` (approve, reject, expired, invalid), injectable clock, `ApprovalStore` keeps the first final act (a rejection cannot be flipped by a later approve).
- **Hard tests pass (10):** `test/hard-tests.test.ts` — **H1** crash after `post_entries` → second call with the same key is `duplicate`, one row; **H2** two messages at once → serialised (`maxInFlight === 1`), one key twice posts once; **H3** rejection → ledger untouched, store stays `rejected`, decision recorded; **H4** deadline → expired link refused, tampered expiry invalid, wrong secret invalid, URL round-trip.
- **Cost report:** `venture/product/docs/cost-report.md` + `evals/cost50.yaml` + `cost50.json` — 50 cases, three kinds, economy model, serial run. **49 rows: 14 passed, 19 with tokens, 30 empty (free-tier throttle).** Total **$0.001339575** / **10,911 tokens** → **PKR 0.02 per job that called the model** (agrees with step 16's PKR 0.03). Against step 13: the PKR 400 token assumption was ~20,000× too high for this stack; **owner review still dominates**. Limits listed in the report (not on Neon — no `dev` branch yet).
- **Receipt flow built:** `src/receipt.ts` — SHA-256 content hash, `readReceipt` (null/partial → lists missing fields, never guesses), `isDuplicate` (same supplier + date + amount), `needsApproval` (PKR ≥ 10,000 / USD ≥ 50, fail closed; product constant until the expert approves a KSoR rule). `src/evidence.ts` — `MemoryEvidenceStore` and `R2EvidenceStore` under `companies/<cid>/receipts/<hash>`; another company cannot read the key. `record_expense` through the door: unreadable receipt → question, nothing recorded; no receipt → `claimed-unverified`; readable → evidence stored + `attachDocument`; duplicate → flagged, not posted; over threshold → `needsApproval`, not posted; else one line posted with the vendor.
- **Receipt tests pass (18):** `test/receipt.test.ts` — read/hash/duplicate/threshold units, company-scoped evidence, and the six flow cases (unreadable asks, partial asks for the missing field only, missing receipt posts unverified, readable receipt evidenced, duplicate flagged once, threshold waits, same key never double-posts).
- **`api.memo()` wired in the harness (session 2):** `post_entries` in `src/pi-worker.ts` now saves its idempotency key with `api.memo("post_entries.key", …)` **before** `door.postEntries`. Test **T5** kills the object right after the side effect, reopens, replays the same key, and finds exactly one row for 4250.00. The door's own claim is the second guard; the harness memo is what the book asks for at the tool layer.
- **Module-scope shared state removed (session 2):** the old `let toolCalls` at module scope was shared by every object in the process (33.8 mistake #5). It is now an instance field on `PiWorker` (`toolCalls`), and the registry is built per object inside `#open()`. Tests read the counter from the instance.
- **Tests:** **76 pass, 1 skipped** (live) in the Workers runtime; typecheck clean. Commits: tool layer, DSoR door, KSoR + dispatcher, hard tests + approvals, DO naming, cost report, receipt flow, harness memo + shared-state fix.
- **Removed:** broken `venture/product/workflows/monthly-close.workflow.ts` (step 19 sketch, never typechecked, wrong place).

## Five mistakes of 33.8 — my own review (not Claude)

I went through [33.8](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/) by hand against `src/`:

1. **A Pi API that does not exist.** I checked every Pi call against the installed `node_modules/@earendil-works/pi-durable` README and `.d.ts`: `Harness.open`, `harness.root`, `harness.resume`, `defineTool`, `defineExtension`, `section`, `api.memo`, `AssistantEntry`, `openDurableObjectSqliteStorage`. All exist in 1.6.1. No invented API found.
2. **A side effect in a tool marked safe.** `spend_on_supplies` is read-only (no outside call) — safe is correct. `post_entries` has an outside call (the ledger) and **now** saves its key with `api.memo()` before that call. Before session 2 this was a real gap; T5 is the test that would have caught it.
3. **Code that keeps the object awake.** Searched `src/` for `setTimeout`, `setInterval`, `while (`, `await new Promise`: none in product code. Waiting is the runtime's park/sleep, not a poll loop. Approval wait is a signed link + store, nothing running while it waits.
4. **Trusting a signal.** There is no HTTP endpoint that feeds `harness.signal` yet (step 20). Approval links are HMAC-signed with expiry and a one-time claim in `ApprovalStore` (H4 tests tamper, expiry, wrong secret, double-act). The value of `by` will come from the signed token, never the request body.
5. **Shared state between conversations.** Found and fixed: module-level `toolCalls`. Also checked: `createRegistry()` is inside `#open()` (per object), `correlationCounter` in `execute.ts` is only a log-id sequence (not conversation data), `FakeLedgerAdapter` state is keyed by company. T4 proves two conversations/companies never share.

**Checklist extras:** no secret in a file (only `.dev.vars`, gitignored); release stamp not applicable yet (no versioned deploy from this step — the earlier deploy was config-only).

## Tenant isolation

- Company comes from the DO name (`company:<cid>:conversation:<id>`), parsed in the constructor — never from tool input.
- Door `TenantContext` is built from that name (`userId: "pi-worker"` until step 20 wires Better Auth); a `companyId` in tool arguments is refused (`tenant_mismatch`).
- Evidence keys are `companies/<cid>/receipts/<hash>`; another company cannot read them (tested).
- Cross-tenant suite in `test/contract/pipeline.test.ts` and `ledger-port.contract.test.ts` (stranger company refused) passes on the fake adapter.
- Neon row-level security is **not** wired yet — no `dev`/`production` branch exists; that is step 20. This step's isolation is code-level and fake-adapter-level only.

## Gilsdorf grades with evidence

- **The code matches the spec and the book: 9/10.** Evidence for: six tools, door pipeline in section 21 order, one DO per conversation with the required name shape, four hard tests named after 33.6 cases, cost report with measured numbers, receipt flow with all six branches. Evidence against: Neon RLS and the real query are honestly deferred to step 20; the R2 binding is not in `wrangler.jsonc` (store class tested against an injected bucket only).
- **The tests prove the hard cases: 9/10.** Evidence for: H1–H4 and T1–T5 all pass; T5 is the harness-level crash-after-post with `api.memo`; 76 green in the Workers runtime. Evidence against: one live Neon test is skipped (no branch); free-tier throttle left 30 empty rows in the cost run (stated in the report, not hidden).
- **The record is honest: 10/10.** Evidence for: every "not built" item is listed in the honest note and in What remains; the cost report says it did not run on Neon; no fabricated pilot, customer or payment appears anywhere in this step.

## What I would do differently

- Wire `api.memo` in the same commit as the first side-effect tool, not in a later session — the book's mistake #2 is exactly the gap I left open.
- Create the Neon `dev` branch before the cost run so the fifty jobs can be honest about running on the real adapter.
- Fix module-scope counters on sight; `let toolCalls` was a test convenience that was also a real 33.8 finding.

## What remains (honest)

- [x] Build `src/dsor/`: `LedgerPort`, adapters `native-neon` and `fake`, contract tests in `test/contract/`
- [x] Wire the real `execute` bodies through the door; tools never query the database directly
- [x] One Durable Object per conversation named `company:<cid>:conversation:<id>` (fixed test company until step 20)
- [x] Load KSoR rules at build time with document + version; decisions name the rule
- [x] Signed expiring approval link; approve / reject / expiry (hibernation is the runtime's; DO storage already proven in T3)
- [x] Hard tests: crash after `post_entries`, two messages at once, rejection, deadline — no key needed
- [x] `docs/cost-report.md`: fifty jobs, cost per job, vs step 13 (not on Neon — stated in the report)
- [x] `record_expense` receipt handling: read photo/PDF as data, exact decimals, expert-rule category, duplicate flag, threshold approval (R2 binding still injectable; memory store used in tests)
- [x] `api.memo()` idempotency inside the Pi harness tool body (T5 proves crash-after-post never posts twice)
- [x] Five mistakes of 33.8 checked by me and recorded above
- [x] `Tenant isolation:` entry recorded (code-level; Neon RLS is step 20)
- [ ] Neon tables with forced row-level security (and wire `NeonLedgerAdapter`'s query function) — **step 20**
- [ ] R2 binding in `wrangler.jsonc` — store class exists and is tested; binding is deploy config
- [ ] Tag `step-18-done` and push

## Honest note

Built and green: tool registry + dispatcher, DSoR door with both adapters and contract/pipeline tests, KSoR loader and controls, conversation DO naming, signed approvals, all four hard tests, cost report with measured numbers, the full receipt flow, harness-level `api.memo()` with T5, and the 33.8 review with the shared-state fix. Not built: Neon RLS and the real query (step 20), the R2 binding in config, and anything that needs Better Auth (step 20). The cost report did **not** run on a Neon `dev` branch — that branch does not exist yet; the report says so.


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

1. What I learned: a side effect is only replay-safe if the key is saved *before* the outside call, and the book's five mistakes are a review you do yourself — I found a real shared-state bug by searching for `let` at module scope.
2. What was hard and how I got past it: wiring `api.memo` correctly against the installed Pi Durable types (the signature is `memo(name, candidate, context)`) and proving it with a kill-and-replay test instead of trusting the docs.
3. What I will learn next: how Better Auth's verified token becomes the `TenantContext` in step 20, and how Neon row-level security makes the same isolation a database rule rather than only a code rule.

The rest of the academy continues with step 19.
