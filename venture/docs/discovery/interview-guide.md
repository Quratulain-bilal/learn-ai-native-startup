# Interview guide — customer discovery (Ledger Desk)

**Status:** Hand draft by the founder, 2026-12-04. Claude audit run same day; findings and accepted changes recorded below the guide. Ten questions plus one promoted probe, from the three riskiest assumptions in `venture/docs/problem.md`. Every question is about the past. No pitch, no price, no product name.

**How to use:** One question at a time. Follow the story. Use a probe only when the answer is vague. Do not skip ahead to "would you pay". Stop at 20–30 minutes or when they look at the door.

---

## Warm-up (not scored)

1. How long have you been running this shop?

## Assumption 1 — the problem is real and painful (at least 2 avoidable hours or PKR 2,000 a month)

2. **Think about your last month-end — the last time you sat down to close the month for this shop. Walk me through what you did from start to finish: what you touched first, what took longest, and anything you had to redo.**
   - Probe: "When you say you counted the stock — was that everything in the shop, or only some shelves? What made you stop or skip parts?"
   - Probe: "The last time a number looked wrong and you checked it again, what was the number and how long did the recheck take?"

3. **The last time you lost track of what a customer owed you (udhaar), what happened — how did you find out, and what did it cost you?**
   - Probe: "Was that amount recovered? What did you do the day you found out?"

4. **Looking at last month only: which part of the close took the longest, and which parts did you have to do twice or chase?**
   - Probe: "The last time a number looked wrong and you checked it again, what was the number and how long did the recheck take?"
   - Note (audit): the earlier wording ("how much of your own time") invited a round-number guess; the rewrite asks for parts recalled, not totals estimated.

## Assumption 2 — the current alternative is weak

5. **The last time your books were closed for a month — who did it, what did they use, and what did it cost you in time or money?**
   - Probe: "If that person was late or missed something, what happened the last time?"

5b. **The last time you paid a person or a tool to save yourself time in the shop — what was it, and how much did you pay?**
   - Probe: "Was that a regular payment or a one-off?"
   - Note (audit): promoted from a buried probe so the devil's-advocate gap (have they ever paid to save time) is asked of every interviewee, not only when Q5 opens the door.

6. **The last time you found your cash was lower than you thought, what did you do that day?**
   - Probe: "Did you change anything about how you watch cash after that?"

7. **Walk me through the last time you had to buy stock and money was tight. What did you do?**
   - Probe: "Who decided — you alone, or did you ask anyone?"
   - Guard (audit): if they answer in future tense, interrupt once: `Not what you would do — what did you do that day?`

## Assumption 3 — records exist and can be handed over

8. **The last time you worked out how much cash you actually had, which records did you use, where were they kept, and who else had seen them?**
   - Probe: "Were those records on paper, in a phone, in the bank app, or in your head?"

9. **The last time someone outside your family asked to see your numbers — bank, supplier, tax, a buyer — what did you show them, and how?**
   - Probe: "How long did it take you to put that together?"

## Extra probe from the devil's-advocate round (not a fourth assumption)

10. **The last time a customer or a supplier argued with you about an amount — what was the argument, and what did you show them?**
    - Probe: "If you had the same argument next month, is there a paper trail you would open first?"

---

## What must be true before the first real interview

- [ ] Consent script read aloud from `consent.md` (or close paraphrase), consent recorded in the tracker as given/not given.
- [ ] Tracker row opened before the conversation; closed after with status only — no name, no phone, no company name.
- [ ] Raw notes (if any) kept outside the repo; only anonymized notes may be pasted to Claude later.
- [ ] No pitch, no price, no product name, no "would you use an AI bookkeeper".

## Mapping (for the audit and for step 12)

| Question | Assumption tested | Past only? |
| --- | --- | --- |
| 2, 3, 4 | 1 (pain) | Yes |
| 5, 5b, 6, 7 | 2 (alternative + paying behaviour) | Yes |
| 8, 9, 10 | 3 (records + sharing history) | Yes |

Kill cut-offs (from `problem.md`, locked 2026-12-03): fewer than half of curtain/fabric owners describing the pain = kill A1; more than half having a strong outside alternative = kill A2; more than half whose records have never been shared outside the family = kill A3.

---

## Audit record (Claude, co-founder, 2026-12-04)

Hand draft first; audit as a table; founder accepted all findings the same day ("jo aapko perfect lagay, professional kam karo").

| Q | Finding | Severity | Disposition |
| --- | --- | --- | --- |
| 2, 3, 6, 8, 9, 10 | None — past, concrete, probes fit | OK | No change |
| 4 | Invited a round-number guess about total hours | Medium | **Rewritten** to ask which part took longest and which was done twice or chased |
| 5 | Cost question can underreport irregular cash/kind payment | Low | Kept as-is; Q5b now asks the payment directly |
| 5b (new) | Devil's-advocate arguments 3–4 (ever paid to save time) were only a buried probe | Low | **Promoted** to a standalone question asked of every interviewee |
| 7 | Risk of future-tense creep | Low | Kept; **guard line added** for interrupting future answers |
| All | No leading question found; no pitch found; all three assumptions covered | OK | No change |

**What was rejected:** nothing. All findings accepted.
