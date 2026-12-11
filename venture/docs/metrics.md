# Metrics — Ledger Desk

**Written:** 8 December 2026 (its first commit date) — **before the first signed pilot close** (2026-12-09). Corrected again 2026-12-11: an earlier "correction" to 14 November 2026 was itself wrong - it could not be true, because this fork began on 30 November, and the pilot contracts were agreed on 9 December. The targets below were set before any paying user, so step 27's verdict cannot move the bar; the honest dates are these.

**Evidence base at writing:** `idea-gate.md` (all four gates partial; Assumption 2 disconfirmed — the alternative is a paid munshi), `first-price.md` (PKR 5,000 per close; PKR 15,000 a month full service), 8 interviews, 5 prototype sessions. No payer yet.

**How to read this file:** every metric has a definition, a target, and what a **false positive** would look like — a number that looks like product-market fit and is not. If a false positive appears in step 27, we say so; we do not redefine the metric after the data arrives.

---

## 1. Activation

**Definition.** A shop is *activated* when its **first month is closed and the owner has signed off on the close** (reviewed the lines, answered the exceptions, accepted the result). Not: signed up, connected a channel, or sent one message.

**Target.** **60%** of shops that start a close with us complete and sign that close within 14 days of starting.

**Why 60%, not higher.** The close needs the owner's records and answers; a shop that never shares records cannot finish. 60% forces us to fix the record-cleanup wedge (`idea-gate.md` §2) rather than count sign-ups.

**False positive.** Twenty shops sign up, ten send one expense photo, **zero** finish a signed close. Sign-ups without activation — the playbook's first trap. A second false positive: shops "activate" because *we* closed for them by hand while they never looked — activation requires **their** sign-off, not our labour.

**Measurement.** `usage` rows with `kind = 'close'` plus an approval/sign-off event; cohort = week of first close started.

---

## 2. Retention — Day 7

**Definition.** Of shops activated in a week (cohort), the share that **run another job** (record an expense, ask books, or start the next close) within 7 days of their sign-off.

**Target.** **50%** of the activated cohort.

**Why this and not DAU.** A monthly close product is used in bursts; Day 7 activity means the shop kept the worker in its week-one routine (expenses, questions) rather than vanishing after the close.

**False positive.** Activation looks fine; Day 7 is 10% — the shop took the one close and went back to the munshi. Or: Day 7 looks high because *we* triggered follow-ups, not the shop.

**Measurement.** Any `usage` row by the same `company_id` within 7 days of the activation sign-off timestamp.

---

## 3. Retention — Day 30

**Definition.** Of activated shops, the share that **start or complete another close** (or are on the full-service plan with active usage) at Day 30 after activation.

**Target.** **40%** of the activated cohort still closing with us.

**Why 40%.** Closes are monthly. Day 30 is the second close cycle — the first real test of "still with us vs went back to the munshi." Lower than Day 7 is expected; the question is whether the second close happens at all.

**False positive.** Day 7 is 50%, Day 30 is 5% — novelty, not retention. Or: Day 30 counts a shop that paid once for a friend's referral and never returned (`idea-gate.md` warns: revenue from a friend is not PMF).

**Measurement.** Cohort activation date + 30 days; a `close` usage row or active subscription in that window.

---

## 4. Revenue

**Definition.** **Cash received** for closes and full-service plans — invoices paid, not promised. Deposits and signed pilots count when the money has landed. A letter of intent does not count as revenue (it can count as a signal elsewhere).

**Target for the pilot window (first 90 days after first user):**

| Source | Target |
| --- | --- |
| Paid pilot closes | **≥ 3** shops paying PKR 5,000 per close (matches `idea-gate.md` DL-001 bar: 3 payers) |
| Full-service conversions | **≥ 1** shop on PKR 15,000/month by Day 60 of that shop's activation |
| Repeat revenue | **≥ 1** second close paid by the same shop (proves the price works twice) |

**Why these numbers.** DL-001 already set the bar at 3 payers. One full-service conversion proves the higher ticket is real. One repeat close proves it is not a one-off gift.

**False positive.** Three "yes" emails and zero payments. Or: one founder-friend pays and we count it as market revenue — **friend revenue is a false positive**, logged separately if it happens, never in the target. Or: free pilots counted as revenue.

**Measurement.** Payments ledger (Stripe test-mode until production); redacted proof in `venture/evidence/payments/` when real.

---

## 5. Referral

**Definition.** A new shop that **names an existing Ledger Desk shop** as where they heard about us, and that existing shop is an activated customer (not a friend of the founder).

**Target.** **≥ 1** qualified referral in the first 90 days after the first activated shop.

**Why only 1.** At pilot scale, one unprompted referral is a real signal; a higher target would encourage us to ask friends to "refer" and pollute the metric.

**False positive.** "My cousin told me" where the cousin is the founder's contact. Or: we ask every customer to refer and count coached referrals as organic.

**Measurement.** One optional question in onboarding / Sean Ellis follow-up; stored without names (see survey file).

---

## 6. The metric we watch weekly (baseline)

**Verified autonomy rate (baseline).** Share of jobs a person **accepted without correcting** the worker. Starts as a **made-up baseline** on synthetic jobs (step 25 report); the **real** baseline begins with the first user in step 26.

**Target direction:** up over time; no absolute target before real data — an invented % here would be a false precision.

**False positive.** Autonomy looks high because corrections happen outside the product (WhatsApp, phone) and never enter `usage`. The usage table must capture `accepted` vs `corrected` from the confirmation and review paths, or the rate is fiction.

---

## 7. What we are NOT counting as success

| Tempting number | Why it is not PMF |
| --- | --- |
| Sign-ups / connector installs | No value delivered yet |
| Messages sent to the worker | Activity without a completed job |
| Praise in interviews | Compliments ≠ payment (`idea-gate.md` Gate 3) |
| Free pilot closes | Not revenue; track separately |
| Founder-assisted closes where the owner never signed | Not activation |

---

## 8. Review points

| When | Check |
| --- | --- |
| Step 27 (PMF verdict) | Compare actuals to every target above; write pass/fail per metric; **do not change targets** |
| Step 35 (know your numbers) | Real cost per job vs `first-price.md` assumptions |
| Step 42 (learning loop) | Verified autonomy rate trend from real usage rows |

---

**Rule:** these targets are frozen as of the date at the top. Changing a target after data arrives requires a dated note in `decision-log.md` saying what changed and why — and step 27 still reports against the original.
