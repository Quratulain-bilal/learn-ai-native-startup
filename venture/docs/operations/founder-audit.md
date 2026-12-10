# Founder audit - what only I do, and what I stop doing

**Draft from the repo trail (2026-12-10).** Two weeks of real work happened in this repo (steps 16-40), but I did not keep a time log, so this is reconstructed from what I actually did - I confirm each row before treating it as true. No names anywhere.

Legend: **A** = automate (a worker, a Workflow, a schedule or a rule does it), **D** = delegate (a person or AI does it, I check), **F** = founder-only (only I can do or decide it).

| What I personally handled | Sort | Reason | What I will do about it |
| --- | --- | --- | --- |
| Reading a customer's bank CSV and posting the entries | A | The governed door validates and posts it; a malformed file writes nothing | Done: `src/dsor/import.ts`, tested |
| Categorising expenses using the expert's rules | A | The rules are approved documents; the worker applies them | Done: skill + KSoR rules |
| Producing the monthly close and the review screen | A -> F | The worker drafts; a human must sign | Automate everything before the sign; keep the sign founder-only |
| Interviewing shop owners and bookkeepers | F | Real people talk to a person; trust is the work | Keep; automate only scheduling and note-taking |
| Writing the step notes and documents | D | The AI drafts from my work; I review and correct | Keep AI-drafted, founder-reviewed |
| Committing and pushing code | F | Approval of what enters the repo is mine | Keep; the deploy command itself is A |
| Approving each production deploy | F | The academy rule: the founder approves each deploy | Keep founder-only |
| Checking the deployed product by hand (OAuth flow, dashboard, connector) | A -> D | The tests check most of it; the end-to-end walk stays mine | Automate checks (tests, the brief); walk only what tests can't see |
| Answering the same setup questions for each pilot | A | A written onboarding guide answers them | Done: `venture/docs/onboarding.md` |
| Tracking who owes what from customers (udhaar) | A | Exact per-customer balances in code | Done: `src/receivables.ts` |
| Pricing and plan decisions | F | A judgement about value and market | Keep founder-only |
| Legal terms and privacy policy | F | A lawyer must review; I own the decision | Keep; drafts are D |
| Directory submissions | F | Needs my accounts and my consent | Keep; the listing package is A/D |
| Outreach to bookkeepers | F -> A | I write and approve; the draft batches and follow-ups run on schedule | Done: `src/outreach/` + weekly cron |
| Noticing which number moved this week | A | Computable from rows I already have | This step: the weekly brief |
| Sorting incoming bugs | A | A written decision tree decides severity and owner | This step: `bug-triage.md` |

## The three founder-only items I keep

1. Signing a close (the human sign-off).
2. Approving a deploy or a commit.
3. Prices, legal terms and talking to real people.

Everything else on the list is automated or delegated with a check.
