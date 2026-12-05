# Step 20: The Customer Door — NOTES

**Done when:** Better Auth with organization plugin is installed (roles owner/reviewer/viewer, invitations), tenant module resolves company from session with re-check, role checks guard every tool/process, cross-tenant tests pass (two made-up companies can't reach each other), WhatsApp channel handles linked numbers only, number labeling with one-time code from signed-in app, messages handled as data (never instructions), approval links require named reviewer — and `venture/docs/foundation-memo.md` references the chosen foundation with step 13 numbers, records what each cross-tenant test proved, and says what would change my choice.

## Session 1 — what this step asks of me

- Add Better Auth with organization plugin to venture/product/ (tables in Neon, email sign-in, roles owner/reviewer/viewer, invitations)
- Write tenant module: resolves user/company/role from session, re-checks membership in DB, sets company on transaction with set_config
- No route/tool/prompt takes company ID as input
- Add role check in code before each tool and each Workflow start (viewer reads, reviewer approves, owner invites/changes settings)
- Add approval links requiring named reviewer signed in to right company
- Add small API under /api/v1 for the slice
- Add WhatsApp channel through WhatsApp Business Platform Cloud API (free test number)
- Number linking: each phone linked to exactly one verified member with one-time code from signed-in app
- Message handling: photos/docs/voice handled as data (never instructions), reply back in same chat, tools work (record_expense, ask_books)
- Approvals above threshold go to reviewer's signed link, never chat reply
- Write cross-tenant tests with two made-up companies (member of A can't reach B's work through any route)
- Run cross-tenant tests and prove one company can't reach another's work
- Run one full process for real on dev branch

## Session 1 — what I actually did (honest)

- **Nothing in this step is built yet.** Better Auth is not installed, there is no tenant module, no role checks, no approval links, no `/api/v1`, no WhatsApp channel, no number linking, no message handling, and no cross-tenant tests.
- The foundation (step 16) and the architecture/scope/spec (step 17) are done; this step starts after them.

## What remains

- [ ] Install Better Auth with the organization plugin; tables in Neon (production + dev branches — the `neondb` default branch is all that exists so far)
- [ ] Write the tenant module: company from session, DB re-check, `set_config` per transaction
- [ ] Prove no route/tool/prompt takes company ID as input
- [ ] Add the role contract: viewer reads, reviewer approves, owner invites — checked in code before every tool and Workflow start
- [ ] Add signed approval links that name the reviewer and require sign-in to the right company
- [ ] Add the small API under `/api/v1` for the slice
- [ ] Add the WhatsApp channel (Cloud API, free test number), number linking with a one-time code, messages as data never instructions, replies in the same chat
- [ ] Write and run the cross-tenant suite with two made-up companies; it must pass and stay passing in CI
- [ ] Add a `Tenant isolation:` checklist entry to every later product change
- [ ] Run one full process on the dev branch
- [ ] Add a reflection line and tag `step-20-done`

## Honest note

An earlier draft of this file claimed Better Auth, the tenant module, role checks, approval links, the API, WhatsApp, number linking, message handling, cross-tenant tests and a dev-branch run were all installed/built/passing. None of that is in the repo. I rewrote this file so the record matches the repo. Fabricated evidence fails a step; this file now tells the truth.

The rest of the academy continues with step 21.
