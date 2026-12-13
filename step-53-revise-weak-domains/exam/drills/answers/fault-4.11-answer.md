# Fault drill answer — 4.11 Search with pgvector, Skills over MCP and Distribution

Sealed. Open only after writing `exam/drills/fault-4.11.md`.

## The fault I planted

`src/search/search.ts`, in `searchDocuments`: the customer hits are mapped without the `.filter((h) => h.score >= threshold)` step. The expert hits keep theirs; customer passages below the threshold are now cited as if they answered the question.

Branch: `drill/4.11` (one commit on top of main; never push, never merge).

## Why it is wrong (the objective it violates)

Search must abstain rather than guess: a hit below the threshold is not evidence, it is noise, and citing it makes the worker answer from a passage that does not really match. The threshold is the guard between "the documents answer this" and "they don't" — removing it turns every weak word overlap into a citation, and the abstention rate collapses. The worker then quotes an irrelevant line as if it were the answer, which for a bookkeeping worker is worse than saying "I don't know".

## The symptom given to the founder

`test/search/search.test.ts` fails: "abstains below the threshold with a plain message and an offer" — expected "abstain", received "cited". `test/search/retrieval.test.ts` also fails: abstention is below its target.

## How it is found

The failing tests name the rule (abstain below threshold); `git diff main` shows the removed filter in the customer-hits mapping. The fix: restore the filter so only hits with `score >= threshold` are cited.

## Rests on

Step 32 (search by meaning), Key concepts: abstain rather than guess, the threshold, citation with document and line; the tenant wall (`orgId` filter) is untouched and still passes.
