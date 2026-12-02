# REVIEW: match.ts vs SPEC.md

Reviewed by: Annashah, against the step checklist.

## Checklist

| Check | Finding |
| --- | --- |
| Does the code do only what the spec says? | Yes. Amount (cents), date (±3 days), reference rule, ambiguity, empty list — nothing extra. |
| Did the developer change a test to make it pass? | No. `git diff` on `match.test.ts` after the failing-tests commit is empty; only `match.ts` is new. |
| Is any spec case untested? | No. All 11 SPEC cases have one test each. |
| Empty input? | `candidates: []` returns `no_match`, does not throw (case 9 passes). |
| Wrong type / invalid date? | **Mistake caught — see below.** |
| Anything I can't explain? | The `toCents` rounding: I can explain it — floats like 4250.00 can be 4250.0000000001 in binary; rounding to integer cents makes the comparison exact the way a bookkeeper means it. |

## The mistake I caught

**Invalid dates silently pass the date check.**

In `daysApart`, if either date string is garbage (e.g. `"not-a-date"`), `new Date(...).getTime()` returns `NaN`, `NaN > 3` is `false`, and the code **does not reject** the candidate — so a txn with a broken date can still be `matched` on amount alone. The spec says the date must be within three days; an unreadable date is not within three days.

**Decision (mine):** treat an unparseable date as `no_match` for that candidate, not as a silent pass. Fix is one guard; I am listing it here first as the review requires, then deciding to fix it.

## Verdict

Approve after the date-guard fix. Tests were not touched by the developer. Spec cases are all covered.
