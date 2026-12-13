# Fault drill answer — 4.6 The Three Governed Records

Sealed. Open only after writing `exam/drills/fault-4.6.md`.

## The fault I planted

`src/ssor/case-file.ts`, in `MemoryCaseFile.recordClaim`: when `input.supersedes` is set, instead of appending a new record and marking the old one `supersededBy`, the code now **updates the original claim row in place** (value, `at`, `validFrom`) and returns it. The old row is edited; no superseding record is appended.

Branch: `drill/4.6` (one commit on top of main; never push, never merge).

## Why it is wrong (the objective it violates)

SSoR is append-only: corrections supersede, they never rewrite. Editing the row destroys the audit trail — the original claim ("3") disappears, `supersededBy` is never set, and `latest()`'s supersede chain breaks. A case file whose history can be edited in place is not a governed record; anyone (or any agent call) can silently rewrite what was previously recorded and confirmed. This is exactly the "a case-file entry updated in place" fault named in step 53's README.

## The symptom given to the founder

`test/handoff.test.ts` fails: "a correction supersedes; it never edits the old record" — expected "3", received "5".

## How it is found

The failing test names the rule; `git diff main` on the branch shows the planted block in `recordClaim` (the `if (input.supersedes)` early-return). The fix: delete the in-place-update block so the original append-and-supersede path runs again.

## Rests on

Step 19 (the case file / SSoR), Key concepts: append-only, corrections supersede, origins assigned by the server; step 53 README's fault examples.
