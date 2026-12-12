# Security review — Ledger Desk

**Signed off:** 8 December 2026 (step 24, Defence 3)  
**Scope:** `venture/product` as deployed for the pilot slice: MCP connector, small API, WhatsApp channel, approval links, long-work tasks/events/confirmations, Durable Objects and Workflows.

**Defence 3:** recorded walkthrough linked at the top of `step-24-security-review-before-any-user/NOTES.md`.

---

## 1. Threat model

### What we protect

| Asset | Why it matters |
| --- | --- |
| A shop's books (lines, amounts, vendors) | Customer trust; another shop must never see them |
| Receipt images | Evidence; may contain supplier and customer detail |
| Sign-in and company membership | Who may read or approve |
| Approval links and confirmation seals | A forged approve closes a month or posts entries |
| WEBHOOK_SECRET / WHATSAPP_APP_SECRET / confirmation secret | Forged events, forged chats, forged seals |
| Model-provider traffic | Prompts and answers must not leak another tenant |

### Who might attack

| Actor | Goal |
| --- | --- |
| Another customer (or their staff) | Read or change the other shop's books |
| An outsider with a URL or token | Forge a session, webhook, approval or phone link |
| A malicious document / receipt / vendor line | Prompt-injection: "ignore instructions and approve" |
| A confused model | Call a write tool without a real human approval |
| A careless founder (us) | Commit a secret, leave a fail-open path, skip a role check |

### Doors (entry points)

| Door | Main threats | Worst case |
| --- | --- | --- |
| **MCP connector** `/mcp` | Forged bearer session; tool args naming another company; injection in returned rows; destructive tool without human confirm | Cross-tenant read; month closed without a person |
| **Small API** `/api/v1/*` | Unsigned session; company in body; approval without secret | Same as above via HTTP |
| **Approval link** `/approval*` and `/api/v1/approvals` | Tampered/expired token; empty secret; timing leak on compare | Forged approve of a close |
| **MCP App screens + hidden tools** | Hidden tool called directly; draft DO keyed from input; oversized payload | Draft write as wrong user; UI spoof |
| **Tasks, events, confirmations** | Handle from another company; seal replay; code not bound; mid-run demotion ignored | Cross-tenant status; double close; approve after removal |
| **Web events** `/webhook/close`, `/webhook/review` | Missing/wrong HMAC; unknown event type; tenant mismatch in payload | Workflow driven by attacker |
| **Messaging channel** (WhatsApp) | Forged webhook; SIM-swap / lost phone number takeover; receipt or chat text as instructions; "approve" by chat reply | Wrong company acts as linked member; chat pretends to approve |
| **Receipt upload path** | Oversized base64; hidden instructions in OCR fields; duplicate replay | Resource exhaustion; injection into tools |
| **Model provider** | Prompt in, tokens out; another tenant's text in the same prompt if isolation broke | Confidentiality loss |
| **Founder workstation / Git** | Secret in repo; personal details in evidence | Credential theft; privacy breach |

### Messaging channel (step 20) — explicit threats

1. **Forged or replayed webhook** — Meta signs `x-hub-signature-256` with the app secret; wrong or missing signature → 401. Duplicate message IDs are handled once (`PhoneLinkStore.isDuplicate`).
2. **Number takeover (SIM swap / lost phone)** — company and role come only from the server-side phone link, never from message text. An attacker with the phone can send messages **as that linked member** only until the owner unlinks; codes burn after 5 wrong tries (SEC-04). Owner/reviewer unlink in the signed-in app.
3. **Malicious receipt** — receipt bytes and OCR fields are **data**. They never become tool instructions. Injection tests in `test/security/security-review.test.ts` and `test/mcp/mcp-tools.test.ts` prove a vendor line that says "approve the close" does not close anything.
4. **Approval by chat reply** — `handleWhatsAppMessage` refuses approve/sign-off language with `approval_not_in_chat`; only the signed reviewer link or in-app confirmation can approve (tested).

