# The Launch gate - step 42

Read against `venture/docs/` and `venture/evidence/`. Each part has evidence for and against, and a proposed verdict. **The decision is the founder's** - written at the end.

> Second AI review (2026-12-10, scores 6/7/5) weighed and folded in: unit economics relabelled as assumptions, Part 2 downgraded to pending, Part 3 downgraded, the case against Scale re-ordered with demand evidence as the headline, a steelman for Scale added, and exit criteria + a re-gate date added to the plan. Full review: `step-42-the-founder-operating-system/second-ai-review.md`.
>
> **Update 2026-12-12:** the real-path load run closed (see Part 2), the defence videos are recorded, and the channel experiments are partly run. No verdict line below changed.

## Part 1: Repeatable growth with known unit economics

Passes when one channel brings customers at a known CAC, and LTV and payback are known and defensible.

**Assumptions (not evidence - the review's correction):**
- `venture/docs/unit-economics.md`: CAC about $100 per pilot customer, LTV $289-$578, payback 2.1 months. These model the cost of acquiring **free pilots**, not paying customers; revenue is 0, so LTV and payback rest on a price nobody has paid.
- `venture/docs/channel.md`: bookkeeper referral chosen from interview evidence - stated preference; referral has produced 0 actual customers.

**For (real evidence):**
- The frozen targets (`metrics.md`, 8 Dec, before any user) exist and were not moved - the discipline itself holds.
- The "Against" column below is honest and complete.

**Against:**
- No channel has brought a customer: the experiments are only partly run (step 41: experiment 03 ran once on 11 December; experiments 01 and 02 incomplete), so there is no measured CAC for the chosen channel.
- Step 27's verdict says **do not launch**: revenue 0 against the frozen bar of 3 paid closes, referral 0, **0 of 2 pilots paid at PKR 15,000**, and **1 of 2 activated** (a 60% bar at n=2 can only be 0, 50 or 100 - reported as the count, not the percentage).
- Two for two rejecting the price is a willingness-to-pay failure with no explanation yet: nobody has said why they declined or what they would pay.

**Proposed: does not pass yet.** The single piece of evidence that would change this part: **a paid conversion at the price the LTV model assumes**, from any shop - ideally one not recruited personally. Cheaper substitute while that waits: structured loss interviews with both pilots on why they declined and what they would pay.

## Part 2: A product that holds production load

Passes when load, service levels, alerts, restores and a drill are all evidenced.

**For:**
- `venture/product/docs/load-report.md`: 10x pilot (100 companies, 4000 sustained calls), 0 errors, 0 isolation leaks, p95 519ms at 34.2 requests/s - the 2026-12-13 run (22:05 UTC, raw file `results-2026-12-13T2205.json`), reading and writing through the real Neon database for every load company.
- `venture/product/docs/service-levels.md`, `restore-drill.md` (a real restore to a Neon branch, row counts matched), `incident-drill.md` (16 runbook gaps found and fixed), `runbook.md`.
- Status page live and linked from the security page.
- The cross-tenant suite passes in every step since 30.

**Against:**
- Defence 5 (the step 35 video) was recorded on 11 December, after this gate was written; the re-recorded version shows the real-path run on screen.
- **The first load run (2026-12-09) ran on the in-memory fake adapter** and did not exercise the real persistence write path. **Closed 2026-12-12:** the re-run reads and writes through the real Neon database for all 100 load companies (`load-report.md`), with its own honest limits named there (the connection role bypasses RLS, so isolation in that run is the door's, not the database's).
- The restore drill matched **row counts**, not checksums or application-level integrity, and no recovery time was measured.
- The incident drill's 16 fixes are asserted as done; no second drill has proven them.

**Proposed: pending** (the strongest artefacts in the gate, with one named gap left: a second incident drill; the defence videos are recorded and the real-path load run closed on 12 December).

## Part 3: Operations that run without the founder

Passes when the routine runs on schedule and by written rules, and I can name what I stopped doing.

**For:**
- The weekly brief runs by Cron Trigger (`0 7 * * 1`) and is tested (`test/brief/brief.test.ts`); the outreach draft runs Mondays (`0 8 * * 1`).
- `operations/cadence.md`, `spec-template.md`, `bug-triage.md`, `founder-audit.md`.
- Three founder-only items named: signing a close, approving a deploy or commit, prices/legal/real people.

**Against:**
- The brief fills two of its five numbers from real sources since the usage rows were wired to Neon on 12 December - shops closed on time (counted from persisted `usage_rows` rows, definition fixed before any close ran through the path) and paying customers (from the plans) - and names a reason for each of the other three instead of guessing (open exceptions need a per-company session the cron does not have; cost per close would read 0.00 because model costs are not metered; the channel counts batches, not won customers). The first Monday run after the wiring is 14 December; on production, where `NEON_DATABASE_URL` is not set until the cutover, the brief names that as the reason. A tested schedule over missing data is a demo, not an operation - three honest misses out of five is still missing data, just never invented.
- `founder-audit.md` is reconstructed from the repo trail, not from a real two-week time log; it documents the founder's work, not the absence of it.
- Production outreach needs sign-in (Better Auth) before it can run there.
- The founder-only list is most of what matters; nothing independent has confirmed any of this (self-attestation: the founder and the AI wrote and graded it).

**Proposed: does not pass yet** (the review's correction - "partial" was generous). The rules and the schedule exist; the data feeds, one real week and sign-in do not.

## The strongest case that I am not ready for Scale

Headlined as the review demanded - the demand evidence first:

1. **Nobody has paid.** 0 of 2 pilots at PKR 15,000, 0 of 3 paid closes, 0 full-service, 0 referrals, 1 signed close in two days. Scaling spends money to acquire more of a thing nobody has bought - the most expensive mistake the playbook names.
2. **The chosen channel has never produced a customer**, so there is no CAC to scale against - an absence of data, but the plan would be built on it anyway.
3. **The load evidence for the real write path was missing** (the first run used the fake adapter; closed on 12 December with the Neon re-run), and the operations part of the gate does not yet run without the founder on real data.

## The strongest case FOR Scale (steelmanned, then answered)

Part 2 is close to ready: load held at 10x, a real restore worked, the incident drill found and fixed 16 gaps, the cross-tenant suite has passed since step 30, and the status page is live. The product side of the company is ahead of the go-to-market side; waiting adds no product knowledge, only time. **Answered:** the gate exists to test growth, not engineering - and growth has 0 measurements. Waiting does not cost a product lead; launching without a CAC costs money and a re-set of the brand with the first shops. The engineering head start is real and is exactly what makes the next four weeks of channel work affordable.

## Decision (the founder writes this)

- [ ] Go on to Scale
- [x] Stay in Launch and fix what is missing

**Decision: stay in Launch** - which is the PMF verdict's **do not launch** in gate form (the wording is aligned on purpose; "adjust" is the verdict's plan, "do not launch" is its verdict). The alternatives were weighed, not skipped: **wrong ICP** (possible - the price test and new shops test it), **wrong product scope** (possible - the udhaar-vs-close question is in the verdict's plan), **nobody pays for this** (live hypothesis - the loss interviews are the cheapest test). The price test assumes it is a pricing problem; the loss interviews exist so that assumption cannot hide.

**The next three, each with its exit criterion set before the data arrives:**
1. **Run step 41's first experiment** - exit when `funnel.md` has real stage numbers and a calculated CAC for the channel (or a written refutation of the hypothesis). Due by **2027-01-08**.
2. **Wire persisted usage rows** - exit when the Monday brief fills 5 of 5 numbers from real rows. Due by **2027-01-08**.
3. **Recruit 3-5 new shops and run the price test** - exit when at least one shop has paid anything without being asked twice, **or** both loss interviews are done and recorded with what each would pay. Due by **2027-01-08**.

**Re-gate: 2027-01-08** (Day 30 from activation), with pass numbers frozen in this file **before** that date: the frozen `metrics.md` bar (≥3 paid closes, ≥1 full-service, ≥1 repeat, ≥1 qualified referral) plus Part 2's three named gaps closed. **Kill/pivot condition, unchanged from `pmf-verdict.md`:** 31 December with the books back in the register and still 0 payments -> return to the Idea stage; new shops declining the close but taking the udhaar-only offer -> pivot to the udhaar wedge.

**Honest limit:** every line of evidence here was produced and graded by the founder and their AI teammate; nothing independent has confirmed it. The second AI review of this gate is that closest available check, and its review is filed with this step.
