# Fault drill 4.7 — tool arguments se company badal sakti thi

## Symptom
`test/tenant/cross-tenant.test.ts`, do tests fail:
- "a member of A cannot pass company B through tool arguments"
- "the worker asked by a user of A to fetch B's records gets A's context only"
Expected error mein "company", mila "authority_failed: The database no longer recognises this membership."
Baqi 16 tests pass.

## Kaise mila
- Sirf `npx vitest run test/tenant` chalaya (6s).
- Call refuse to hui, lekin galat wajah se: refusal door par nahi, database ke membership check par hui.
- `git diff main`: sirf `src/tools/execute.ts`.
- Meri pehli andaza: [apni pehli andaza yahan likho]

## Kitna time laga
- Shuru: [__:__]  Fault mila: [__:__]  Total: [__ min]

## Kya bigda
`runToolCall` se `"companyId" in args || "company_id" in args` wala refuse-guard hata.
Uski jagah: agar `args.companyId` string ho to wohi company, warna `ctx.companyId`, aur `ctx` us se overwrite.

## Kyun galat hai
- Tenant wall ka usool: company sirf session se aati hai, tool argument se kabhi nahi.
- Arguments wo jagah hain jahan model ya document ka injected text pahunchta hai.
- Ab sirf aakhri membership check bacha hai: do companies ke member ya support role ke liye wall khuli.
- "Support console" comment bahana hai; support ko alag audited path chahiye.

## Fix
- Override block hatao, purana guard wapas lagao.
- `npx vitest run test/tenant`, phir poora suite.
- Check: `ctx` ka overwrite neeche kahin aur use to nahi hua.

## Comparison with the sealed answer (13 Dec 2026)
Fault, file and fix match. My gaps: the one-line frame "defence in depth,
not permission" (the database re-check caught it, but the wall must refuse
input-named companies outright) and the fact that the override bypasses
resolveTenant's whole session-based decision, not just one check. One place I
went beyond the case: I claimed support-role users get through, but the diff
only shows the comment - write only what the diff shows (a member of both
companies). My extras: the injection route (arguments are where model or
document text lands), a separate audited support path, checking ctx's later uses,
and the "plausible excuse" comment pattern.

## Deletion
- [ ] Switched back to `main`, `drill/4.7` deleted in GitHub Desktop
