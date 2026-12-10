# Spec template - the minimum before any code is written

Every feature gets this before Claude Code or Codex touches it. One page, in this order. Built from book lesson 33.2.

## 1. The problem

One paragraph: who has the problem, what they do today, and why that is bad enough to fix.

## 2. The user evidence

Which interview, pilot record or feedback item shows it - and which evidence rule the scope sets: for a customer-facing feature, at least one real person's need, never only the founder's idea. Say "no evidence yet - this is the founder's hypothesis" when that is the truth.

## 3. The done-when sentence

"Done when ____" - one sentence a person could check without reading the code. Example: "Done when an unpaid company gets no paid work through any tool, and a test proves it."

## 4. Failure cases

- What happens with wrong input (a malformed file, a missing month, a bad date)?
- What happens to someone who is not allowed to do it?
- What happens twice in a row (a retry, a duplicate)?
- What happens when a service is down or half-done?

Each failure case gets either a test or a written "accepted, because ____".

## 5. Tenant impact

- Which company's data does it read or write?
- Where does the company id come from (the signed-in user - never tool input, a document or the model)?
- Does a cross-tenant test cover it?
- Every step from 19 that changes the product needs this line: `Tenant isolation: ____`.

## 6. Cost impact

- Which new model calls, storage or process steps does it add?
- What does one use cost (micro-USD), and does it fit the plan?
- Is there a limit so one customer cannot spend unboundedly?

## 7. The approval

Who approved the spec (me), the date, and the decision-log entry if it changes a decision.
