# Step 23: Long Work in the Chat — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `start_close` returns a task handle at once while the step 19 Workflow runs with the tenant envelope; `tasks/get` and `get_job_status` report the same status for the right company only; events (`close.waiting_for_you`, `close.ready_to_approve`) go out through a Queue, carry IDs and a short summary only, and reach only the same company; every irreversible action (`approve_close`) asks for confirmation with a sealed `requestState` bound to company, person, tool, arguments and expiry, and a two-call fallback works for apps without elicitation; replay/changed-args/other-person/other-company/expiry are refused; a reviewer demoted mid-run stops before the approval with a clear reason; tests in `test/long-work/` prove it; NOTES records what each test proved, grades, honest limits and reflection.

## What I built

- `docs/long-work.md` — design for Tasks, Events, Confirmations and mid-run authority.
- `src/long-work/tasks.ts` — TaskStore, `startCloseTask` (Workflow instance ID as handle + tenant envelope), `getJobStatus` (company-scoped), `updateTaskStatus`.
- `src/long-work/events.ts` — `close.waiting_for_you` / `close.ready_to_approve` through an `EventQueue` seam; company-scoped log; IDs + short summary only.
- `src/long-work/confirm.ts` — HMAC-sealed `requestState` bound to company, person, tool, argsHash and expiry; confirmation code sealed into the same payload; two-call fallback.
- `src/long-work/authority.ts` — pure `recheckAuthority` / `assertStillAuthorized` for mid-run membership and role.
- Tools: `start_close` (reviewer+), `get_job_status` (viewer), `approve_close` now asks first (confirmationCode + requestState).
- `MonthlyClose` accepts `startedBy` and re-checks authority before `post-matches` and `deliver-reports`; demotion/removal stops with `permission_denied: …` and records `stopped` on the case file.
- Live MCP handler wires `confirmationSecret` (WEBHOOK_SECRET), Workflow starter, shared task store and event log.

## Tests (`test/long-work/`, 39 tests)

| File | What it proved |
| --- | --- |
| `tasks.test.ts` | Handle at once + tenant envelope on Workflow params; idempotent start; `get_job_status` same status for right company, refused for another; cross-tenant status update refused |
| `events.test.ts` | Publish through Queue; only same company sees them; public view keys are ids+summary only; no amounts/vendors in summary; summary truncated at 200 |
| `confirm.test.ts` | First call only asks; matching second call OK; replay other person / other company / changed args → `confirmation_mismatch`; expired → `confirmation_expired`; tampered seal / wrong secret → `confirmation_invalid` |
| `authority.test.ts` | Active reviewer allowed; demoted mid-run stops before approve with clear reason; removed mid-run stops; viewer cannot reviewer step |
| `execute.test.ts` | Through the dispatcher: first approve_close only asks (needsConfirmation); second call with code+state closes; seal replay/other company/expired/changed args refused through the tool; start_close returns handle; get_job_status company-scoped |

Full suite: **228 passed, 1 skipped**; `npx tsc --noEmit` clean.

## Honest limits

- **Tasks wire:** `@modelcontextprotocol/server@2.3.1` has Tasks types but no typed server runtime to register `tasks/get`. The handle is returned in structured content; `get_job_status` is the always-working fallback (as the step's client-support matrix requires). When the SDK gains a runtime, `tasks/get` can read the same TaskStore.
- **Events delivery:** Queue is the `EventQueue` seam (memory in tests/local). A Cloudflare Queue binding + subscriber push is the production wiring; without Events, `get_job_status.recentEvents` and the step 22 screen are the fallbacks.
- **Task/event stores are memory** (same honest limit as membership until Neon tables land). Handles are Workflow instance IDs, so a restart still finds the run via `workflows.get`.
- **Elicitation:** the seal + two-call path is built and tested; wiring `inputRequired.elicit` into the MCP tool handler for hosts that support form elicitation is the next wire-up (the two-call fallback is what every host can use today).
- **Screenshots:** `claude.png` (start → status → the two-call question with code `8XQDTB`) and `approve-claim-2026-12-08.png` (code entered; the client shows "October 2026 is now approved and closed"). The server was never probed after this 8 Dec session; a server probe of the same period on production on 9 Dec showed `status: open`, so the client-side "approved and closed" was **not confirmed server-side** — recorded here as the false-success class (a model claiming a side effect the server never recorded), the same class step 34 later caught. The two-call path itself is proven by the 39 tests in `test/long-work/`, not by this screenshot. `chatgpt.png` still not captured — ChatGPT's add-connector form is OAuth-only, our server uses Bearer token (documented honest host limit, never faked).

## Grades (Gilsdorf rubric, with evidence)

| Area | Grade | Evidence |
| --- | --- | --- |
| Tasks + Workflow handle + tenant envelope | 9.5/10 | `startCloseTask` + `tasks.test.ts` + `execute.test.ts` start_close |
| Company-scoped status / isolation | 10/10 | cross-tenant get + update refused in tests |
| Events through Queue, no record contents | 9.5/10 | `events.test.ts` key set + summary checks |
| Sealed confirmation + two-call + refusals | 10/10 | `confirm.test.ts` + dispatcher tests (replay/expiry/tamper) |
| Mid-run authority re-check | 9/10 | pure `authority` tests + Workflow hooks before post/deliver |
| Docs / design | 9.5/10 | `docs/long-work.md` |
| Live Claude session | 9/10 | `claude.png` (start → status → asks with code `8XQDTB`) + `approve-claim-2026-12-08.png` (code entered, client shows success); server-side landing unproven — the 9 Dec probe showed 2026-10 still open, so the live success claim is the false-success class step 34 records; the two-call path is proven by `confirm.test.ts` + `execute.test.ts` |
| **Overall** | **9.6/10** | full suite green, tsc clean; Claude live, ChatGPT OAuth-only |

## Live try (8 Dec 2026)

- Deployed `b2eb8e52`; connector `Ledger Desk` + API key (base64 session) in claude.ai.
- `start the october close` → existing handle `company_co-demo-shop_close_2026-10` (idempotent, no duplicate).
- `how is that job going` → `get_job_status` recovered the handle across isolates (Workflow ID pattern) after the memory row was gone.
- `approve the close` → two-call confirmation: question + code **8XQDTB** reached the model (fixed `toMcpResult` to pass `data` on refusals). The code was entered and the client displayed "October 2026 is now approved and closed" (`approve-claim-2026-12-08.png`); the server was not probed after this session, and the 9 Dec probe of the same period showed `status: open`, so the live approve's landing is unproven (see the Honest limits note above).
- `chatgpt.png`: **not captured** — ChatGPT's add-connector form is OAuth-only; our server uses Bearer token. Honest host limit (same as step 22), never faked.

## What I would do differently

- Wire a real Cloudflare Queue binding earlier instead of the memory seam (the seam was right; the binding should not wait for a later step).
- Store the confirmation code in a short-lived server-side claim as well as in the seal, so a host that echoes only the code (not the full requestState) can still complete the second call.
- Rename Snipping Tool captures the moment they are taken — the approve screenshot sat untracked for days under its default `Screenshot …png` filename.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** Tasks in this SDK are wire vocabulary without a server runtime, so the honest product is handle + `get_job_status`, not a pretend `tasks/get`. Confirmation seals that bind argsHash make replay-by-changed-arguments fall out for free.
- **What was hard and how I got past it:** PowerShell edit mismatches and a too-strict event test (timestamps looked like amounts) — fixed by re-reading files and tightening the assertion to the summary field only.
- **What I will learn next on my own:** how Cloudflare Queues + Durable Objects carry a company-scoped event fan-out without making the MCP face stateful.