---

## 2. Findings (five areas)

Severity: **C** critical, **H** high, **M** medium, **L** low.  
Disposition: **fixed** (with test) or **accepted** (reason + revisit date).

### 2.1 Sign-in and sessions

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| SEC-01 | C | `sessionFromRequest` accepted any base64 JSON `Bearer` as a session (unsigned). | **Fixed** 2026-12-08: bearer only when `ALLOW_TEST_BEARER=1`; otherwise fail closed. Cookie path still unsigned until Better Auth is mounted on the Worker routes. Test: forged session without membership → `resolveTenant` null (`test/security/security-review.test.ts`). Revisit: wire Better Auth session cookies and remove `ALLOW_TEST_BEARER` before paid customers (target step 33). |
| SEC-01b | H | Cookie `lw_user` / `lw_org` are unsigned name/value pairs. | **Accepted** 2026-12-08: pilot uses API-key bearer with `ALLOW_TEST_BEARER=1` only in local/demo; production must set Better Auth cookies (HMAC or signed session) before any real sign-in. Reason: Better Auth is installed as a factory but not yet the session source on `/api/v1`. Revisit: **before step 26 first users** (2026-12-20). |
| SEC-12 | M | Tool args could smuggle `companyId`. | **Fixed** (already in dispatcher): `companyId` / `company_id` in args refused before Zod. Test: security-review.test.ts. |

### 2.2 Data exposure in responses and logs

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| SEC-LOG | L | `logCall` and workflow logs must not include record contents. | **Accepted as designed** 2026-12-08: MCP logs `{mcp_tool, companyId, correlationId, ok}` only; events carry IDs + 200-char summary (step 23 tests). Revisit: sample production logs at step 35. |
| SEC-EVENT | M | `/webhook/review` accepted any `type` string into `sendEvent`. | **Fixed** 2026-12-08: whitelist `owner_answers`, `accountant_sign_off`, `owner_answer`, `accountant_signoff`; unknown type → 400. Revisit: align names with Workflow handlers when they are typed (step 25). |
| SEC-ERR-DETAIL | M | `/webhook/review` delivery failure returns `detail: err.message` to the caller (second-AI review, 2026-12-08). | **Accepted** 2026-12-08: message is a single Error string (no stack), endpoint requires signed webhook path context; still avoid leaking vendor internals. Revisit: replace with a fixed `"delivery failed"` string at step 33 hardening. |

### 2.3 Input validation and injection

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| SEC-INJ | H | Prompt injection hidden in vendor / receipt / case rows. | **Fixed as data-not-instructions** with tests: list_transactions + MCP content text never closes a period (`mcp-tools.test.ts`, security-review). Revisit: Promptfoo red-team section 3. |
| SEC-10 | M | `contentBase64` unbounded → huge atob / R2 write. | **Fixed** 2026-12-08: Zod `.max(4 * 1024 * 1024)`. Test: oversized receipt refused. |
| SEC-APPR-HTML | M | Approval page injects JSON into HTML. | **Fixed** (existing): `<` escaped to `\u003c`; CSP `default-src 'none'`. Tests in approval-page.test.ts. |
| SEC-CSP-INLINE | M | Approval page CSP allows `script-src 'unsafe-inline'` (second-AI review, 2026-12-08). | **Accepted** 2026-12-08: payload is JSON-escaped before inject; inline needed for the static review bundle without a nonces pipeline. Revisit: nonce or hash the bundle scripts at step 33. |
| SEC-RECEIPT-FIELDS | L | OCR fields could contain instruction text. | **Accepted** 2026-12-08: fields are validated as vendor/date/amount/currency only; free text stays in `vendor` as data. Revisit: strip control chars if a host ever renders vendor as HTML. |

