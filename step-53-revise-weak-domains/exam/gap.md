# Gap built for real — 5.3 Real People, Privacy and Honest Evidence

13 Dec 2026. One objective my blueprint marked "step 31 not done" (evidence from other steps only), and the piece of step 31's evidence I built in `venture/`.

## The objective
**5.3 Real People, Privacy and Honest Evidence** (Domain 5, 8 questions; steps 11, 12, 26, 31, 50). Blueprint row: evidence `venture/docs/privacy-notice.md`, rating shaky, with the note that step 31 is not done in this fork.

## What was missing
Step 31's privacy layer: `src/privacy/` (the only module that finds personal data, masks it and restores it), its tests (canary, fail-closed, cross-tenant), and the placeholder mapping treated as personal data with the company as tenant key. None of it existed in `venture/product/`.

## What I built
On branch `gap/5.3-privacy`, the fixed-format slice of the layer, not the whole layer:

- `venture/product/src/privacy/index.ts`:
  - `detect` with rules for fixed formats (email, phone, national ID, bank account, secrets), spans merged in order
  - `mask` (label tags) and `maskAndRestore` (numbered placeholders, mapping in a company-scoped store)
  - `MemoryPlaceholderStore` as the test/local store behind the same shape as the future Neon table under row-level security
  - `restore` that reads only this company's mapping
  - `applyFlow` applying a flow's action (pass / mask / mask_and_restore / refuse) and **failing closed**: when detection cannot run it refuses and never returns the raw text
- `venture/product/test/privacy/privacy.test.ts` — 9 tests: every fixed format labelled and masked; canary values (made-up email, phone, ID, account, key) never survive masking; the mapping does not cross companies; a repeated value reuses one placeholder; a broken input refuses instead of passing; pass and refuse are explicit.

The model-based filter (OpenAI Privacy Filter in a Cloudflare Container) is **not** built here: the weights cannot run in a Worker, the Container needs the Workers Paid plan, and this gap is one piece of evidence, not the whole step. What remains for step 31: the flows table and each flow's action (`docs/personal-data-flows.md`), the containerised filter, the 100-text evaluation and operating point, and wiring the module into every flow.

## The file that now proves it
`venture/product/test/privacy/privacy.test.ts` (9 passing) and `venture/product/src/privacy/index.ts`.

## Blueprint
Step 52's blueprint row for 5.3 updated: evidence now includes the privacy module and its tests; the step-31 note stays true for the rest of the step.
