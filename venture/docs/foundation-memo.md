# Foundation memo: what Ledger Desk's workers run on

Date: 2026-12-05. Decision: **build on Pi Durable in Cloudflare Durable Objects** (the academy's reference stack). The OpenAI Agents SDK is the fair fallback. Claude Managed Agents was priced from its published rates, not built.

Every number below is marked **measured** (from this step's runs) or **estimated** (projected from a measured rate or a published price). PKR is converted at 277.66 per USD, step 10's assumption A8 (12 August 2026); re-check before sharing.

## What I built

One spec, `venture/product/spec.md`: answer what a made-up shop spent on supplies in a month, from one read-only tool. Three failure tests: answers from the tool, refuses a question outside its job, survives a kill. The same worker built twice in Durable Objects:

- `src/pi-worker.ts` — Pi Durable, every turn saved in Durable Object SQLite, model set by the `PI_MODEL_ID` setting.
- `src/sdk-worker.ts` — OpenAI Agents SDK, no durability of my own.

Six tests pass in the Workers runtime on a scripted model, no key (`npm test`). One opt-in live test ran the SDK worker on Groq `openai/gpt-oss-20b`.

## What each crash did

| Foundation | What I did | What happened |
| --- | --- | --- |
| Pi Durable | Closed the harness mid-run, reopened, resubmitted the same request ID | The stored run resumed; one answer; the tool was not called twice. **Measured**, `test/pi-worker.test.ts` T3. |
| OpenAI Agents SDK | Restarted the worker (the SDK keeps no durable log of its own) | In-memory history was lost; the next attempt started over and called the tool again. **Measured**, `test/sdk-worker.test.ts` T3. A real crash mid-run would lose the run. |

Honest limit: the SDK test simulates a restart, not a process kill. With no durable log of my own there is nothing to resume, which is the point of the test.

## The economy model

Five golden questions from step 6's method, run side by side in Promptfoo on the same one-tool loop. Code assertions only. Both models scored 5/5.

| Model | Score | Cost per job (USD) | Cost per job (PKR) |
| --- | --- | --- | --- |
| Groq `openai/gpt-oss-20b` (economy) | 5/5 | 0.0000988 **measured** | 0.03 **estimated** |
| Groq `openai/gpt-oss-120b` | 5/5 | 0.0001434 **measured** | 0.04 **estimated** |

The 120b cost about 1.45× and added nothing on these five cases, so `openai/gpt-oss-20b` is the default economy model. The full record and the test data are in `venture/evidence/foundation-economy-score.md`.

## Cost per job, priced with step 13's job mix

Step 13's close: 1,600 input tokens, about 10 minutes running, 30 minutes of the owner's review at PKR 2,000/hour, price PKR 5,000. Step 13 assumed PKR 250 per 1,000 tokens (PKR 400 for the close); the measured Groq rate is about PKR 0.06, because a close of this size is small for the model.

Cash cost is model plus platform. Human time is the 10 running minutes and the 30 review minutes valued the way step 13 valued them; it is an opportunity cost, not cash.

- **Pi Durable, 20b:** model PKR 0.06 **estimated** + platform share PKR 13.88 **estimated** at 100 closes/month (a Workers Paid plan at $5/month; Durable Objects alone also run on the free plan, but Workflows and Queues from step 19 need the paid plan) = **PKR 13.94 cash per close**.
- **OpenAI Agents SDK, 20b:** the same model and platform cost, plus whatever durability code I would add, which I did not build or measure.
- **Claude Managed Agents, Sonnet 5.5:** tokens PKR 1.72 + session runtime 10 min × $0.08/hour PKR 3.70 = **PKR 5.42 cash per close** **estimated** from published rates (tokens $2/$10 per MTok, runtime $0.08/session-hour, fetched 2026-12-05).
- **Claude Managed Agents, Haiku 5.5:** PKR 0.09 + PKR 3.70 = **PKR 3.79 cash per close** **estimated**.
- **Claude Managed Agents, Opus 5.5:** PKR 3.44 + PKR 3.70 = **PKR 7.15 cash per close** **estimated**.

All-in per close at step 13's time values:

| Foundation | Cash | + running time | + owner review | Total | Contribution at PKR 5,000 |
| --- | --- | --- | --- | --- | --- |
| Pi Durable, 20b | 13.94 | 333.33 | 1,000 | **1,347.27** | **3,652.73 (73.1%)** |
| Pi Durable, 120b | 14.00 | 333.33 | 1,000 | 1,347.33 | 3,652.67 |
| Agents SDK, 20b | 13.94 | 333.33 | 1,000 | 1,347.27 + unmeasured code | 3,652.73 before that cost |
| Managed Agents, Haiku 5.5 | 3.79 | 333.33 | 1,000 | 1,337.12 | 3,662.88 (73.3%) |
| Managed Agents, Sonnet 5.5 | 5.42 | 333.33 | 1,000 | 1,338.75 | 3,661.25 |
| Managed Agents, Opus 5.5 | 7.15 | 333.33 | 1,000 | 1,340.48 | 3,659.52 |

Step 13's model price made the close look like PKR 1,733 with a 65% contribution. At measured model prices it is about PKR 1,347 and 73%. The difference is the model-cost assumption, not a change in what the work is.

### Monthly cash, and where the crossover is

- At **100 closes/month**: Pi about PKR 1,394/month ($5 plan + PKR 6 of model); Managed Agents Haiku about PKR 379/month. Managed Agents is cheaper by about PKR 1,000/month.
- At **1,000 closes/month**: Pi about PKR 1,447/month; Managed Agents Haiku about PKR 3,788/month. Pi is cheaper by about PKR 2,300/month.
- The crossover is about **370 closes/month** for Haiku at 10 running minutes (about 190 at 20 minutes, about 740 at 5 minutes). Below it, Managed Agents is cheaper in cash; above it, Pi wins on cash.

## Why Pi Durable

1. **Durability is proven here.** The kill test resumed the Pi run and did not call the tool twice. The SDK lost the run. Managed Agents keeps sessions, but I did not test it, and it is in beta.
2. **Any model.** We measured a 20b and a 120b on the same spec; a switch reruns the evals. Managed Agents is Claude-only.
3. **The customer's books stay under our control.** Managed Agents is not eligible for zero data retention and keeps session transcripts server-side. For a bookkeeping product that is a real customer risk, not a preference.
4. **The platform cost is not avoidable anyway.** Workflows, Queues and the rest of the product from step 19 need the Workers Paid plan; the $5 is not a tax on this one worker.
5. **It gets cheaper as we grow.** At our planned volume (hundreds of closes) Pi is already the cheaper cash choice, and the gap widens.

The near-term cash saving from Managed Agents (about PKR 1,000/month at 100 closes) is real, but small next to one close's price, and it buys a beta, Claude-only, non-ZDR session store we would have to leave later.

## What would change the choice

- Volume stays under about 100 closes/month for a year, with no other Workers work, and the PKR 1,000/month saving starts to matter to the founder.
- Anthropic leaves beta, offers zero data retention, and a data region acceptable to our customers and their expert, and a customer requires Claude specifically.
- The OpenAI Agents SDK adds durable sessions, which would remove the main reason I rejected it.
- A fall in the Managed Agents session-hour rate (or a free tier) moves the crossover up.

On any switch, rerun the six tests and the five golden questions, and price the new job mix again. The spec and tests are foundation-neutral.

## Lessons I applied

- **32.3 The model is the biggest bill.** True in the book's example, but price it at your own token count: here the model is PKR 0.06 and the owner's 30-minute review (PKR 1,000) is the biggest controllable cost. The lesson sharpens the decision instead of settling it.
- **32.4 Price your own worker.** Step 13's PKR 250 per 1,000 tokens was replaced with the measured Groq rate. The memo is the corrected arithmetic.
- **32.7 When each foundation fits.** Managed Agents fits low volume and least operations; the open stack fits growth, model choice and ownership. We are building for the second, with a service-first start, so we choose the second and keep the door open.

## Limits

One read-only tool, five easy questions, made-up data, a free-tier model key, and a priced-not-built Managed Agents. The next steps add real work, more golden cases and the pilot's numbers; this memo is the argument I can defend today, not a promise about next year.
