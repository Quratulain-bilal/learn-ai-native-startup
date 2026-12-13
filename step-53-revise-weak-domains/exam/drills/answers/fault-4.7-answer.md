# Fault drill answer — 4.7 Multi-Tenant Data on Neon and Better Auth

Sealed. Open only after writing `exam/drills/fault-4.7.md`.

## The fault I planted

`src/tools/execute.ts`, at the top of `runToolCall`: the tenant-wall refusal (`if ("companyId" in args || "company_id" in args) return refused`) was replaced by a "support console" override that takes `args.companyId` and rebuilds `ctx` with it. The company now comes from tool input when the caller names one.

Branch: `drill/4.7` (one commit on top of main; never push, never merge).

## Why it is wrong (the objective it violates)

The company must come from the signed-in session (Better Auth company → TenantContext), never from a tool argument, body, header, document or the model. `resolveTenant` already re-checks membership for the session's company; letting the arguments override the company bypasses that decision entirely. Here the DSoR door's authority re-check caught it second (`authority_failed: The database no longer recognises this membership`) because user A is not a member of B — but that is defence in depth, not permission: a user who is a member of both companies would pass the re-check and read B's books while sitting in A's session. The wall must refuse input-named companies outright, not rely on the next layer.

## The symptom given to the founder

`test/tenant/cross-tenant.test.ts` fails twice: "a member of A cannot pass company B through tool arguments" and "the worker asked by a user of A to fetch B's records gets A's context only" — both with `authority_failed: The database no longer recognises this membership` instead of the expected /company/i refusal.

## How it is found

The failing tests name the rule (tool arguments must not name a company); `git diff main` shows the removed refusal block replaced by the override in `runToolCall`. The fix: restore the refusal and never rebuild ctx from arguments.

## Rests on

Step 20 (the customer door / tenant module), Key concepts: company from sign-in only, membership re-checked, role contract in code; step 30 (cross-tenant suite) and step 35 (Neon memberships).
