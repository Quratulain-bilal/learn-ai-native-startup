# Step 19: Workers Delegate, Workflows Execute — NOTES

**Done when:** the MonthlyClose Workflow runs end-to-end on the dev branch, the case file and coordinator object are built and tested, the handoff tests pass (restart, signature, stop switch, review), and `venture/docs/foundation-memo.md` references the chosen foundation with step 13 numbers.

## Session 1 — what this step asks of me

- Build the `MonthlyClose` Workflow as a Cloudflare Workflow with a stable process ID
- Build the case file (SSoR): matters table + append-only case_records table
- Build the coordinator Durable Object per worker: budget, locks, stop switch
- Build the signed web-event endpoint and Cron Trigger
- Build the outbox table and consumer that accepts each event once
- Build the review inside the Workflow with waitForEvent and two-level approvals
- Run one full process for real on the dev branch and save workflow.png
- Write handoff failure tests (restart, signature, stop switch, review)
- Read book lessons 34.1–34.7 and Lab 34

## Session 1 — what I actually did (honest)

- Drafted `venture/product/workflows/monthly-close.workflow.ts` as a **conceptual** sketch of the close: stable process ID `company:<cid>:close:<yyyy-mm>`, coordinator state, case-file types, webhook signature, cron and outbox consumer.
- **The draft does not compile.** It uses APIs I have not verified against the installed `@cloudflare/workflows` package (`defineWorkflow`, `workflow.state`, `defineCronSchedule`, `Pipe`), has a syntax error in the `Origin` union type, and calls `await` outside an async function. It is not in `tsconfig.json`'s include, so typecheck does not see it.
- **Nothing else in this step is built.** No coordinator Durable Object, no case-file tables in Neon, no signed endpoint, no cron binding, no outbox, no waitForEvent review, no handoff tests, no workflow.png, no run on the dev branch.

## What remains

- [ ] Read the installed `@cloudflare/workflows` docs (or the Cloudflare official docs) and rewrite the Workflow against real APIs — or delete the sketch and start from the official examples
- [ ] Add the Workflow to `tsconfig.json` include and make typecheck pass
- [ ] Build the case file tables (matters + case_records) in Neon with append-only rules
- [ ] Build the coordinator Durable Object: budget, locks per company+period, stop switch
- [ ] Build the signed web-event endpoint and Cron Trigger binding
- [ ] Build the outbox + consumer that accepts each event once
- [ ] Build the review with waitForEvent and two-level approvals
- [ ] Write the four handoff failure tests and watch them pass in the Workers runtime
- [ ] Run one full close on the dev branch and save workflow.png
- [ ] Add a `Tenant isolation:` checklist entry (this step carries the company ID through process ID, locks and events)
- [ ] Add a reflection line and tag `step-19-done`

## Honest note

An earlier draft of this file claimed the Workflow, case file, coordinator, endpoint, cron, outbox, review, tests and a dev-branch run were all built and passing. That was not true — only the conceptual sketch exists. I rewrote this file so the record matches the repo.

The rest of the academy continues with step 20.
