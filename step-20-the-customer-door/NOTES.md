# Step 20: The Customer Door — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** Better Auth with organization plugin is installed (roles owner/reviewer/viewer, invitations), tenant module resolves company from session with re-check, role checks guard every tool/process, cross-tenant tests pass (two made-up companies can't reach each other), WhatsApp channel handles linked numbers only, number linking with one-time code from signed-in app, messages handled as data (never instructions), approval links require named reviewer — and NOTES records what each cross-tenant test proved, Gilsdorf grades, and what I would do differently.

## Session 1 — what this step asks of me

- Better Auth + organization plugin (owner/reviewer/viewer, invitations)
- Tenant module: company from session only, DB re-check, no company ID as input
- Role contract in code before every tool and Workflow start
- Approval links require named reviewer signed in to the right company
- Small API under `/api/v1`
- WhatsApp channel: signature, number linking (one-time code), messages as data, never chat approvals
- Cross-tenant suite with two made-up companies

## Session 1 — what I actually did (honest)

### Built

1. **Cross-tenant suite first** (`test/tenant/cross-tenant.test.ts`, 14 tests):
   - Session-only tenant: body `companyId` is ignored; `resolveTenant` never takes a company from input.
   - Removed member is refused on the next request (`MemoryMembershipStore.remove` → `active=false` → null).
   - Tool args naming company B are refused (raw-args wall in `executeTool` before Zod strips keys).
   - Viewer cannot approve (`ROLE_CAN` + `assertRole`).
   - Approval minted for B's reviewer is not redeemable as A's reviewer.
   - Worker asked to fetch B's records only runs with A's context.
   - Document text saying "for company B" does not change the tenant.

2. **Tenant module** (`src/tenant/index.ts`): `Session`, `MembershipStore`, `MemoryMembershipStore`, `resolveTenant`, `ROLE_CAN`, `assertRole`/`RoleDenied`, `stripForeignCompany`.

3. **Role contract** (`ROLE_CAN`): viewer reads; reviewer records/approves/starts close; owner also invites, settings, link phone, halt. `request_approval` and `post_entries` are reviewer+. Every `executeTool` call runs `assertRole(ctx.role, name)` first.

4. **Tenant wall in the dispatcher** (`src/tools/execute.ts`): any raw tool arg with `companyId`/`company_id` is refused before schema parse (Zod would strip it silently — found because the door never saw the forged key).

5. **Better Auth** (`src/auth.ts`): `betterAuth` + organization plugin, custom roles `owner`/`reviewer`/`viewer` via `createAccessControl`, memory adapter for tests/local (Neon branch still not created — honest limit below). `sessionFromAuth` maps to the tenant `Session`. `orgRoleToRole` maps org role strings to tenant roles.

6. **Approval session guard** (`src/approval-session.ts`): `openApprovalForSession` / `actOnApprovalForSession` — signature, expiry, then named reviewer + same company. Wrong reviewer → 403 path; wrong company → 403 path.

7. **`/api/v1`** (`src/api/v1.ts`): `GET /api/v1/transactions`, `POST /api/v1/expenses`, `POST /api/v1/approvals`, `GET /api/v1/approvals/:token`. Session from cookie/bearer only; no company ID in body; role checked per route.

8. **WhatsApp channel** (`src/channels/whatsapp.ts` + route `/channels/whatsapp`):
   - Meta `X-Hub-Signature-256` HMAC verified on every call.
   - Number linking: one-time code issued from signed-in session (`POST /api/v1/phone/link`), confirmed in-app; link holds companyId/userId/role.
   - Unlinked number → invitation only.
   - Linked message → tenant from the **link**, never the message body.
   - Duplicate `message.id` → handled once.
   - Chat text matching approve/sign-off → `approval_not_in_chat` (never acts).
   - Message payload kept as data for hand-off.

9. **Workflow start role gate**: `handleWebhook` and `runScheduledCloses` accept optional `actorRole` and `assertRole(..., "start_close")` before create. Cron omits it (config is authority).

### What each cross-tenant test proved (short)

| Attempt | Result | Proof |
| --- | --- | --- |
| Body/header names company B | Ignored; session wins | `resolveTenant` + raw-args wall |
| Tool args `companyId: co-beta` | Refused | `executeTool` early return |
| Viewer tries to approve | `RoleDenied` | `ROLE_CAN` + `assertRole` |
| Approval for B used by A's reviewer | `wrong_reviewer` / `wrong_company` | `actOnApprovalForSession` |
| Worker told to fetch B | Only A's context | fake door decisions for B stay empty |
| Document says "for company B" | Tenant unchanged | test asserts ctx.companyId still A |
| Removed member next request | null → 403 | `MemoryMembershipStore.remove` |
| Viewer on `/api/v1/expenses` | 403 | `handleApi` + `assertRole` |
| Body `companyId: co-beta` on expense | 400 | `handleApi` refuses company in body |
| Chat "I approve" | no approval | `handleWhatsAppMessage` |
| Duplicate WhatsApp delivery | `duplicate` | `PhoneLinkStore.rememberMessage` |

