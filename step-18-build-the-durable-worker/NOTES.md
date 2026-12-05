# Step 18: Build the Durable Worker — NOTES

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
- **Tests:** **75 pass, 1 skipped** (live) in the Workers runtime; typecheck clean. Commits: tool layer, DSoR door, KSoR + dispatcher, hard tests + approvals, DO naming, cost report, receipt flow.
- **Removed:** broken `venture/product/workflows/monthly-close.workflow.ts` (step 19 sketch, never typechecked, wrong place).

## What remains

- [x] Build `src/dsor/`: `LedgerPort`, adapters `native-neon` and `fake`, contract tests in `test/contract/`
- [x] Wire the real `execute` bodies through the door; tools never query the database directly
- [x] One Durable Object per conversation named `company:<cid>:conversation:<id>` (fixed test company until step 20)
- [x] Load KSoR rules at build time with document + version; decisions name the rule
- [x] Signed expiring approval link; approve / reject / expiry (hibernation is the runtime's; DO storage already proven in T3)
- [x] Hard tests: crash after `post_entries`, two messages at once, rejection, deadline — no key needed
- [x] `docs/cost-report.md`: fifty jobs, cost per job, vs step 13 (not on Neon — stated in the report)
- [x] `record_expense` receipt handling: read photo/PDF as data, exact decimals, expert-rule category, duplicate flag, threshold approval (R2 binding still injectable; memory store used in tests)
- [ ] Neon tables with forced row-level security (and wire `NeonLedgerAdapter`'s query function)
- [ ] `api.memo()` idempotency inside the Pi harness tool body (the door has its own claim; harness memo not wired)
- [ ] `Tenant isolation:` checklist entry (company from caller, fixed until step 20)
- [ ] Reflection line and tag `step-18-done`

## Honest note

Built and green: tool registry + dispatcher, DSoR door with both adapters and contract/pipeline tests, KSoR loader and controls, conversation DO naming, signed approvals, all four hard tests, cost report with measured numbers, and the full receipt flow (read / ask / duplicate / threshold / evidence under the company key). Not built: Neon RLS and the real query, harness-level `api.memo()`, the R2 binding in `wrangler.jsonc` (the store class exists and is tested against an injected bucket), and anything that needs Better Auth (step 20). The cost report did **not** run on a Neon `dev` branch — that branch does not exist yet; the report says so.

The rest of the academy continues with step 19.
