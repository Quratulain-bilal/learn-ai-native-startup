# Step 17: Architecture, Scope and CLAUDE.md — NOTES

**Done when:** the first complete slice is chosen and written down; `venture/product/CLAUDE.md` records the architecture decisions with their reasons; `docs/architecture.md` maps the product onto the four layers and the book's six with both faces calling one core and each part marked slice or later; the three records (KSoR, SSoR, DSoR door) are named; `scope.md` says what the MVP does and does not with an evidence rule; one feature was refused by that rule and logged; `spec.md` has at least eight failure cases written before the product code; `data-permission.md` lists the data the slice touches with permission requests; session template and log exist.

## Session 1 — what this step asks of me

- Choose the first complete slice: one outcome a customer pays for, covered end to end.
- Grow `venture/product/CLAUDE.md` with the architecture: patterns, three records (KSoR/SSoR/DSoR), dependencies to avoid, trade-offs, commands, never list — each decision with a one-line reason, under 120 lines.
- Map the product onto the four layers and the book's six in `docs/architecture.md`, marking each part slice or later.
- Write `scope.md`: what the MVP does, what it does not (five tempting features and why each waits), and an evidence rule; apply the rule once to a feature idea and log the refusal.
- Write `spec.md` for the slice with at least eight failure cases, before any product code for the slice.
- Write `docs/sessions/template.md` and `log.md`, and `data-permission.md` with a permission request for pilots.

## Session 2 — what I actually did

- **Slice chosen:** one month of books kept and closed for one small shop — telling (expense + receipt) and asking (a books question), plus the `MonthlyClose` Workflow. Not payroll, not tax, not a second country.
- **`venture/CLAUDE.md`** grown: version pins (`agents` 0.34.x, pi-durable/pi-ai 1.6.x), read-installed-docs rule, venture rules, reference stack note.
- **`venture/product/CLAUDE.md`** grown from the step 16 scaffold to the full architecture: slice statement; seven architecture decisions each with a one-line reason (one DO per conversation, one Workflow per process, Neon RLS, company from session, `api.memo()` before side effects, three records one core two faces, one shared tool layer); dependencies to avoid (no ORM, no second DB, no `McpAgent`, no secrets in tests); four trade-offs accepted; commands; a seven-item never list. Under 120 lines.
- **`venture/product/docs/architecture.md`** written: channels table; Layer 1 (two faces), Layer 2 (core with KSoR/SSoR/DSoR), Layer 3 (trust), Layer 4 (data/infrastructure) each with slice/later and the step that builds it; the book's six layers mapped; the ownership line; four flags the architecture must not become.
- **`venture/product/spec.md`** rewritten for the slice: two conversations, three tools, the five-step close, approvals by signed link, five behavioural rules, **nine failure cases** (duplicate bank line, refund, missing receipt, another currency, owner never answers, accountant rejects, crash after posting, two messages at once, a question the data cannot answer).
- **`venture/docs/scope.md`** written: four things the MVP does; six tempting features that wait with reasons; the evidence rule (three unprompted pilot asks, or an LOI/paid invoice, or an approved KSoR rule); the rule applied once — WhatsApp voice-note transcription refused, reason logged.
- **`venture/docs/data-permission.md`** written: five kinds of data with why, store, who sees it, retention; what is not touched; a draft permission request to send to pilots; redacted-reply space left empty (no pilot has replied — nothing invented).
- **`venture/product/docs/sessions/template.md` and `log.md`** written; the log has one honest entry for this session.

## Honest limits

- The expert has not signed off on the spec or the failure cases yet; the draft awaits that review.
- `data-permission.md` has no pilot reply because no pilot has been asked yet — the request is drafted, not answered.
- The refusal (voice notes) is my own application of the evidence rule, logged the same day as the decision.

## What remains

- [ ] Expert reviews `spec.md` failure cases against book lesson 33.2 and `venture/ksor/knowledge/rules/`
- [ ] Send the permission request to pilot customers; paste redacted replies
- [ ] `Tenant isolation:` checklist entry belongs to step 20 (this step changes no tenant code)
- [ ] Tag `step-17-done` and push

## Gilsdorf grades (written from the record on 2026-12-13, not at the time)

| Area | Grade | Evidence |
| --- | --- | --- |
| Slice chosen and written down | A | One month of books kept and closed end to end (tell, ask, close Workflow); payroll, tax and a second country wait in `scope.md`. |
| CLAUDE.md architecture | A | Seven decisions with a reason each, four trade-offs accepted, a seven-item never list, under 120 lines. |
| Four layers / six layers map | A | Every part marked slice or later; both faces call one core; the three records named. |
| Scope + evidence rule | A | Six tempting features wait with reasons; the rule refused voice-note transcription and the refusal is logged. |
| Spec failure cases | A | Nine cases written before the slice code. |
| Data permission | A- | Five data kinds and a drafted request; no pilot has replied yet (honest limit). |
| Expert sign-off | pending | The spec and failure cases await the expert's review. |

## Practice questions

- Score: 10/11 - answered on my own, without AI (13 Dec 2026).
- Miss: Q6 - Domain 4, Building Universal AI Applications (4.6 The Three Governed Records); re-read "Key concepts".

## Reflection

- **What I learned:** har session file se shuru hota hai, chat se nahi - isliye architecture, scope aur spec code se pehle likhe gaye.
- **What was hard, and how I got past it:** scope ke against khara hona - voice notes jaisi acchi cheez evidence rule ne roki, aur wo refusal decision log mein hai.
- **What I will learn next on my own:** DSoR specification - abhi sirf summary; asli detail step 18 mein khud banate waqt parhunga.

