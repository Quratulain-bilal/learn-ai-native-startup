# Case drill — 4.12 Running Workers as a Platform with AI Gateway

A founder runs six AI workers for retail clients through Cloudflare AI Gateway. The platform config from his repo:

```
models:
  default: openai/gpt-oss-120b        # every worker, every data class
gateway:
  logging: full                       # prompts + responses, retained 90 days
  fallback: none
keys:
  provider_key: single key, same for all six clients   # rotated... never
budgets:
  monthly_cap: none
observability:
  spend_alert: none
```

During onboarding he shows a client (a clothing brand) the "one dashboard where I can see every request we make". The client's ops manager asks whether the receipt photos and supplier names in the prompts are in that dashboard too. The founder says "yes, that's how I debug issues" and adds that the platform's own rule (from his architecture doc) says "route by activity and data class - customer data through approved channels only". He has never applied it: "it's on the roadmap after the enterprise pilot."

Last month one worker's job looped on a malformed input and burned $900 in three hours before anyone noticed; the invoice went to the shared key, so he cannot tell which client's traffic caused it.

**What is wrong, and what should the founder do?**

## My diagnosis (13 Dec 2026, my own words)

Core: the routing rule (route by activity and data class) exists only in the architecture doc while config sends everything to one default model with full prompt/response logging retained 90 days; one never-rotated key for six clients; no caps, no alerts, no loop protection ( burned in three hours); the dashboard he showed the client holds everyone's business data and may have shown other clients' prompts; fallback: none trades resilience for data control; the data flow is undocumented so the buyer questionnaire cannot be answered honestly; the  cannot be attributed because shared key + full logs hide it.

Fixes: today - per-client caps and spend-rate alerts that reach a human, rotate the key, check whether the dashboard showed other clients' data and handle like the Chain B demo; tell the ops manager the truth about logging and tell the other five clients; logging defaults to metadata, full content opt-in per client, short-lived, redacted, access-restricted, purge decision with each client; one key per client (or client+worker), rotate on schedule, tag every request with client and worker ids; per-job cost ceiling, retry/iteration limits, reject malformed input before the model, circuit breaker, replay a deliberate loop in staging; apply the routing table in config with a CI test that fails on unapproved routes; fallback stays inside the approved list or fail-closed to 'ask the human'; document data flow, add host and gateway to the subprocessor list with agreements, answer the questionnaire from the corrected setup; find the  source in logs and write the post-mortem.

## Comparison with the sealed answer (13 Dec 2026)

Same core; no design-level gap. My extras: dashboard cross-client exposure check, rotate the key today, honest answer to the ops manager plus the other five clients, purge decision for existing 90-day logs, the loop's real root (retry limit, max iterations, malformed-input rejection - sealed stops at cost ceiling), staging replay of the loop, subprocessor/data-flow paperwork, CI routing test,  source hunt. Sealed's frames I missed: 'policy config does not enforce = wish not rule' (ties to the RLS case), 'absence of an incident is not a control', fail-closed 'ask the human' fallback, alert-reaches-a-human not a dashboard report, removing the debug dashboard entirely.
