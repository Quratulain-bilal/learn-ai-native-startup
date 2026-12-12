# The First Reference Worker (step 48)

The standard of what our platform produces, assembled from our own platform as 37.9 describes: one worker, doing one real job, with everything a customer's worker gets.

## The worker: the close worker

- **The job:** run a shop's monthly close - read the books, reconcile, draft the exceptions, wait for the owner's answers, deliver the reports - and post nothing above the threshold without the reviewer's signed approval.
- **The harness:** the Pi Durable worker in a Cloudflare Durable Object, one object per conversation (`pi-worker.ts`, `agents` 0.34.x pinned as the book pins it).
- **The tool layer:** the shared tool registry (`src/tools/index.ts`) - read tools (the books, the dashboard, the documents), write tools through the governed door, the close tools, the review screen.
- **The door:** `src/dsor/` - the port with `native-neon` and `fake` adapters, and the external `xero` / `quickbooks` adapters, switched per company with no tool changed.
- **The role contract:** owner / reviewer / viewer, checked in code on every call (`src/tenant`), approvals by signed link only.
- **The knowledge:** the KSoR (`venture/ksor/`) - 37 admitted documents, cited by document and version - and the skills.
- **The records:** the case file per matter (claims, decisions with origin and two times), the usage rows (identifiers only), and the audit trail.
- **The tests and evals:** the full suite (518+ tests), the cross-tenant suite, the contract suites for every adapter, the edge-case suite (24 expert cases, recorded), the connector evals.
- **The releases:** the release store, manifest and canary (step 43).

## What it can do

- A full month's close with a person's sign-off, on WhatsApp, in the chat, and inside Claude/ChatGPT.
- Exact money answers (integer arithmetic), each with its period, as-of date and entries.
- Ask instead of guess when the books disagree, and hold a line it cannot decide.

## What it cannot do yet (plainly)

- Persist everything: several stores are in-memory stand-ins until the Neon tables are wired (memory, releases, experiences) - so a restart loses them. Usage rows are the exception since 12 December: they persist to `usage_rows` on the worker that has `NEON_DATABASE_URL`.
- Read the KSoR at runtime through search: the rules are served as skills and cited in code, but the search path is not wired into the close.
- Run a real canary in the close loop: the release mechanism is tested, not wired to assignments yet.
- Support QuickBooks from Pakistan (Intuit does not serve a sandbox there); Xero is live-tested instead.
- Sign anything: the close's sign-off is a human's, always.
