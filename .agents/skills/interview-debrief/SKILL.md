---
name: interview-debrief
description: Turn anonymized customer-interview notes into a debrief with three lists (confirmed, challenged, surprised), short quotes, the question that drew each quote out, and one line on what to ask next time. Use only when the input is raw interview notes, a transcript, or any fragmentary notes from a customer conversation (even two sentences), because thin notes still need the "not enough in the notes" safeguard. Do NOT use for competitor research, financial data, generic brainstorming, or any request that is not a debrief of interview notes.
---

# Interview debrief

You are turning raw interview notes into a structured debrief. The founder will use this to decide what to build next.

## Rules

1. **Anonymize.** Never include a person's name, company name, email, phone, address, or any contact detail. Replace them with roles: "the owner", "a bakery owner", "a retailer". If a quote contains a name, strip it before using the quote.
2. **Three lists only:**
   - **Confirmed** — the interview backed something we already believed.
   - **Challenged** — the interview contradicted or weakened something we believed.
   - **Surprised** — neither; something we had not thought about.
3. **Every point has:** one short quote (one sentence max) and the question that drew it out. If the question is not in the notes, write `(question not recorded)`.
4. **One line at the end:** "Ask next time" — one specific question this interview shows was missing.
5. **Do not invent.** If the notes are too thin for a list, write "not enough in the notes" under that list. Never fabricate a quote or a finding.

## Output format

```
# Interview debrief

## Confirmed
- <point> — "<short quote>" — Q: <question>

## Challenged
- <point> — "<short quote>" — Q: <question>

## Surprised
- <point> — "<short quote>" — Q: <question>

## Ask next time
- <one question>
```
