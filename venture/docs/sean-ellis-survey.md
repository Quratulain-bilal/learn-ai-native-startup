# Sean Ellis survey — Ledger Desk

**Ready:** 8 December 2026 (step 25) — before any user. Answers will start after the first real customers (step 26+).

## When it is sent

- **After a customer's second completed job** (second signed close, or second full-service month) — not after sign-up, not after the first close. One close can be a fluke; the second is when they know the product.
- One survey per shop, from the person who signs off the close (owner or reviewer).
- Never during an active close week; send in the quiet days after sign-off.

## The questions

### Main question (the Sean Ellis test)

> **How would you feel if you could no longer use Ledger Desk?**
>
> - Very disappointed
> - Somewhat disappointed
> - Not disappointed
> - No longer use it

**Bar:** ≥ 40% "very disappointed" across respondents is the common signal of product-market fit. Below that, we do not claim PMF — we dig into the "somewhat" and "not" answers.

### Follow-up 1 — main benefit

> **What is the main benefit you get from Ledger Desk?**

Open text. We look for the benefit *we* intended (time back, clean close, trust in the numbers) vs something incidental (it was free, a friend set it up).

### Follow-up 2 — alternative

> **What would you use if Ledger Desk were gone?**

Open text. The answer tells us who we actually compete with (munshi, Excel, nothing, another app) — and whether the alternative is weak (our Gate 2 question) or a paid human we must beat.

### Optional — referral (metrics.md §5)

> **How did you hear about Ledger Desk?**

Open text. Stored only to count *qualified* referrals (an existing activated shop named as the source). Never coach an answer.

## How answers are stored

| Rule | Why |
| --- | --- |
| **No names, phone numbers, emails or addresses** in the survey record | `privacy-notice.md`; academy evidence rules |
| Shop identified only by the opaque `company_id` already in the product | Links to usage rows without personal details |
| Answers in a `survey_responses` table: `company_id`, `sent_at`, `answered_at`, `main`, `benefit`, `alternative`, `heard` (all text) | One row per shop; re-sends overwrite with a new `sent_at` |
| Free text reviewed for accidental personal details before any share or commit | Interviews and surveys never put a real person's details in the repo |
| Raw export lives outside the repo if it ever contains a phone number by mistake | Repo stays clean; delete from the fork |

## Scoring (for step 27)

```
very_disappointed / answered_total = signal
```

- **≥ 0.40** and n ≥ 5 answered: PMF signal on the main question (still not proof — look at retention and revenue too).
- **< 0.40**: not PMF. Read follow-up 1 and 2 for *why*.
- n < 5: report the number, do not claim a bar was met.

## What we will not do

- Send the survey before the second completed job (contaminates the answer).
- Count "somewhat disappointed" as a pass.
- Put a respondent's words with their name into any document, screenshot or commit.
- Change the 40% bar after seeing answers (`metrics.md` freeze rule).
