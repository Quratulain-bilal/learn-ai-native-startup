# Idea Gate — Ledger Desk

**Date:** 5 December 2026 (second review applied same day)
**Evidence base:** 8 interviews (`../evidence/interviews/INT-01.md` … `INT-08.md`), two syntheses, five prototype sessions (`../evidence/prototype-sessions.md`), the cost model and first price (`first-price.md`), the vertical decision (`vertical-decision.md`) and the problem statement (`problem.md`).

This document judges the evidence, not how likeable the idea is. A partial gate is written as partial. The second review changed the marks and the decision; the changes are listed in §7.

## 1. The four gates

### Gate 1 — The problem is real and specific: PARTLY PASSED (weaker than it first looked)

**Evidence for**
- Owners report month-end time: 4–6 hours (`INT-01`), 5–7 hours (`INT-02`), 6–8 hours (`INT-04`), 1–2 working days (`INT-06`), 3–4 hours (`INT-05`), 3–5 hours (`INT-03`).
- Bookkeepers confirm the cost of poor records: 3–5 working days (`INT-07`) and 5–10 working days (`INT-08`).
- For four of the six owners the reported time is above the pre-set threshold (2 avoidable hours or PKR 2,000 a month).

**Evidence against**
- The threshold is **avoidable** hours, but the interviews mostly report **total** month-end time. `synthesis-1.md` proposed asking the avoidable-hours question next; nothing in `INT-06` to `INT-08` shows that it was asked. Bookkeepers' working days are turnaround times, not owner pain.
- Only **two of the eight conversations are curtain/fabric owners** (`INT-01` curtain/fabric; `INT-02` garments/fabric); the other six are other shop types and two bookkeepers.
- The pain is real; the specific kill criterion is not cleanly measured.

### Gate 2 — The solution fits the problem you found: PARTLY PASSED

**Evidence for**
- `solution-concept.md` version 2 came from what people did in the five prototype sessions: cash and digital shown separately, udhaar history beside the balance, a receipt reference on unclear entries, and a draft-plus-verification step. Four of five prototype participants looked for receipt references; those match the errors in `INT-02`, `INT-07` and `INT-08`.
- Records exist in some form for most conversations: registers, Excel, bank SMS, invoices, bookkeeper summaries.

**Evidence against**
- Only **one of the five prototype sessions was a fabric owner**, so "solution fits" is thinly grounded in the beachhead.
- The records claim was overstated before the review. `INT-07` says owner records were "sirf memory main … kabhi documents nahi"; `INT-04` and `INT-05` do not describe sharing records externally at all. Only `INT-06` and `INT-08` clearly show external sharing.
- The paid incumbent problem below (Assumption 2 failed) is the bigger caveat.

### Gate 3 — Enough signal to build: PARTLY PASSED

**Signals (someone acted)**
- 8 people gave interview time; 5 people gave a prototype session on the actual interaction.

**Context, not a signal**
- Owners pay a munshi PKR 5,000–15,000 a month (`INT-01`, `INT-02`, `INT-04`, `INT-05`, `INT-06`). That proves a budget exists for this work; it is **not** spending on Ledger Desk.

**Compliments (not signals)**
- "Useful lagi", "samajh aayi", "clear and helpful" from the prototype sessions are compliments. They are not counted.

**Evidence against**
- No pilot agreed, no letter of intent, no deposit, no written "I would pay X by [date]". `decision-log.md` (DL-001) sets the bar at 3 payers and records "no field evidence yet".
- Time given to a researcher is weaker than money given to a supplier.

### Gate 4 — A price that could leave a margin: PARTLY PASSED

**Evidence for**
- The first price is grounded in what buyers already pay: `first-price.md` prices one close at PKR 5,000, at the bottom of the PKR 5,000–15,000 munshi range (`INT-01` 7,000; `INT-02` 8,000; `INT-05` 5,000; `INT-06` 15,000).

**Evidence against**
- The PKR 1,733 cost and PKR 3,267 contribution rest on **assumed** token price, review minutes and reviewer cost. A margin on assumed costs is a hypothesis, not a pass.
- The files quote two prices: PKR 5,000 for the close and PKR 15,000 a month for the full service (DL-001). The reconciliation is now written in `first-price.md`, but the PKR 15,000 offer has no cost lines yet.

## 2. The failed riskiest assumption: the current alternative is not weak

