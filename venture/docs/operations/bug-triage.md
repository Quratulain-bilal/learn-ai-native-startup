# Bug triage - from a report to a severity, owner and response time

A decision tree, applied by rule, not by mood. The order matters: the first question is always the same.

## The tree

```
A report arrives
|
+-- 1. Does it touch another company's data, memory or lessons,
|       or could it?  (a leak, or a path that might leak)
|       -> P0 - SECURITY. Stop everything.
|          Owner: founder (decides), AI (fixes, tests first)
|          Respond: within 1 hour; fix or contain the same day
|
+-- 2. Is money or books wrong, or can a close be approved wrongly?
|       (a wrong total, a lost entry, an approval without a code)
|       -> P1 - CORRECTNESS
|          Owner: AI fixes with a test; founder reviews
|          Respond: same day; the affected company is told
|
+-- 3. Is a paid customer blocked from doing work they paid for,
|       or is the product down?
|       -> P1 - AVAILABILITY
|          Owner: founder (decision), AI (fix)
|          Respond: same day; status page if it lasts over an hour
|
+-- 4. Is the result confusing or ugly but usable?
|       -> P2 - QUALITY
|          Owner: AI, in the sprint
|          Respond: this week
|
+-- 5. A wish, not a bug?
|       -> P3 - FEATURE REQUEST
|          Goes to planning, needs a spec before code
```

## The rules

- **A cross-tenant leak is always P0**, whatever else it looks like, and it is never "probably fine".
- Severity is decided by the consequence, not by who reported it.
- Every P0 and P1 gets a written record: what happened, the test that proves the fix, and what stops it recurring.
- Anything that could be P0 or P1 is treated as P0 until checked ("fail closed").
- No bug is closed without its test (or a written acceptance with a reason and a date).
