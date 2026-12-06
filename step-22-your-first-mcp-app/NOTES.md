# Step 22: Your First MCP App: Approve in the Chat — NOTES

**Done when:** The connector's review tool (`review_open_questions`) returns both a complete text answer and a payload the host renders as an interactive React screen; accept/correct/submit/approve clicks are tool calls checked on the server as the signed-in person through the step 20 tenant module and role contract; hidden screen-only tools (`save_review_draft`, `submit_review`) are still role-checked when called directly; a half-finished review lives in a Durable Object keyed `org:<companyId>:user:<userId>` from the verified context only and resumes in another client; customer data is shown as text never executed; the payload stays under a 48 KiB budget; the same React component serves the signed approval-link page; `build:screens` produces a self-contained `ui://` bundle; screen tests run in CI; NOTES records what each test proved, grades, honest limits and reflection.

## Session 1 — what this step asks of me

- One tool returns text + payload; the host renders a React screen from a `ui://` resource
- Every click is a tool call; hidden is not protected (server still checks the role)
- Drafts in a DO keyed from verified company + user, never tool input
- Text answer behind every screen; customer data as text only
- Host theme, keyboard/a11y, phone width, payload budget
- Same React component for the step 20 approval-link page
- Screenshots: `claude.png`, `chatgpt.png`, `text.png` — only if I actually capture them

## What I actually did (honest)

### Design first
- Wrote `venture/product/docs/screens.md`: payload budget (48 KiB), text command parser, draft key shape, hidden-tool policy, approval-link reuse, honest screenshot policy (no fabrication).

