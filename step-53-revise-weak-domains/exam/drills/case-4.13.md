# Case drill — 4.13 Improving the Worker Safely

A founder runs an AI worker that categorises expenses for logistics companies. Her team's "dreaming" job watches corrections and proposes lessons. Last week's lesson: "courier fuel payments usually belong to Vehicle Fuel, not Delivery Fees." The pipeline from the team's log:

```
Tue 14:00  lesson drafted from 11 corrected rows
Tue 15:00  eval run: 11/11 pass (judge: same model family as the worker)
Tue 15:30  release created, manifest written, tagged v41
Tue 16:00  rolled out to 100% of companies
Wed 09:00  alert: Company H's fuel rows now miscategorised as Vehicle Fuel
           when they are actually client-billed reimbursables (their contract
           says fuel is recharged to the client under Delivery Fees)
Wed 09:30  rollback: team re-runs Tuesday's pipeline in reverse; v41 is
           replaced in config; no manifest of which companies ran v41
           between Tue 16:00 and Wed 09:30
```

The founder says: "The eval passed and the manifest exists, so the process worked - we just need a bigger eval set next time." Her co-founder notes Company H's contract terms live in the client's own records, which the worker never reads, and suggests the lesson should have been company-scoped from the start.

**What is wrong, and what should the founder do?**

## My diagnosis (13 Dec 2026, my own words)

Core: an 11-row lesson from one set of corrections became a rule for every company (no 'whose rule is this' step); the eval re-tested the same 11 rows the lesson was built from, so 11/11 was a rubber stamp, and the same-model-family judge shares the worker's blind spots; the fact that decides the answer (Company H's contract) lives in client records the worker never reads, so no eval on the worker's inputs could catch it; nobody approved the lesson (drafted 14:00, live everywhere 16:00); straight to 100% rollout; the manifest records what v41 was, not who ran it; rollback replaced config but repaired none of the 17.5 hours of wrong rows; detection was luck; 'the process worked' is wrong - a gate that cannot fail will ship something that can.

Fixes: scope the damage today (find every row categorised under v41 by timestamp, re-check all companies' fuel rows, tell affected companies); dreaming drafts and proposes, a named person approves; lessons scoped company/cohort first, global only after evidence across companies plus approval; held-out rows plus counter-cases where the lesson must not apply, judge outside the worker's family; give the worker the contract fact or make it ask a human; staged rollout or shadow mode against a pre-set bar; decision rows store the lesson version they ran under; drift alert on new lessons changing many past decisions; rollback includes repair and notification.
