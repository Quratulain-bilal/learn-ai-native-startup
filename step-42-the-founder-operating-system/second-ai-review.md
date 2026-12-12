# Second AI review — step 41 Launch gate (received 2026-12-10)

Independent review of `venture/docs/launch-gate.md`, given without Claude's grades. Scores: evidence-vs-claims **6/10**, stay-in-Launch **7/10**, case-against **5/10**. Claude's weighing follows; the full review text is at the bottom.

## Claude's weighing (2026-12-10)

**Accepted and folded into `launch-gate.md`:**
- Part 1's "For" column relabelled **assumptions, not evidence** (CAC of free pilots, LTV on 0 revenue, referral as stated preference).
- Activation reported as **1 of 2**, not "50% vs 60%" - at n=2 a 60% bar can only be 0/50/100.
- Part 2 downgraded from "evidence passes" to **pending**: Defence 5 unrecorded; plus the review's three gaps - the load report itself confirms the run used the **in-memory fake adapter** (real write path untested), the restore matched row counts not integrity, the 16 drill fixes are unproven by a second drill.
- Part 3 downgraded from "partial" to **does not pass yet** (brief fills 1 of 5 numbers, audit reconstructed, outreach cannot sign in, self-attestation noted).
- Case against Scale **re-ordered**: demand evidence first (0 of 2 paid, 0 of 3 closes, 1 signed close in two days); unmeasured CAC demoted to an absence; usage persistence demoted to an engineering gap.
- **Steelman for Scale added** and answered (Part 2 is ahead of GTM; the gate tests growth, not engineering).
- Wording aligned: gate says the verdict's **do not launch**, with "adjust" named as the plan.
- **Exit criteria set before the data** for all three next steps, a **re-gate date (2026-01-08)**, pass numbers to be frozen before that date, and the kill/pivot condition carried over from the PMF verdict.
- The alternatives the review demanded are weighed explicitly: wrong ICP, wrong scope, nobody-pays - with loss interviews as the cheapest test of the last one.
- **"What would change this gate"** added: a paid conversion at the assumed price; substitute = structured loss interviews with both pilots.
- Self-attestation stated as an honest limit.

**Rejected or noted:**
- Nothing rejected outright. One note: "Part 2 about 8/10" was the reviewer's own score even while listing its gaps - the downgrade to pending follows the reviewer's own argument that an unrecorded defence cannot count as passing.

**Net:** decision unchanged (**stay in Launch**), but the gate now argues it the way the review demanded - demand evidence first, assumptions labelled, gaps named, next steps with exit criteria. Re-grade after folding: evidence-vs-claims **8/10** (every part now separates artefact from assumption and states its gaps), decision **8/10** (forced, with alternatives weighed and a dated re-gate), case-against **8/10** (headline is the demand failure, steelman present). One improvement round.

---

## The review, as received

# Independent review: Ledger Desk Launch gate (10 Dec 2026)

I'm grading what you've described to me. I haven't opened the linked files, so "real linked evidence" is judged by what the document says each link contains.

## 1. Evidence vs claims: 6/10

The score averages three very different parts.

- **Part 1 (about 3/10):** The "For" column is mostly a model, not evidence.
  - CAC of about $100 per pilot is the cost of acquiring free pilots, not paying customers, and no channel has brought anyone. It's an assumption labelled as a number.
  - LTV of $289-578 and 2.1-month payback are built on revenue of 0, with both pilots having declined PKR 15,000. Whatever price they assume, no one has paid it.
  - channel.md picks referral from interviews, but referral produced 0. That is stated preference, not behaviour.
  - Credit where due: the frozen targets (8 Dec, before any user) are the best thing in the document. The "Against" column is honest.
- **Part 2 (about 8/10):** This is the only part resting on artefacts: a load report with numbers, a restore drill, an incident drill, and a cross-tenant suite run every step. Weaknesses are below.
- **Part 3 (about 5/10):** The evidence is mostly self-described. The brief fills 1 of 5 numbers, the audit is reconstructed, and outreach can't run in production.