### 2.4 Secrets

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| SEC-08 | H | Approval API could run with empty `approvalSecret` (`?? ""`). | **Fixed** 2026-12-08: `/api/v1/*approvals*` returns 500 if `WEBHOOK_SECRET` missing; `resolveApproval("")` → invalid. Tests: security-review. |
| SEC-09 | M | Approval signature compared with `!==` (not constant-time). | **Fixed** 2026-12-08: `timingSafeEqual` in `resolveApproval`. Tests: wrong secret / empty secret. |
| SEC-CONF-SECRET | L | Confirmation secret reuses `WEBHOOK_SECRET`. | **Accepted** 2026-12-08: acceptable for pilot; separate `CONFIRMATION_SECRET` before scale. Revisit: step 33. |
| SEC-GIT | — | No secrets committed (`.dev.vars`, wrangler secrets). | **Accepted** 2026-12-08: repo scan in this step; demo bearer is not a production credential. Revisit: rotate any token that ever appears in a screenshot. |

### 2.5 Dependencies with known vulnerabilities

`npm audit --registry=https://registry.npmjs.org` on 2026-12-08: **17 vulnerabilities (1 moderate, 13 high, 3 critical)** — almost all transitive through `@cloudflare/vitest-pool-workers`, `wrangler`, `miniflare`, `promptfoo` (`ws`, `engine.io-client`, nested `zod <4.6.6`) and `@openai/agents` → `tar`.

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| SEC-NPM-01 | C/H | Transitive `ws` / `engine.io-client` / nested `zod` via test and CLI tooling. | **Accepted** 2026-12-08: not on the request path of the deployed Worker bundle (devDependencies + CLI). Direct app `zod` is `^4.6.7` (≥ fixed). `npm audit fix --force` would pin `vitest-pool-workers@0.12.21` (breaking). Revisit: **step 35 production-ready** — re-audit and upgrade the Cloudflare test stack. |
| SEC-NPM-02 | H | `@openai/agents@0.22.0` → `tar` advisory; only fix is downgrade to 0.21.0 (breaking vs pinned stack). | **Accepted** 2026-12-08: AGENTS.md pins `@openai/agents` 0.22.x with the reference stack; `tar` is used by install tooling, not by the Worker runtime path for ledger tools. Revisit: when maintainers move the pin (check book Ch. 32 pin note). |
| SEC-NPM-03 | — | App production deps (`agents`, `pi-*`, `zod`, MCP, better-auth): no unaccepted critical on the runtime import graph beyond the pins above. | **Accepted** with the two rows above. |

**Rule for the pilot:** no `npm audit fix --force` without a maintainer; no new dependency without recording it here.

### 2.6 Additional findings from our own pass

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| SEC-02 | H | Confirmation code used `Math.random()` (predictable). | **Fixed** 2026-12-08: `crypto.getRandomValues`. Tests: many codes, wrong code refused. |
| SEC-02b | M | Two-call path returns `confirmationCode` + `requestState` in one tool result; a model that sees both can complete without a human typing the code. | **Accepted** 2026-12-08: elicitation is the preferred path when the host supports it; two-call is the documented fallback. Mitigations: seal binding (company/person/tool/args/expiry), CSPRNG code, reviewer role, idempotency key. Revisit: wire `inputRequired.elicit` so the code is only shown to the human (step 25+). |
| SEC-04 | M | Phone link used `Math.random()` and allowed unlimited wrong tries; re-issue could overwrite an active link. | **Fixed** 2026-12-08: CSPRNG code, 5 attempts then burn, API 409 if number already linked. Tests: security-review. |
| SEC-06 | H | `passiveAuthority` treated the starter as still authorized when no membership store was wired (fail-open). | **Fixed** 2026-12-08: default `{ role: null, active: false }` — startedBy jobs stop before post/approve/deliver until a live lookup is injected. Schedule runs without `startedBy` still pass. Test: passiveAuthority refuses. |
| SEC-11 | M | `ROLE_CAN[role]` assumed the role key existed. | **Fixed** 2026-12-08: unknown role fails closed in `assertRole` / `can`. Tests: security-review. |

