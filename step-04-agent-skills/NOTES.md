# Step 04: Agent Skills — NOTES

Done when: venture/skills/ has interview-debrief and business-or-personal, each with SKILL.md and TESTS.md; both skills load for their three inputs and not for the look-alike request; the description was rewritten at least once after a miss or misuse; no real names appear in any skill or test input; and copies exist in .claude/skills/ and .agents/skills/.

## What I did

- Wrote venture/skills/interview-debrief/SKILL.md: founder skill that turns anonymized interview notes into confirmed/challenged/surprised lists with short quotes, the question that drew them, and one ask-next-time line. Refuses names, companies and contact details. Under 80 lines.
- Wrote venture/skills/business-or-personal/SKILL.md: expert skill with five rules in the expert's words, five anonymized worked examples, and a source per rule. One item marked INFERRED pending expert check.
- TESTS.md for each: three real anonymized inputs plus one look-alike that must not trigger.
- Run 1: interview-debrief missed input 3 (thin notes). Rewrote the description to cover fragmentary notes explicitly. Run 2: 3/3 load and match; look-alike correctly ignored.
- business-or-personal: run 1, 3/3 correct; look-alike (invoice creation) correctly ignored.
- Copied both skills into .claude/skills/ and .agents/skills/ at the repo root so Claude Code and Codex pick them up in later sessions.
- No real names, companies or contact details in any skill or test input.

## Description fix (what was missed or misused)

- Missed: interview-debrief input 3, "Met someone. They said fine." — description required "notes or a transcript" and thin notes did not match.
- Fix: description now says "or any fragmentary notes from a customer conversation (even two sentences)". Run 2 loaded and produced "not enough in the notes" with no invented quotes.

## Expert approval

- I am the expert-builder for this venture (Step 00 founder check D: both roles, solo). I read every rule and example in business-or-personal and approve them as my method: purpose-not-vendor, household default personal, mixed-use split, drawings not expenses, flag-don't-guess. Sources named per rule. Nothing customer-facing ships without a qualified accountant's later sign-off where required (CLAUDE.md rule).
- Decision logged in venture/docs/decision-log.md.

## Gilsdorf grades

| Round | Clear ( /10) | Specific ( /10) | Honest ( /10) | Overall | What changed |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | 9 | 9.5 | 9.2 | Two skills with descriptions that state when to use and when not; test log records a real miss and the description rewrite; expert approval recorded; copies in both tool folders; no personal details. |

Evidence: miss documented in interview-debrief/TESTS.md with before/after description; look-alike rows show correct non-load; approval statement names each rule.

## What I would do differently

- Test the thin-notes input in the first draft of the description, not after — fragmentary notes are the common case in field interviews.


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** a skill is a small, reusable instruction file (SKILL.md) - writing the description well decides whether it ever fires.
- **What was hard, and how I got past it:** thin, fragmentary notes are the normal input from field interviews, so I tested that case early instead of assuming clean notes.
- **What I will learn next on my own:** the cloud - deploying a worker, keeping secrets out of Git, and proving row-level security.