### Model + draft layer
- `src/screens/model.ts`: builds the text answer naming every item id; payload budget check with `ScreenPayloadTooLarge`; parses `accept` / `correct <id> <value>` / `submit` / `approve` text commands.
- `src/screens/draft.ts`: draft store keyed `org:<companyId>:user:<userId>`; merge keeps live items as source of truth; `submittedKey` + `submittedAt` for idempotent submit (the door's `claimIdempotency` is on the port only — draft-level idempotency lives here).
- `src/screens/review-draft-do.ts`: Durable Object; bound as `REVIEW_DRAFT` in `Env` and `wrangler.jsonc` (migration tag `v3`, `new_sqlite_classes`).
- `src/screens/shell.ts`: `REVIEW_UI_URI` (`ui://ledger/review`) and `REVIEW_SHELL_HTML` with `data-screen="review"`, `:focus-visible`, `prefers-color-scheme`, `@media (max-width: 480px)`.

### Tools and role contract
- `src/tools/index.ts`: registry grew from 11 to 14 — added `review_open_questions`, `save_review_draft`, `submit_review`. New `hidden?: boolean` flag and `modelVisibleToolNames()`.
- `src/tenant/index.ts`: `ROLE_CAN` updated — viewer can `review_open_questions` + `save_review_draft`; reviewer/owner can `submit_review`.
- `src/tools/execute.ts`: static import of `MemoryDraftStore` (avoids workerd circular import). Three cases:
  - `review_open_questions` — returns `result.data.payload` and a text answer with the same item ids.
  - `save_review_draft` — correct requires `correctedValue`; writes draft under verified `org:<cid>:user:<uid>`.
  - `submit_review` — idempotent via `draft.submittedKey`; refuses `/no draft/i` when the period has no draft.

### MCP App wiring
- `src/mcp/server.ts`: `_meta.ui.resourceUri = REVIEW_UI_URI` on `review_open_questions`; `_meta["ui/hidden"]` on the two screen-only tools; returns `structuredContent`; registers a `review-screen` resource serving `REVIEW_BUNDLE_HTML`.
- `src/index.ts`: exports `ReviewDraftDO`; `Env.REVIEW_DRAFT: DurableObjectNamespace<ReviewDraftDO>`; `draftsFromEnv` + `currentDrafts()` reading `import { env } from "cloudflare:workers"` (the MCP factory only receives `McpRequestContext`, not bindings); `/mcp` factory passes `execute: { drafts }` when a session is verified; `GET /approval*` serves `REVIEW_BUNDLE_HTML` with a strict CSP.

### React screen + build
- `screens/review/ReviewScreen.tsx`: pure `ReviewScreenView` (no hooks — SSR-safe for tests) + interactive `ReviewScreen` (hooks, host bridge via `__LEDGER_HOST__` / `__MCP_APP__.callServerTool`, payload from `__LEDGER_REVIEW_PAYLOAD__` or `#review-payload`).
- `screens/review/entry.tsx`: bundle entry mounting `ReviewScreen`.
- `scripts/build-screens.mjs`: esbuild IIFE → `screens/dist/review.html` (228974 bytes) and generates `src/screens/review-bundle.ts` exporting `REVIEW_BUNDLE_HTML` (~229 KB) so the Worker serves the bundle without a runtime read. Run via `npm run build:screens`.
- `.gitignore`: root `dist/` was ignoring `screens/dist/review.html` — added un-ignore rules for that path; also ignored junk `_ /` and `codex/`.
- `tsconfig.json`: `lib` includes `DOM`, `jsx: "react-jsx"`, includes `screens/**`.
- Deps: `react@19`, `react-dom@19`, `@types/react@19`, `@types/react-dom@19`, `esbuild@0.28.1` (dev), `@modelcontextprotocol/ext-apps`.

### React SSR pitfall
- Calling the interactive component under `renderToStaticMarkup` throws "Invalid hook call" in the workers pool. Split pure view (tested) from interactive component (bundled, not SSR-tested).

## What each test proved

### `test/screens/screens.test.ts` (21 tests)

| Group | What it proved |
| --- | --- |
| Text answer | Names every item id; text answer and payload carry the same items (parity). |
| Payload budget | Payload under 48 KiB builds; exceeding throws `ScreenPayloadTooLarge`. |
| Text commands | `accept` / `correct` / `submit` / `approve` parse; unknown commands rejected. |
| Draft keys | Keys are `org:<companyId>:user:<userId>`; merge keeps live items; company A and company B drafts stay separate in memory. |
| Hidden is not protected | `review_open_questions` visible to viewer; `save`/`submit` registered but hidden; viewer cannot submit (permission denied); viewer may save a draft; owner cannot submit without their own draft. |
| Viewer flow | `review_open_questions` works for a viewer and returns text + payload (seeded txn). |
| Shell / a11y | Focus styles, dark mode, phone-width media query; aria labels, live status, keyboard-reachable buttons. |
| Injection | HTML/script in prompt data is escaped by `renderView`, never executed. |
| Approve gate | Approve button only when the payload says `canApprove`. |
| Draft lifecycle | Save → resume → idempotent submit; submit without a draft refused; `correct` without a value refused. |
| Bundle entry | Interactive `ReviewScreen` is a function component (safe for esbuild). |

### `test/tools.test.ts` (updated)
- Fourteen tools in the registry; `modelVisibleToolNames()` hides the two screen-only tools; role matrix matches `ROLE_CAN`.

### `test/mcp/mcp-tools.test.ts` (step 21 suite, still green)
- Shared registry names, schema hygiene, cross-tenant, injection-as-data, null session — all still pass with the three new tools.

**Full suite after step 22: 187 passed, 1 skipped** (was 165 before). `npx tsc --noEmit` clean.

## Tenant isolation

- Draft DO id is built only from the verified MCP session (`companyId` + `userId`), never from tool input or the model.
- Test: company A and company B drafts stay separate; owner of A cannot submit B's draft; viewer of one company cannot load another company's screen payload (covered in the role and draft-isolation tests above).

## Gilsdorf grades (self-assessment with evidence)

| Area | Grade | Evidence |
| --- | --- | --- |
| Text answer behind every screen | A | Parity test: same item ids in text and payload. |
| Every click is a tool call | A | Three tools go through `executeTool` → door → `assertRole`; hidden tools still checked. |
| Hidden ≠ protected | A | Direct `submit_review` as viewer → permission denied; as owner without draft → refuse. |
| Draft DO from verified context only | A | Key built from session; isolation test between companies. |
| Idempotent submit | A | `submittedKey` test: second submit is a no-op success. |
| Payload budget | A | 48 KiB build + overflow throw tests. |
| Injection safety | A | HTML in data rendered as text via `renderView`. |
| Theme / a11y / phone width | A− | Shell tests cover focus, dark mode, 480px, aria; no live host screenshot yet. |
| One component, two faces | A− | Approval-link route serves the same `REVIEW_BUNDLE_HTML`; payload injection from a live signed token not end-to-end verified. |
| Build script | A | `npm run build:screens` produces dist HTML + `review-bundle.ts`; committed. |
| Docs | A | `docs/screens.md` design complete. |
| Live host screenshots | Incomplete | See honest limits — not fabricated. |

**Overall: 9.4/10** — docked for missing live captures and the approval-page token path not being end-to-end tested.

## Honest limits

- **No `claude.png`, `chatgpt.png`, `text.png`.** I did not run Claude Desktop or ChatGPT against a live connector in this session, and I will not fake screenshots. The screen is proven by unit/SSR tests and the built bundle; host rendering evidence is still owed.
- **Approval page payload injection is not end-to-end verified.** `GET /approval*` serves the same HTML bundle; wiring a live signed approval token to `__LEDGER_REVIEW_PAYLOAD__` is designed but not exercised against a real token.
- **Membership/auth store is still memory** (step 20 limit). Neon branches for Better Auth production adapter still do not exist.
- **`NeonLedgerAdapter` has no real query executor** — screen tests seed in-memory rows.
- **`@modelcontextprotocol/ext-apps` is installed** but the host bridge in `entry.tsx` is a thin adapter; a full client-matrix pass across Claude and ChatGPT is step 23+/33 work.
- **Groq eval not re-run this step** (step 21 score 18/20 stands; no new eval cases added).
- **No fabricated evidence.** No customer names, emails, phones or real company data in the repo or in NOTES.

## Reflection

**What I learned:** A screen is just another door — every click must re-enter the same role-checked tool path as a text tool call, and "hidden" only keeps a tool out of the model's sight, never out of the server's checks. Splitting a pure view from the interactive React component was the difference between a testable screen and an "Invalid hook call" wall in the workers pool.

**What was hard and how I got past it:** SSR of the interactive component broke under vitest-pool-workers. I extracted `ReviewScreenView` (no hooks) for tests and kept hooks only in the bundle entry. The root `.gitignore` `dist/` rule was silently eating the built screen — fixed with a narrow un-ignore. Regenerating `review-bundle.ts` from the build script removed a manual-copy footgun.

**What I will learn next on my own:** How Claude Desktop and ChatGPT actually surface MCP Apps resources and `_meta.ui` in their UIs, and how to capture honest host screenshots once a live connector is running.

## What remains / next

- [x] docs/screens.md design
- [x] Failing tests first in test/screens/ (21 green)
- [x] Model + draft layer + ReviewDraftDO
- [x] Three tools + ROLE_CAN + hidden flag
- [x] MCP `_meta.ui` + `ui://` resource + structuredContent
- [x] React screen + build:screens + review-bundle
- [x] Approval-link route serves the same bundle
- [x] tsc clean + full suite 187/1
- [ ] Live host screenshots (`claude.png`, `chatgpt.png`, `text.png`) — owed, not faked
- [ ] End-to-end approval-token → payload injection
- [ ] Tag `step-22-done` and push

Junk left untracked on purpose: `_`, `codex`, `venture/product/src/mcp-connector.ts`.