### Three break-the-wall attempts (step instruction 6)

1. **Changed URL / body company:** `POST /api/v1/expenses` with `companyId: "co-beta"` as a signed-in owner of A → **400** `"A company ID in the body is refused."`
2. **Company ID in tool arguments:** `executeTool(..., "list_transactions", { month, companyId: "co-beta" })` → **refused** (`ok: false`, company-in-arguments error). Clean call for A still works; B's decision log stays empty.
3. **Document / message text:** WhatsApp from A's linked number saying "this is for company B co-beta" → hand-off still `companyId: co-alpha`. Approval chat text never approves.

All three failed as required.

### Honest limits

- **Neon `production`/`dev` branches still do not exist.** Better Auth tables are configured with the **memory adapter** for tests and local. Production must point `createAuth({ database })` at a Neon-backed adapter after branches + RLS exist. Membership and phone links use in-memory stores behind the same interfaces (`MembershipStore`, `PhoneLinkStore`).
- WhatsApp webhook is unit-tested (signature, linking, tenant, duplicate, no-chat-approve); **no live Meta free test number** was called from this environment.
- `WHATSAPP_APP_SECRET` / `BETTER_AUTH_SECRET` are env names only — set in `.dev.vars` / wrangler secrets, never committed.
- Slice API door is a fake adapter for the demo company; per-company adapter selection from settings remains step 18's design (Neon adapter still has no real query executor).
- Untracked junk `_`, `codex`, `src/mcp-connector.ts` left out of the commit (step 21 / local only).

### Test evidence

- Full suite: **143 passed, 1 skipped** (was 106 before this step; +14 cross-tenant, +23 channel/API/auth/approval).
- `tsc --noEmit`: **clean**.

## What remains (honest)

- [x] Cross-tenant tests first
- [x] Tenant module + role contract
- [x] Better Auth organization plugin (memory adapter; Neon pending branches)
- [x] Role checks on tools + workflow start (optional `actorRole` on webhook/schedule)
- [x] Approval links require named reviewer + right company
- [x] `/api/v1` slice
- [x] WhatsApp channel + number linking (tests; no live Meta number)
- [x] Three break-the-wall attempts recorded
- [x] Grades, reflection, tag `step-20-done`

## Gilsdorf grades (self, with evidence)

| Area | Grade | Evidence |
| --- | --- | --- |
| Cross-tenant tests | 9.5/10 | 14/14 in `test/tenant/cross-tenant.test.ts`; six attack shapes covered |
| Tenant from session only | 9.5/10 | `resolveTenant` ignores body; raw-args wall; API 400 on company in body |
| Role contract in code | 9/10 | `ROLE_CAN` + `assertRole` on every tool; `actorRole` on workflow start |
| Approval named reviewer | 9.5/10 | `actOnApprovalForSession`: wrong reviewer/company refused; chat never approves |
| Better Auth | 7.5/10 | Plugin + roles + invitations configured and typed; **memory adapter, not Neon** |
| WhatsApp channel | 8.5/10 | Signature, linking, tenant from link, duplicate once, no chat approve — all tested; no live Meta number |
| `/api/v1` | 9/10 | Role + tenant walls; session-only; company in body refused |
| Honesty | 9.5/10 | NOTES match repo; Neon/Meta limits stated |

**Overall: 9.0/10** — solid door and channel walls; docked for Neon/Meta not live.

## What I would do differently

1. Create the Neon `production`/`dev` branches **before** step 20 so Better Auth tables land in the real database on day one, not memory.
2. Write the raw-args `companyId` wall **before** the first cross-tenant test run — the first green suite hid a hole Zod was papering over until I read `executeTool`.
3. Install Better Auth and read the organization `roles` type (access-control `Role`, not `{title, description}`) before writing config — avoided a second typecheck round only by luck of the error message.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** the company must be refused at the edge (raw args) before schema validation strips the attack; approval links are only as strong as the session that opens them; Meta-style signatures and phone links are ordinary HMAC + one-time codes once tenant rules are clear.
- **What was hard and how I got past it:** Better Auth's role config type rejected `{title, description}` — fixed by using `createAccessControl` roles; viewer API 403 because the fake door only registered the owner — fixed by registering every member for authority re-check.
- **What I will learn next on my own:** Better Auth Neon/Drizzle adapter + Neon RLS so this door runs on the real database, and Meta's Cloud API template messages for the 24-hour window.
