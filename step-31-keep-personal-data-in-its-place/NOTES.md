# Step 31: Keep Personal Data in Its Place - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

> **Status: NOT DONE YET (2026-12-11).** This step appeared in the upstream sync of 2026-12-11 (the academy inserted it as step 31 and shifted the later numbers by one). It was not part of the sequence this fork was built on, so no work exists for it yet - an empty NOTES would hide that, and a claimed one would be false.

## What it asks (from the step README)

- Run the OpenAI Privacy Filter (open-weight, on our own infrastructure) over the field's own text and measure it before trusting it.
- Decide per flow what happens with what it finds: model provider, logs and traces, AI Gateway logs, eval sets, and later the worker's memory.
- Prove with tests that planted personal data never arrives where it should not.

## Plan

1. Do the step honestly after the current resubmission items (the week away and the capstone), since it needs about 13 hours of real work.
2. What already exists in the fork that it can build on: the privacy and evidence rules (`docs/privacy-and-evidence.md`), the tenant isolation suite, and the log-line rule that carries identifiers only, never record contents.
3. Until then this step is untagged, and this note says so.

## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

