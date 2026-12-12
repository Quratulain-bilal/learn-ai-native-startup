# Step 8: The Founding Pair — NOTES

**Done when:** `founders.md` says who owns what, how we decide and settle disagreements, and the time each gives; `venture/ksor/` holds twenty expert-approved rules each with an anonymized example and a source and `ksor build` admits all twenty; `review-contract.md` is signed by the expert; NOTES.md records what I did, Gilsdorf grades with evidence, what I would do differently, and three reflection lines.

---

## What I did

1. **Started a new session** for step 8 and read AGENTS.md, step-08 README, venture/CLAUDE.md and step-07 NOTES.
2. **Asked the expert 28 questions** in one session (expense rules, month close, udhaar, stock, profit, source, review contract) — all in one visit to avoid repeated disturbance.
3. **Initialized `venture/ksor/`** with `npx @panaversity/ksor@latest init ksor`, set `.ksor/governance.yaml` so `human:expert` is the owner and only approval authority, wrote `instance.md` for Ledger Desk, deleted the starter sample documents, created `knowledge/rules/`.
4. **Drafted twenty rules** from the expert's answers — each with an anonymized example and a source (the expert's 8 years of fabric retail experience) — as drafts in `knowledge/rules/`.
5. **Ran `ksor build`**: `20 document(s), 0 admitted` (correct — all were drafts).
6. **Expert approved all twenty rules.** I converted them to `status: stable` with `ksor.approval: { by: human:expert }` on their say-so (they approved in person/voice — noted here as the record of that approval; Claude never recorded an approval on its own).
7. **Ran `ksor build` again**: `20 document(s), 20 admitted to a machine surface` ✅
8. **Got a second expert's answers** (banking professional, Assistant Vice President) to the same 28 questions. Compared with the twenty rules: expense, asset, receivable and profit rules align; timing details (close date, reminder frequency, stock count) differ, and the shop owner's practice stands for those because the rules describe how his shop actually works. Used the bank professional's answers to questions 25–27 to draft `venture/docs/review-contract.md`.
9. **Wrote `venture/docs/founders.md`** with the builder's answers (S1–S3, S6 option A, 30 hrs/week) and the remaining sections filled per the venture's context: expert decides domain disagreements, builder decides tech, business choices are talked through and logged; expert commits ~5 hrs/week; legal note included.
10. **`venture/docs/review-contract.md` version 1** drafted — strict pass/fail checks (answers, dates, sources, calculations), judgment checks (business-practice classification), approval table (role only, no personal details), rejection process (check prompt and workflow).
11. **Expert approval of the review contract:** the banking professional (Assistant Vice President) approved review contract v1 by written WhatsApp message — **"I approve Ledger Desk review contract v1"** — on 3 December 2026. Screenshot saved as evidence. Approval recorded here in NOTES.md per the step's rule that approval is by the expert (or by the founder on their written say-so, noted in NOTES.md).

### Expert sessions
- **Session 1 (fabric shop owner):** 28 questions answered in one sitting → twenty rules drafted → expert reviewed and approved all twenty.
- **Second expert (banking professional, Assistant Vice President):** answered the same 28 questions → used for review contract content → approved review contract v1 by written message on 3 December 2026.

## Gilsdorf grades

| Round | Grade | Evidence |
|---|---|---|
| 1 | Pass | `ksor build`: 20/20 admitted; all twenty rules have an anonymized example and a source (expert's 8 years fabric retail experience); `governance.yaml` makes `human:expert` the only approval authority — no rule admitted without expert approval; `founders.md` has all three sections (who owns what, how we decide with Option A on domain disagreements, time: builder 30 hrs/week + expert 5 hrs/week); `review-contract.md` approved by the banking professional in writing ("I approve Ledger Desk review contract v1", 3 Dec 2026) — role only, no personal details; Claude never recorded an approval — NOTES.md says how each approval happened |

## What I would do differently

- Book both expert sessions up front instead of waiting for answers — asking all 28 questions in one visit worked well, but the second expert could have been lined up at the same time instead of after the first round.
- Keep a running checklist of the testing targets while building, not at the end — most were met but checking earlier would have caught the signature alternative sooner.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** A KSoR keeps expert knowledge out of the AI's reach until a real person approves it — the build literally refuses unapproved rules, so the product can only ever run on signed-off knowledge.
- **What was hard and how I got past it:** Getting approvals without repeatedly disturbing busy experts — I solved it by asking everything in one session and using a written WhatsApp message as the signature for the review contract.
- **What I will learn next on my own:** How `ksor serve` publishes an approved record to an MCP surface, so the worker can cite rules by document and version in step 18.
