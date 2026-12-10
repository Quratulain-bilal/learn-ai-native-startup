# Three questions (step 50)

The academy's three questions, answered for Ledger Desk, each with linked evidence. This opens the Demo Day.

## 1. What should an AI-native startup build? A Universal AI Application.

Our product is one shared core with two faces: a standalone AI Worker on WhatsApp, the web, signed approval links and schedules, and the same product inside Claude and ChatGPT through its MCP connector and apps. We own the business logic, the knowledge record, the infrastructure and the customer relationship.

Evidence: `venture/product/docs/architecture.md`, the connector (`src/mcp/server.ts`), the worker (`src/pi-worker.ts`), the tenant walls (`venture/product/docs/stores.md`).

## 2. How should it build it? With durable AI Workers, MCP Apps and the three governed systems of record.

- **Durable AI Workers:** Pi Durable in Durable Objects, one object per conversation; Cloudflare Workflows for the close; Queues and crons.
- **MCP Apps:** the review and dashboard screens inside the host apps, each with a complete text answer.
- **The three records:** KSoR knows (the expert's 37 admitted rules, cited by document and version), SSoR tracks (one append-only case file per matter, origin on every claim), DSoR acts (one port, swappable adapters - native, fake, Xero live-tested, QuickBooks where available - with idempotency, decision-before-answer, never a blind retry).

Evidence: `venture/docs/architecture.md`, `venture/ksor/build.lock.json`, `src/ssor/`, `src/dsor/`, the contract suites.

## 3. How does a new AI-native startup enter a market dominated by incumbents? The Piggyback Protocol Pivot.

Our entry: **piggyback on the people shops already trust** (bookkeepers and munshis) and on the systems they already use (Xero), standardize behind one contract (the DSoR port), and pivot to independence on evidence - or stay the expert-in-the-middle, which is a valid end state. The route was recorded in step 7 (`vertical-decision.md`: native first, because buyers run bank statements and cash, not QuickBooks), the channel chosen in step 40 (`channel.md`: bookkeeper referral), and the pivot triggers set in step 44 (`moat.md`, `decision-log.md`): a 50% one-incumbent revenue share, direct CAC at or below marketplace CAC, adapter cost, domain coverage, incumbent pressure. Decision today: **do not pivot yet**.

Evidence: `venture/docs/piggyback-protocol-pivot.md`, `channel.md`, `moat.md`.