## 2. Is "stay in Launch" forced or comfortable? 7/10

It is forced, and it's not close. Revenue was 0 against a bar of 3 paid closes, referral 0, activation below the bar, and both pilots rejected the price. Part 1 alone decides it.

Two problems remain:

- **The decision may be too soft.** Your own PMF verdict says "do not launch", and the strongest-case line softens it to "adjust, not launch". Two for two rejecting the price is a willingness-to-pay failure. "Stay in Launch + price test" assumes it's a pricing problem. Wrong ICP, wrong product scope, or "nobody pays for this" are not weighed.
- **The next three have no exit criteria.** There's no re-gate date, no frozen numbers for the next gate, and no kill or pivot condition. Having frozen targets before the first user was a strength, so dropping the practice for round two is a regression. "Run the experiment, wire the table, recruit 3-5 shops" is a to-do list, not a gate.
- **The 50% vs 60% activation comparison is meaningless at n=2.** The only possible outcomes are 0, 50 and 100%, so a 60% bar means both must activate. Report it as 1 of 2.

## 3. Is the case against Scale the strongest? 5/10

Mostly not. It leads with the weakest points.

- **Unmeasured CAC** is an absence of data, not evidence of failure. It argues "we can't tell", not "this doesn't work".
- **Usage persistence** is an engineering gap that gets fixed in days. It isn't a reason Scale is wrong.
- **The real killer is buried in Part 1:** 0 of 2 paid at PKR 15,000, 0 of 3 paid closes, 1 signed close in two days. That is demand evidence, and it should be the headline.
- **There is also no steelman of the case for Scale.** Part 2 passes and the founder wants to move, but the document never states the best argument for going and answers it. A gate should show it beat the opposing case.
- **The wording is inconsistent.** "Adjust not launch" in the summary vs "do not launch" in the verdict.

## Missing evidence that would most change the gate

**A paid conversion at the price the LTV model assumes**, from any shop, ideally one not recruited personally by the founder. It is the only thing that turns Part 1 from a model into evidence. It wouldn't flip the gate to Scale alone, but it would move it from "obvious stay" to "genuinely debatable".

If that's unattainable soon, the cheapest substitute is structured loss interviews with the two pilots on why they declined and what they'd pay. Right now the price rejection is a fact with no explanation.

## What a sceptical operator would reject

- **Part 1's "For" column.** Unit economics with zero revenue and a rejected price shouldn't be listed as support. Move it to "assumptions".
- **"Evidence passes" for Part 2 while the defence is unrecorded.** If the defence is a gate requirement, Part 2 is "pending", not "passes". The video also hasn't been challenged by anyone.
- **The load test vs the stand-in persistence.** Part 3 says usage rows don't persist until the Neon table is wired. If the 4000-call test ran against the stand-in, it didn't exercise the write path that will dominate real load. The document needs to say which path was tested. If it was the stand-in, "holds production load" is overstated.
- **The restore drill.** A restore to a branch with matching row counts shows rows exist, not that data is intact. No checksums, application-level verification or timed recovery are mentioned.
- **The incident drill.** It found 16 runbook gaps, and "all fixed" is asserted. No second drill proves the fixes work.
- **"Without the founder" in Part 3.**
  - Signing a close, approving deploys, and prices/legal/people are the founder-only items, which is most of what matters.
  - A founder audit reconstructed from the repo trail documents the founder's work, not the absence of it.
  - A "tested" brief that fills 1 of 5 numbers and an outreach job that can't sign in are not working operations. "Partial" is generous; it's closer to fail.
- **Self-attestation.** The founder and the AI teammate wrote the evidence, ran the drills, and graded the gate. Nothing independent confirms any of it.

**Bottom line:** the decision is right, the Part 1 reasoning is honest, and the frozen-targets discipline is real. The paperwork overstates Parts 2 and 3. The case against Scale leads with the weakest arguments while the strongest, no one paying, sits in the footnotes. The next three steps need exit criteria set before the data arrives.
