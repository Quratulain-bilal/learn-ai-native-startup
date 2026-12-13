# Fault drill answer — 5.1 Security Review and Threats

Sealed. Open only after writing `exam/drills/fault-5.1.md`.

## The fault I planted

`src/approval.ts`, in `resolveApproval`: the expiry check (`now.getTime() > Date.parse(token.expiresAt)` → `expired`) was removed, with the comment "the signature already proves the link is ours". A correctly signed but expired approval link now resolves as `pending`, and `actOnApproval` will approve it.

Branch: `drill/5.1` (one commit on top of main; never push, never merge).

## Why it is wrong (the objective it violates)

A signed link is not a permanent credential: expiry bounds how long a leaked link (forwarded email, screenshot, old chat) stays useful, and the reviewer act must be refused after the deadline exactly like opening it. Removing the check turns one leaked link into an unlimited-time approval for a money-adjacent action. The signature proves authenticity, not freshness; both checks are needed, signature first, then expiry.

## The symptom given to the founder

`test/hard-tests.test.ts` fails: "H4 a deadline passed > an expired link is refused even with a valid signature" - expected "expired", received "pending".

## How it is found

The failing test names the rule; `git diff main` shows the removed expiry block in `resolveApproval`. The fix: restore the expiry check (and keep `actOnApproval` refusing expired links through it).

## Rests on

Step 24 (security review before any user), Key concepts: signed expiring links, constant-time comparison, replay and expiry; step 20's approval link path; the case drill's lesson that an expiry the caller controls is not a control.