Assumption 2 ("the owner's current alternative is weak") is **disconfirmed**, not a caveat: `synthesis-2.md` marks it DISCONFIRMED, and `synthesis-1.md` already had it partially disconfirmed. Owners pay a trusted munshi, and `INT-08` says they rarely replace one without serious mistakes or confidentiality problems. This is the single most important finding at the gate. It means the offer must beat or assist a **paid human** on time and trust, not a do-nothing alternative.

The same evidence points to a wedge the earlier draft underweighted: **record cleanup and verification**. `INT-07`'s "records only in memory" and the prototype's receipt-reference requests both say the first job might be getting clean, checkable records — not replacing the whole close.

## 3. The playbook's exit questions, answered from the gates

1. **Is the problem real and specific?** Real for the pain; not yet specific enough to curtain/fabric (few beachhead voices) and not measured on avoidable hours.
2. **Does the solution fit what you found?** Partly — it matches what owners did, but it must beat a trusted munshi, and the beachhead fit rests on one prototype fabric owner.
3. **Is there enough evidence to build?** No. There is time and budget evidence, but no payer and no beachhead-specific validation.
4. **Could a first price leave a margin?** Possibly — but the margin is on assumed costs, so it is unproven.

**Reading:** all four gates are partial. The missing pieces are a payer, a clean avoidable-hours measure, and more curtain/fabric evidence.

## 4. The decision

**Start as a service first, and continue into the MVP stage; build the product while selling the first closes by hand.** The next business milestone is one paid pilot close from a curtain/fabric owner who already pays a munshi, and it runs **in parallel** with steps 16–50, not instead of them.

Reasons:
- The vertical decision already chose to sell the finished work, not software (`vertical-decision.md` §4).
- With every gate partial, more interviews will not close the gap; a paid pilot will.
- A paid single close is the cheapest way to test the two unknowns at once: whether an owner will pay us while already paying a munshi, and whether the records are good enough to close.
- The record-cleanup wedge from §2 is a natural first paid job.
- The academy's MVP steps build the default venture anyway, so the paid pilot supplies the missing signal without pausing the build.

**What would reverse this decision**
- **0 of the first 3 threshold shops** say yes to the priced offer (deposit, signed pilot, or written "I would pay X" with a date) → stop the claim, change the offer, or park.
- Owners insist on a self-serve tool and refuse a managed close → pivot to software.
- A shop refuses to share records even for a paid pilot → data access becomes a 0; park, or make record-writing the service.

## 5. Final vertical decision and entry route

`vertical-decision.md` stays final, but **test 7 (data access) stays at 1**, not 2. The reason is `INT-07`: some owners keep records only in memory, and external sharing is clearly evidenced only in `INT-06` and `INT-08`. The vertical therefore scores **15/16** with test 7 as an accepted open risk that the pilot must close. `solution-concept.md` version 2 and the record-cleanup wedge are the mitigation.

**Entry route: native first.** The interviews confirm it: buyers run paper registers, Excel, bank SMS, JazzCash/Easypaisa and WhatsApp — no QuickBooks/Xero, and no accounting app store they shop in. Build our own records; add a vendor adapter only when a real customer runs one (step 44).

## 6. One thing the first review found that I had missed

**The two prices.** `first-price.md` priced one close at PKR 5,000, while DL-001 quoted PKR 15,000 a month for the full service, and the cost model only costed the close. Now stated as one offer: the close alone at PKR 5,000; the full service at PKR 15,000 with its own cost lines before it is quoted.

## 7. The second review, and what changed

**What the second review said:** the gate's records claim was too generous (`INT-07` undercuts it); Assumption 2 is failed, not a caveat; Gate 1 counts total time as avoidable time and mixes owners with bookkeepers; Gate 4's margin is on assumed costs; the vertical's 16/16 depended on test 7; and there were date and duplicate-note problems in the syntheses.

**What I changed because of it:**
- Gate 2 from "passed" to "partly passed", and the records claim corrected to what the raw files actually say.
- Added §2, which treats Assumption 2 as a failed assumption and points to record cleanup as the wedge.
- Gate 1 keeps the pain but states that the avoidable-hours criterion was not cleanly measured.
- Gate 4 from "passed" to "partly passed", because the margin is on assumed costs.
- Test 7 stays at 1, so the vertical is 15/16, not 16/16.
- The decision keeps "service first" and the MVP build **in parallel**; the paid pilot is the next business milestone, not a pause in the academy.
- Fixed the `synthesis-2.md` future date and the duplicated founder's note, and fixed the `INT-01` title so it matches its segment field and the tracker (curtain/fabric).

**What I did not change, and why:** the decision to continue as a service first — the review agreed it follows from a partial Gate 3, and the reversal conditions were called well chosen.
