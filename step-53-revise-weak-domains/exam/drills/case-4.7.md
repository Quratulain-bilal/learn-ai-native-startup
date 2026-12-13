# Case drill — 4.7 Multi-Tenant Data on Neon and Better Auth

A founder sells a stock-inventory AI worker to pharmacy chains. Each chain signs in with Better Auth organizations; rows in Neon carry a `chain_id`. During a demo to Chain B, the buyer asks: "Can you show me how it handles two of my stores?" The founder opens the admin dashboard he built for himself (he runs both a test chain and his own pilot):

```
GET /admin/exceptions?from=2026-11-01
→ 37 rows: chain-a (his pilot), chain-b (the demo account), chain-c (a trial)
```

He says: "This is my super-admin view - I need it for support. The customer-facing queries all filter by chain_id from the session." The engineer adds: "We filter in the app layer on every handler. The database role does have row-level security enabled, but we never turned on FORCE, and the migrations run as the table owner anyway, so we didn't want to fight it."

The founder's runbook says: "If a customer reports seeing wrong data, check the app filter first, then look for a missing WHERE clause." A junior developer recently deployed a new report query "just for internal debugging" that takes chain_id as a query parameter with no session check; it was used twice and then forgotten - it still exists in the code.

The founder plans enterprise sales next quarter and wants to add a "read-only support access" feature where his team can open any chain's data with a button, "audited of course".

**What is wrong, and what should the founder do?**

## My diagnosis (13 Dec 2026, my own words)

Core: the tenant wall is a convention (every handler remembers chain_id), not a control - the database never refuses another chain's rows; RLS enabled but no FORCE plus owner-role connection means it does nothing; the super-admin GET returned three chains' rows during a live demo; the forgotten debug query takes chain_id from a parameter; the runbook teaches app-filter-first, the wrong order; 'audited of course' support access is the same mistake built on purpose; the company comes from parameters and unscoped views instead of only the signed-in session enforced by the database.

Fixes: contain today (disable debug endpoint, check access logs, tell Chain B about the demo screen, decide on Chain C with counsel, stop demoing from the admin view); FORCE RLS + non-owner runtime role + migrations on another role + set_config from session; delete or session-scope the debug query; governed admin path with role, reason, audit; cross-tenant suite in CI including a deliberately-removed-app-filter case to prove the database holds; rewrite runbook order (contain, database, app filter, notification decision); support access only with customer approval, time-boxed grant, per-row audit the customer can see; tell buyers the honest current state with a date instead of claiming it is solid.

## Comparison with the sealed answer (13 Dec 2026)

Near-identical: convention-not-control, FORCE/owner mechanism, runbook order, support-access conditions all matched; no large design-level gap. Two refinements noted: the one-sentence principle ('the database must be the wall that holds even when the code is wrong' - I had it only inside my CI bullet) and the prompt-injected tool call angle for an AI worker product (I stressed forgotten handlers only). My operational extras the sealed answer lacks: the live demo exposure to Chain B's buyer, containment and notification (including the Chain C lawyer call), the runbook's complaint-only gap, migrations-vs-runtime role separation spelled out, and the honest buyer statement with a date.
