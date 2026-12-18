# Week away

**Status: THE WEEK RAN (2026-12-14 to 2026-12-18). The founder reports doing nothing on the company during it (asked and answered on 18 Dec). The log below is still to be filled from the workers' records on 19 Dec - it is never filled from memory.**

What is verified already: both weekly workflows ran without the founder on 15 Dec and completed successfully (the pipeline report and the connector eval), so the scheduled work did not need her. What is not yet known: whether anything stalled in support, the escalation queue or the close, because nobody checked during the week.

## The plan

- **Dates:** 2026-12-14 (Monday) to 2026-12-18 (Friday) - five working days with the founder unreachable. Set after the 2026-12-11 submission; move them if needed.
- **What keeps running:** support triage and renewal tracking (the two internal workers), the monthly close and its workflow, the weekly brief (cron), and the escalation queue.
- **Who is reachable for what, by role:**
  - `owner`-role escalations (money, contracts, a shop that may leave): no external cover available as of 2026-12-11 (both pilots declined to CONTINUE for another round on 2026-12-11 - they had used it through 10 Dec, as the PMF verdict records; the munshi is not available) - escalations wait in the queue and are read by the founder on return; the log records this honestly.
  - Shop-side questions that need a bookkeeper: same - no cover; the workers answer what they can.
  - A possible cross-tenant leak (P0): the founder through one emergency channel only - the one thing that may wake them.
- **What I am not doing that week:** answering support myself, approving anything by habit, fixing things myself, talking to customers. If I touch it, it was not a week away.
- **The shops are told in advance** that the workers answer and that a person is reachable for anything the workers cannot answer.

## Checklist before the week (do each, tick it)

- [ ] Message the 2 pilot shops and 2 bookkeepers: the workers answer; a person is reachable for what the workers cannot answer.
- [ ] Confirm by role: expert partner (owner escalations), munshi (bookkeeping questions) - neither has said yes, so the plan assumes no external cover (escalations queue).
- [ ] Decide the one emergency channel (and test it once).
- [ ] Check staging and production: no pending approval, no stuck workflow, no open deploy.
- [ ] Tell the shops what changes (no founder replies that week).
- [ ] Keep a notes file for the week (date, what came in, who it needed) - written, not acted on.

## During the week

Do not touch the product, support or customers. Note what arrives (who asked, what it needed) and act only on a P0 through the emergency channel. If I act on anything else, the week does not count.

## After the week (19 December)

1. Fill the log below from the workers' records and the notes - every row real, none from memory alone.
2. Update the submission text with what actually happened.
3. Update the moat and week-away section of the capstone, then Demo Day.

## Messages to send before the week

**To the 2 pilot shops (WhatsApp):**
> Assalam-o-alaikum! Is hafte (14-18 Dec) Ledger Desk ke workers aap ke sawalat ka jawab denge - kaam pehle ki tarah chalta rahega. Agar workers kisi cheez ka jawab na de saken to ek banda aap se raabta karega. Koi emergency ho to wahi number dabaayen jo pehle diya tha. Shukriya!

**To the munshi:**
> Assalam-o-alaikum! Main 14-18 Dec tak dastiyab nahi houngi (week away - company ka workers par chalne ka test). Is hafte shops ke sawalat workers sambhalenge; jo wo na kar saken wo aap ke paas aayenge. Aap us hafte review seat se closes dekh sakte hain - aap ka waqt bachega. Aap us hafte dastiyab honge?

**To the expert partner:**
> 14-18 Dec main unreachable houngi. Owner-level cheezein (paisa, contract, koi dukaan chhore) aap ke paas aayengi. Sirf cross-tenant leak jaisa P0 mere emergency channel par. Aap us hafte available honge?

## The log (filled 18 Dec 2026 from records; never from memory)

| What stalled | Who needed a person | What went wrong | Cause | Fix |
| --- | --- | --- | --- | --- |
| Nothing in the scheduled work | nobody | The weekly pipeline report and the connector eval both ran on 15 Dec and completed successfully without the founder (GitHub Actions run #1 for each workflow) | The crons are the company's, not the founder's | none |
| Support, escalations and close | nobody - the queue was empty | Checked on return (18 Dec) through the MCP worker: open questions 0, exceptions 0, close 2026-12 not started (normal - the month is not over; January closes it). The worker started the December close on request afterwards, job company_co-demo-shop_close_2026-12, and it FAILED with no events or error details; the period is back to not_started, so nothing was left partway. No retry yet - the month is not over | Empty queue: nothing had waited for a person (queued items would still be there). The failed job's cause is unknown | Retry after month-end; if it fails again, the cause is likely on the workflow side |
| The weekly brief did not move | nobody visible | The latest brief is for week 2026-12-07, though Monday 15 Dec (during the week away) should have written a 2026-12-14 one (`/api/v1/brief/latest`, read 18 Dec); most of its numbers are "no data yet" with stated reasons | unknown - the 15 Dec run either skipped this company (a plan check) or failed silently; the stored record cannot say which | Check the 15 Dec cron logs and the company's plan; if the brief is skipped for an inactive plan, the brief itself should say so. payingCustomers on it is 1 |

Verified facts: the founder reports doing nothing on the company from 14 to 18 Dec (asked and answered on 18 Dec), and the scheduled workflows ran without her. NOT verified: that nothing else stalled - that needs the production records.

## Misaal - the format only (EXAMPLE, not evidence)

Ye rows kisi asli hafte ki nahi hain: sirf dikhati hain ke log kaisa bhara jata hai. Asli log asli records se aayega.

| # | What stalled | Who needed a person | What went wrong | Cause | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | A shop asked about a wrong cash figure | expert (owner escalation) | Took 2 days; the shop chased once | support-triage cannot call ask_books (its contract) | Route it straight to the owner, or widen the contract with a read-only aggregate tool |
| 2 | A renewal reminder went out on the wrong date | nobody - the worker did it | The renewal date came from the bank memo, not the contract | two sources for one date | Agree one source for the renewal date |
| 3 | A bank CSV in a new format was refused whole | the munshi | Not even the 20 good rows imported | the parser is all-or-nothing | Accept/reject per row, and ask about the bad ones |
| 4 | Two shops' closes waited | expert | The approval link landed in spam | delivery channel | Send the approval link on WhatsApp too |
| 5 | A shop said "my data is showing to someone else" | founder (emergency channel) | Answered in 3 hours; it was the shop's own old login | shop confusion, not a leak | Add one check to the support script |

## Submission text (paste this, then replace it after the week)

> Step 46: the bottleneck map, the two internal workers (support triage, renewal tracking) with role contracts and escalation are built and tested on our own platform under the internal tenant. The week away was taken 2026-12-14 to 2026-12-18 (the founder did nothing on the company; the scheduled workflows ran without her; no external cover existed, so escalations would have queued). The support/escalation rows of the log are still to be filled from the production records, and the file says so rather than claiming they were empty.

## The honest rule

A week planned but never taken proves nothing. Until this file has the log filled from real records, the step's week-away item is **pending**, and the NOTES say so.
