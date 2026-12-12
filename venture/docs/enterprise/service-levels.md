# Service levels we offer (step 46)

Every level here is backed by a measurement in `venture/product/docs/service-levels.md` (the three customer jobs, measured from usage rows and traces) or by `venture/product/docs/load-report.md`. A promise the measurements do not support is flagged, not promised.

## The levels (for the jobs customers care about)

| Job | Level we offer | Backed by | If we miss |
| --- | --- | --- | --- |
| **Reads work when I ask** (see the numbers) | 99% of read calls accepted, p95 under 1 second warm | product service level 1 (usage rows) | The founder is told, a written incident note goes to the customer, and the cause is fixed with a test |
| **I can record an expense** | 99% of `record_expense` calls accepted | product service level 2 | Same |
| **The close finishes** | 100% of started closes reach `closed` or a human-decided `timed_out`/`stopped` - never `unknown` left hanging | product service level 3 | Same, plus the affected shops are told which month and what happened |
| **A support answer** | Response times in `support-playbook.md` | The playbook's table | Escalation is already overdue-listed; the founder is told |
| **Data available** | Monthly availability of the customer jobs, measured from the same rows | product service levels 1-3 | Same |

## Honest limits

- Usage rows persist to the Neon table on the worker with `NEON_DATABASE_URL` (wired 12 December; production keeps the memory stand-in until the cutover), so measurement there is no longer per-isolate — but the table only holds rows from 12 December, so the monthly numbers are not yet a running average. The level is stated against the targets the product defines, not a year of history.
- **A financial service credit is not offered yet**: that is the founder's commercial decision, and no number is invented here. Today the remedy is a written incident note plus priority fixes.
- Runtime model calls still go direct to Groq (not AI Gateway); a provider outage is outside our control but inside the level: the close must end `timed_out`/`stopped` with a person's decision, never hang.

## What a customer can hold us to

The three jobs' targets, the support response times, and one promise that has no number: **a cross-tenant leak is always P0** and is answered within an hour, any hour.
