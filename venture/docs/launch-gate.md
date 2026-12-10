# The Launch gate - step 41

Read against `venture/docs/` and `venture/evidence/`. Each part has evidence for and against, and a proposed verdict. **The decision is the founder's** - written at the end.

## Part 1: Repeatable growth with known unit economics

Passes when one channel brings customers at a known CAC, and LTV and payback are known and defensible.

**For:**
- `venture/docs/unit-economics.md`: CAC about $100 per pilot customer (walk-ins, founder time assumed at $10/hour), LTV $289-$578, payback 2.1 months - all resting on 2 pilots and stated assumptions.
- `venture/docs/channel.md`: one channel chosen from evidence (bookkeeper referral), three experiments planned.

**Against:**
- No channel has brought a customer yet: the experiments have not run (step 40 on HOLD), so there is no measured CAC for the chosen channel.
- Step 27's verdict is in and it says do not launch: revenue 0 against the frozen bar of 3 paid closes, referral 0, activation 50% vs 60%, and both pilots declining PKR 15,000 (`venture/docs/pmf-verdict.md`).
- The pilot is n=2 with one signed close.

**Proposed: does not pass yet.**

## Part 2: A product that holds production load

Passes when load, service levels, alerts, restores and a drill are all evidenced.

**For:**
- `venture/product/docs/load-report.md`: 10x pilot (100 companies, 4000 sustained calls), 0 errors, 0 isolation leaks, p95 609ms.
- `venture/product/docs/service-levels.md`, `restore-drill.md` (a real restore to a Neon branch, row counts matched), `incident-drill.md` (16 runbook gaps found and fixed), `runbook.md`.
- Status page live and linked from the security page.
- The cross-tenant suite passes in every step since 30.

**Against:**
- Defence 5 is not recorded yet (the step 34 video), so the gate's own walkthrough is missing.

**Proposed: evidence passes; the defence video is pending.**

## Part 3: Operations that run without the founder

Passes when the routine runs on schedule and by written rules, and I can name what I stopped doing.

**For:**
- The weekly brief runs by Cron Trigger (`0 7 * * 1`) and is tested (`test/brief/brief.test.ts`); the outreach draft runs Mondays (`0 8 * * 1`).
- `operations/cadence.md`, `spec-template.md`, `bug-triage.md`, `founder-audit.md`.
- Three founder-only items named: signing a close, approving a deploy or commit, prices/legal/real people.

**Against:**
- The brief can fill only one of its five numbers today (paying customers): usage rows do not persist in the cron isolate until the Neon table is wired, so four are honestly reported as missing.
- `founder-audit.md` is reconstructed from the repo trail, not from a real two-week time log.
- Production outreach needs sign-in (Better Auth) before it can run there.

**Proposed: partial - the rules and the schedule exist; the data feeds and one real week are missing.**

## The strongest case that I am not ready for Scale

- The one number the Launch stage exists to prove - that a channel brings customers repeatably at a known CAC - has zero measurements. Scaling now would spend money on growth before fit, the most expensive mistake the playbook names.
- Step 27's verdict, written against frozen targets, is "adjust and run more cycles": 0 payers, 0 referrals, and both owners predicting a return to the register at month end. The evidence says fix and re-measure, not grow.
- Usage persistence is still a stand-in: the brief, the cost per close and the autonomy rate cannot be computed from real rows in production.

## Decision (the founder writes this)

- [ ] Go on to Scale
- [x] Stay in Launch and fix what is missing

**Decision: stay in Launch** (confirmed 2026-12-10, after step 27's verdict landed - it agrees with the proposal: adjust, do not launch). The next three things, in order: run step 40's first experiment (bookkeeper referral) and fill the funnel, wire persisted usage rows so the brief and autonomy rate are computed, and recruit the 3-5 new shops plus the price test that `pmf-verdict.md` section 7 requires. Then defend the gate with the numbers.
