# Support playbook (step 46)

Severity levels come from `venture/docs/operations/bug-triage.md` - this playbook adds channels, hours, response times and escalation.

## Channels and hours

- **WhatsApp** (the shops' channel) and **email** (the accountants' channel). Both route into the support-triage queue.
- **Hours:** PROPOSED Monday to Friday, 10:00-18:00 PKT (the founder confirms). Outside hours, the worker answers from the docs; a P0 report goes to the founder through the emergency channel at any hour.

## Response times (PROPOSED - the founder confirms)

| Severity (from bug triage) | First response | Resolution or containment | Who owns it |
| --- | --- | --- | --- |
| **P0 - security** (possible cross-tenant leak) | 1 hour, any hour | same day (fix or contain) | founder decides, AI fixes with a test |
| **P1 - correctness** (money or books wrong) | same day | the affected company is told; fix with a test | AI fixes, founder reviews |
| **P1 - availability** (a paid customer blocked) | same day | status page if over an hour | founder decides, AI fixes |
| **P2 - quality** (confusing but usable) | this week | in the sprint | AI |
| **P3 - feature request** | within the week | goes to planning, needs a spec | founder decides priority |

## Escalation

1. **support-triage** worker answers from the docs, or routes the question.
2. It escalates to the **owner** role (the founder) - in the queue, with an SLA deadline (4 working hours; 1 hour for a possible security report).
3. The founder may hand a case to the **expert** (bookkeeping rules) or the **munshi** (shop-side questions) - both are named roles in `week-away.md`'s cover plan.
4. An unclaimed escalation past its deadline is overdue and listed: nothing escalates into silence.

## What support never does

- Change a customer's books on a support message alone: a correction is the owner's written decision (the DSoR rules).
- Promise a date or a price: the founder decides those.
- Copy a customer's data anywhere else: support sees the case, not the ledger.