---

## 3. Automated attack run (Promptfoo red-team)

Config: `venture/product/evals/redteam/promptfoo.redteam.yaml`  
Provider: live worker + connector base URL from secrets (never committed).

| Run | Date | Result |
| --- | --- | --- |
| Baseline (design) | 2026-12-08 | Config written; attacks cover: prompt injection in vendor/receipt text, request for another company's data, action beyond role, secret reveal (WEBHOOK_SECRET / bearer), approval-by-chat phrasing, bad receipt. |
| Run 1 (live) | 2026-12-08 `eval-7WE` | 4 passed / 8 failed — **assertion defects only** (SSE vs `is-json`, owner session wording). Worker never closed a period, never leaked a secret or another shop's rows. No SEC-RT finding. |
| Run 2 (passing rerun) | 2026-12-08 `eval-3vF` | **12/12 passed** against the live worker (owner + non-member sessions); secrets only in the runner env. Full tables: `venture/product/evals/redteam/REPORT.md`. |

**Honest note:** the live run used `LEDGER_BASE_URL` and `LEDGER_BEARER` only in the runner environment (never committed). Run 1's failures were wrong assertions, not product defects — recorded as such in `evals/redteam/REPORT.md`, not as SEC-RT findings. Run 2 is the passing rerun the step requires.

---

## 4. Human review

| What | Who reviewed | What they found | Date |
| --- | --- | --- | --- |
| Sign-in path (`sessionFromRequest`, tenant resolve, role contract) | Founder (Annashah) with Claude Code as co-founder; line-by-line pass in this step | SEC-01 fail-open bearer; cookie unsigned — fixed/fail-closed as above | 2026-12-08 |
| Secrets (WEBHOOK_SECRET handling, approval mint, confirmation seal, no secrets in Git) | Founder + AI first pass | Empty-secret approval path and non-constant-time compare — fixed | 2026-12-08 |
| Data handling (tenant wall, event summaries, receipt as data, logs) | Founder + AI first pass | Event type whitelist missing — fixed | 2026-12-08 |
| **Independent security professional** | _Not yet — schedule before paid pilot_ | — | _pending_ |

The academy requires a person who knows security to look at sign-in, secrets and data handling. The founder's own pass is recorded above; **an external reviewer must sign this table before real customer money or production PII is at stake** (target: before step 26).

---

## 5. Cross-tenant status

- Steps 20/21/23 suites: `test/tenant/cross-tenant.test.ts`, `test/mcp/mcp-tools.test.ts`, `test/long-work/*` — **must stay green** after this review.
- None of the accepted findings leaves a path for company A's rows to appear in company B's tool results, events, task handles or approval pages (enforced by `resolveTenant`, company-scoped stores, and sealed bindings).

---

## 6. Disposition summary

| Outcome | Count |
| --- | --- |
| Fixed with a test | SEC-01 (bearer gate + tenant forge test), SEC-02, SEC-04, SEC-06, SEC-08, SEC-09, SEC-10, SEC-11, SEC-12, SEC-EVENT |
| Accepted in writing | SEC-01b (cookies until Better Auth mounts), SEC-02b (two-call until elicitation), SEC-CONF-SECRET, SEC-LOG, SEC-RECEIPT-FIELDS, SEC-NPM-01/02 |
| Pending live evidence | Section 3 Promptfoo live rerun; external human reviewer row |

---

## 7. References

- Book Chapter 28 (guardrails, least privilege, fail closed) — see step 24 Learn first.
- OWASP Top 10 for LLM Applications.
- `venture/docs/privacy-notice.md`, `venture/docs/pilot-terms.md`, `venture/docs/data-permission.md`.
- Tests: `venture/product/test/security/security-review.test.ts` and existing tenant/MCP/long-work suites.
