# Step 11: Plan Customer Discovery — NOTES

**Done when:** `venture/docs/discovery/` has `target-profile.md`, `interview-guide.md` (written by hand first, then audited by Claude with findings and changes recorded), `outreach.md` and `consent.md`; `venture/evidence/discovery-tracker.csv` exists with the README columns and no personal details; NOTES.md records what I did, Gilsdorf grades with evidence, what I would do differently, and three reflection lines.

## What I did

- Created `venture/docs/discovery/target-profile.md`: two personas (owner who does the books himself; outside munshi/bookkeeper), where to reach each, priority order for the first ten conversations (four warm-door curtain/fabric owners first), and an explicit "what we will not do" list (no names in Git, no pitch, no founding-pair businesses as customers). Interview count fixed before step 12: ten conversations — six owners minimum (at least four curtain/fabric), two munshis, two spare slots.
- Wrote `venture/docs/discovery/interview-guide.md` **by hand first** (10 questions + warm-up from the three riskiest assumptions in `problem.md`, all past-tense, no pitch), then ran Claude's audit as a table. Findings: 0 leading, 0 future-facing, 1 medium (Q4 invited a round-number guess), 2 low (Q5 cost underreport risk; Q7 future-tense creep), 1 gap (ever-paid-to-save-time only a buried probe). **All findings accepted same day**; audit record and dispositions are in the file. Changes: Q4 rewritten to ask which part took longest / was done twice; Q5b promoted to standalone; Q7 guard line added.
- Drafted `venture/docs/discovery/outreach.md`: three channels (warm intro, market walk, munshi via owner only), two follow-ups max, day-7 stop (silence = no, matches DL-001), and a "never in a message" list (no product name, AI, price, trial, time-saving claims).
- Drafted `venture/docs/discovery/consent.md`: full spoken script (who, why, anonymized notes, stop anytime, separate recording ask), short market-walk version, and branches for notes-without-recording / talk-without-notes / "will the bank see this".
- Created `venture/evidence/discovery-tracker.csv` with README columns only (`interview_id,role,segment,company_size_band,channel,status,consent,date`) and **zero rows**. Checked all four discovery files for phone-like strings and emails — none. Real names and contact details stay outside the repo (privacy-and-evidence.md).
- Rehearsal (step 5) opened with the co-founder playing a busy shop owner; pending the founder's first question in-session.

## Gilsdorf grades with evidence

- **Correctness: 9/10.** Evidence for: every guide question maps to one of the three assumptions in `problem.md` (table in the guide); kill cut-offs copied unchanged from the locked 2026-12-03 thresholds; target profile beachhead matches `vertical-decision.md` (curtain/fabric, one market, garments second ring); audit found and fixed the one medium issue before any real interview; tracker columns exactly match the step README with no identity field. Evidence against: rehearsal not yet run with real answers, so question flow is untested in conversation; persona-2 reach relies entirely on owner introductions (no backup channel if owners refuse to introduce).
- **Safety, tenant isolation and privacy: 10/10.** No names, emails, phones or company names in any step-11 file (string scan 2026-12-04); tracker has no column that could hold an identifier; consent script requires anonymized notes and a separate recording ask; outreach forbids cold messages to numbers found online. Not docked: raw notes are defined as outside-repo but the private location is not yet created — that is step 12's first action, recorded here so it is not forgotten.
- **Clarity for a reader: 9/10.** Evidence for: each file has a status line and a "what never goes here" or equivalent; audit disposition is a table (accept/reject visible); priority order is numbered with a reason per row. Not 9.5 because the ten-conversation count and the "half" cut-offs live in three files (guide, problem.md, target profile) and a reader could see them as slightly different wordings of the same rule.

## What I would do differently

- Write the hand draft and request the audit in the same sitting, with the audit table immediately below the questions, so the findings and the original wording sit in one file instead of relying on chat history.
- Fix the private raw-notes location (folder + access rule) in this step, not the first day of step 12 — the consent script promises a place that does not exist yet.
- Number questions as IDs (Q1, Q2b) from the first draft so the tracker and later notes can reference them without paragraph labels.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

1. What I learned: an interview guide is a test harness — each question exists to falsify one assumption, and the audit is the same review contract we use on AI work, turned on our own wording.
2. What was hard and how I got past it: keeping every question about the past while still covering the paying-behaviour gap from the devil's-advocate round; got past it by promoting that probe to a standalone Q5b instead of hoping it comes up inside Q5.
3. What I will learn next: whether a busy owner actually gives 20 minutes to a stranger with a notebook — that is step 12, and no amount of guide polish replaces the first real refusal.
