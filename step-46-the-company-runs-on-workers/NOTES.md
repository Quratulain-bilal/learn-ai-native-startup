# Step 46: The Company Runs on Workers - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `bottleneck-map.md` lists everything that still runs through me and what a week's absence would stall; at least two of my own operations run as AI Workers on my platform (internal tenant) with role contracts and escalation paths that reach a named role within a stated time, tested from recorded answers; a real week away (five working days, me unreachable) is logged in `week-away.md` with what stalled and the fixes; my internal workers run as my own company's tenant and cannot read customers' data beyond their contract, with a test; tagged `step-45-done` and pushed.

## What I did

1. **The bottleneck map** - `venture/docs/operations/bottleneck-map.md`, from `founder-audit.md`, `cadence.md`, `bug-triage.md` and the decision log: every workflow, decision and approval that still routes through me, how often, what a week's stall costs, ranked. The two handed over first: **support triage** and **renewal tracking**.

2. **The two internal workers** - `venture/product/docs/internal-workers.md` is the role contract I wrote: each worker's job, tools, data classes, what it may do alone, what it must escalate, to which role and how fast (owner within 4 working hours, 1 hour for a possible security report; a shop saying it will leave escalated the same day). Registered as worker definitions of our own company's tenant (`INTERNAL_TENANT`, `ledgerdesk-internal`) in `src/platform/definitions.ts`.

3. **Escalation in code** - `src/platform/escalation.ts`: an escalation carries the role it is for (never a person's name) and a deadline from the contract's SLA; it stays open until that role claims it; a wrong role cannot claim it; past the deadline it is overdue and listed, never dropped.

4. **Tests** - `test/platform/internal-workers.test.ts` (6 tests): both workers are internal; support-triage may search documents (public) but not touch a shop's books or a customer-financial data class; renewal-tracking may read aggregates and escalate but not post to the books or start the close; assignments run under the internal tenant only (a customer company gets none, and memory is per company and worker); an escalation reaches the owner role within its SLA and can only be claimed by that role; an unclaimed one is overdue.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| `bottleneck-map.md` with what runs through me and what a week stalls | `venture/docs/operations/bottleneck-map.md` | ✅ |
| At least two of my own operations as AI Workers, with role contracts and escalation, tested | `support-triage` and `renewal-tracking`: `internal-workers.md`, `definitions.ts`, `escalation.ts`, 6 tests | ✅ |
| Escalation reaches a named role within a stated time | SLA per contract; deadline in code; claim only by that role; overdue listed (tests) | ✅ |
| Internal workers run as my own company's tenant, no customer data beyond the contract | `INTERNAL_TENANT`; contract data-class tests; per-company memory test | ✅ |
| A real week away, logged | **not taken yet** - it needs five real working days with me unreachable | ⏳ |
| Tagged and pushed | waits on the week away - the tag is `step-46-done-v2` after it (the old-number `step-46-done` is enterprise-ready, never moved) | ⏳ |

## What I would do differently

- Take the week away before building the second worker: the log of what stalled is the evidence for what to build, and right now both workers are built from the map's guess.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** running my own company on my own platform is the same tenant problem as a customer's - the internal tenant gets no special access, and that is what makes it evidence.
- **What was hard and how I got past it:** keeping escalation honest - a queue that a worker could close itself would prove nothing, so the claim needs the right role and a deadline, and an unclaimed one stays visible.
- **What I will learn next on my own:** what actually stalls in a week without me, which only the real week away can say.
