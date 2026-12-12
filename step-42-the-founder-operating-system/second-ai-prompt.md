# Second AI review prompt (step 41 Launch gate) — paste everything below the line into ChatGPT / Codex

You are an independent reviewer for a startup's Launch gate decision (the exit test before spending on Scale). You did not write it and you owe it no politeness. Grade and critique only; do not rewrite the document.

Review on three things, each out of 10 with evidence:
1. Does each of the three gate parts rest on real linked evidence, or on claims?
2. Is "stay in Launch" the decision the evidence forces, or the comfortable one?
3. Is the strongest case against Scale actually the strongest, or a straw man?

Then answer: which single piece of missing evidence would most change this gate? Is anything counted as passing that a sceptical operator would reject? Be blunt.

---

Context: Ledger Desk — bookkeeping and monthly close for small shops (PKR). Two pilot shops under contract since 9 December 2026 (about two days of use when the gate was written), targets frozen 8 December 2026 before any user, activation (signed close) 9 December, gate written 10 December 2026. The company builds with one founder and an AI teammate; the gate decides: go on to Scale, or stay in Launch.

Part 1 — Repeatable growth with known unit economics. PROPOSED: does not pass.
For: unit-economics.md (CAC ~$100/pilot, LTV $289-578, payback 2.1 months — resting on 2 pilots and stated assumptions); channel.md picks bookkeeper referral from interview evidence with 3 experiment plans.
Against: no channel has brought a customer; the experiments have not run (step 40 on HOLD); the PMF verdict (step 27) says do not launch — revenue 0 vs a frozen bar of 3 paid closes, referral 0, activation 50% vs 60%, both pilots declined PKR 15,000; n=2 with one signed close.

Part 2 — A product that holds production load. PROPOSED: evidence passes, defence video pending.
For: load report 10x pilot (100 companies, 4000 sustained calls, 0 errors, 0 isolation leaks, p95 609ms); service levels; a real restore drill to a Neon branch with row counts matched; incident drill finding 16 runbook gaps, all fixed; runbook; live status page; cross-tenant suite passing in every step since 30.
Against: Defence 5 (step 34 video) not recorded yet.

Part 3 — Operations that run without the founder. PROPOSED: partial.
For: a weekly metrics brief on a Cron Trigger (tested), an outreach drafting job also on a cron (approves-only, nothing auto-sent); written cadence, spec template, bug-triage tree, founder audit; three founder-only items named (signing a close, approving deploys, prices/legal/people).
Against: the brief fills only 1 of its 5 numbers today (usage rows do not persist until the Neon table is wired); the founder audit is reconstructed from the repo trail, not a real two-week log; production outreach needs sign-in it does not have yet.

Strongest case against Scale (as written): zero measurements of channel CAC; the PMF verdict says adjust not launch; usage persistence is a stand-in so brief/cost/autonomy cannot be computed from real rows.

Decision (founder): STAY IN LAUNCH. Next three: run the first channel experiment and fill the funnel; wire persisted usage rows; recruit 3-5 new shops plus a price test per the PMF verdict.
