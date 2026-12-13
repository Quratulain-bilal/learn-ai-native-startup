# Sealed answer — case drill 4.7

**The serious flaw:** the tenant wall exists only as an app-layer convention (filter by chain_id in handlers) while the database itself does not refuse another chain's rows - RLS is enabled but not FORCE, queries run as the owner who bypasses it, and a super-admin view plus a forgotten chain_id parameter prove the wall is one missing WHERE clause away from a cross-tenant leak. The company must come from the signed-in session, and the database must be the wall that holds even when the code is wrong - that is the whole point of forced row-level security with a non-bypass role.

**Why it matters:** every one of these is a live hole: the admin GET returns three chains' rows; the junior's debug query takes chain_id from a parameter and still exists; "check the app filter first" in the runbook teaches the wrong order of defence. A single prompt-injected tool call or one forgotten handler becomes a cross-tenant disclosure, and the enterprise buyer's first question is exactly this one.

**What he should do:** (1) turn on FORCE row-level security and connect as a non-owner role with `set_config` of the company per transaction from the session - never as the table owner; (2) delete the debug query or make it take its chain from the session like every other path; (3) the super-admin view becomes an explicit, role-checked, audited path with a break-glass reason, not a parameter-free GET; (4) rewrite the runbook order: the database refusing is the first line, the app filter is a convenience; (5) the "support access" button ships only with per-row audit, time-boxed grants and the customer's own approval - or not at all before the enterprise push.

**The harmless detail that looks suspicious:** "we enabled RLS" sounds like the wall is on - enabled without FORCE and behind an owner role is a wall that the database itself can walk around; the reassuring phrase is the trap.

**Where it rests:** step 5 (isolation proof - owner vs non-owner roles), step 20 (the customer door - company from the sign-in), step 30 (tenant walls - forced RLS, cross-tenant suite in CI), Key concepts of those steps.
