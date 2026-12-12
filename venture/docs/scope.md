# Scope: the first complete slice

## What the MVP does

One month of books kept and closed for one small shop (curtain and fabric shops in one market first):

1. **Telling:** the owner sends an expense with a receipt photo; the worker records it with an exact decimal and a currency, stores the receipt as evidence, and never double-records a retry.
2. **Asking:** the owner or manager asks a financial question; the worker answers from the books in code, cited and as-of dated, and abstains when the data cannot answer.
3. **Closing:** on the first working day of the month a Workflow reconciles every account, posts what matches, chases exceptions, waits for the owner's answers and the accountant's sign-off on a signed link, and delivers the reports. A crash resumes; nothing posts twice.
4. **Tenancy:** every company's data is walled from every other company's by the signed-in session, the tenant module and Neon row-level security; cross-tenant tests must keep passing.

## What the MVP deliberately does not

| Tempting feature | Why it waits |
| --- | --- |
| Payroll | A different professional outcome with its own rules and liability; needs its own evidence, not a slice extension. |
| Tax returns | Same: a licensed outcome; the expert's approved rules for it do not exist yet in `venture/ksor/`. |
| A second country or currency jurisdiction | Exchange-rate and compliance rules per country; one currency and one market first. |
| QuickBooks / Xero live adapters | The DSoR port is built now; external adapters arrive in step 45 when a customer asks for one. |
| Invoicing and payments | A second conversation type with money movement; needs the paid check (step 37) first. |
| Memory that personalizes answers | Memory must never decide; it arrives in step 43 with its own evals. |

## The evidence rule

Nothing is added to the slice until the evidence exists:

- **Three pilot customers ask for it unprompted** in their own words, or
- **A signed letter of intent, a written pilot agreement or a paid pilot invoice** names it, or
- **The expert signs an approved rule** in `venture/ksor/` that requires it.

An idea from me, from the AI, or from a competitor is not evidence. When the rule blocks an addition, the decision and the reason go in `venture/docs/decision-log.md` the same day.

### The rule applied once

**Idea:** add WhatsApp voice-note transcription so an owner can speak an expense instead of typing it.

**Decision:** refused for this slice. None of the three evidence conditions is met — no pilot has asked for it in writing, no LOI names it, and no approved rule requires it. The owner can already send a receipt photo with a short caption, which every interview showed was enough. Revisit only when the evidence rule passes; log the day it does.
