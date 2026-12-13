# Step 48: Build Go-to-Market - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `venture/docs/gtm/` holds segments, messages for each audience, a brand voice (as a skill) and a sales playbook; the content and outbound pipeline runs on a schedule with every message to a real person approved by me; a weekly pipeline report shows the pipeline by segment and stage with CAC by channel against step 41; no prospect's or customer's details are in Git; tagged `step-47-done` and pushed.

## What I did

1. **Segments** - `venture/docs/gtm/segments.md`: independent retailers, bookkeepers/practices, accounting firms (prepared only), each with size, buyer, proof and contribution from the repo's aggregated data and `unit-economics.md`. The rule stays: a segment is added only with its proof, message and numbers.
2. **Messages** - `venture/docs/gtm/messages.md`: buyer, user, partner and investor messages per segment, the problem quoted from anonymized interviews, the proof and the next step. Every unmeasured claim (revenue, CAC reduction, time saved) is flagged and not claimed; "AI" is not the selling word.
3. **Brand voice** - `venture/docs/gtm/brand-voice.md` (8 rules, right/wrong examples) and the skill `venture/skills/brand-voice/SKILL.md` so Claude and a new person follow it.
4. **The sales playbook** - `venture/docs/gtm/sales-playbook.md`: six stages from first contact to a signed order form, each with exit criteria, materials and the objections we actually hear with our answers (from the pilots and step 41).
5. **The pipeline report on a schedule** - `venture/product/scripts/pipeline-report.mjs` reads the outreach tracker and prints the pipeline by segment and stage plus CAC by channel against step 41; `.github/workflows/pipeline-report.yml` runs it every Monday 08:30 UTC and uploads the output. The run of 2026-12-10: bookkeeper 2 replied + 2 pilot-agreed, shop-owner 2 first-contact; walk-in CAC $100 per pilot (assumed rate), bookkeeper CAC **pending** (no revenue, not guessed). Written up in `venture/docs/gtm/pipeline-report.md`.
6. **Outbound per segment** - the outreach book now drafts in each segment's words (shop-owner, bookkeeper, accounting firm) from the tracker's segment column, still drafts-only: the founder approves every batch before anything is sent. Test added to `test/outreach/outreach.test.ts`.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Segments, messages, brand voice skill, sales playbook | `venture/docs/gtm/` + `venture/skills/brand-voice/` | ✅ |
| The pipeline report runs on schedule | `pipeline-report.mjs` + the Monday workflow; this week's output written up | ✅ |
| CAC by channel against step 41 | walk-in baseline $100 (assumed rate); bookkeeper pending until revenue | 🟡 pending is stated, not guessed |
| Outbound extended to each segment | segment-specific drafting in `src/outreach/index.ts`, tested in `test/outreach/outreach.test.ts` | ✅ |
| Every message to a real person approved by me | the outreach cron drafts only and never sends (by design) | ✅ |
| No prospect or customer details in Git | the tracker uses contact codes only; the docs quote anonymized lines | ✅ |

## What I would do differently

- Draft the segments from the tracker first and the messages second: writing the message for an accounting firm before any firm has replied produced mostly flags.


## Practice questions

- Score: 7/11 - answered on my own, without AI (13 Dec 2026).
- Misses: Q2, Q5, Q8, Q9 - Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market); re-read "Key concepts".

## Reflection

- **What I learned:** a go-to-market document is mostly a discipline of not claiming: the useful work was separating what we can prove (2 pilots, the expert's cases, the wall) from what we hope (time saved, CAC).
- **What was hard and how I got past it:** keeping the investor message honest while still being a pitch - the answer was to lead with the moat's evidence for and against instead of a number.
- **What I will learn next on my own:** whether the bookkeeper channel beats the walk-in baseline, which needs the first real revenue to say.
