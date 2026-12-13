# Sealed answer — case drill 4.13

**The serious flaw:** the eval that gated the release ran on the same 11 rows the lesson was learned from - a gate on its own training data cannot fail, so "11/11 pass" proved nothing, and the lesson (a global rule from one company's corrections) went to 100% of companies anyway. Held-out cases the lesson never saw, plus a canary on about one assignment in ten before full rollout, are the difference between a test and a rubber stamp; the same-model-family judge makes even that weaker.

**Why it matters:** the incident was structural, not bad luck: a universal rule built from local corrections (Company H's contract makes fuel a recharged Delivery Fee) with no company scope and no held-out evidence, shipped everywhere at once - so the blast radius was every company, and the rollback could not even say which companies ran v41 in the window (replaced in config, not a release settled by reconciliation).

**What she should do:** (1) gate on held-out cases the lesson never saw - no held-out set, no gate run; use a judge outside the worker's own model family where possible; (2) canary first: about 1/10 of assignments, compare accuracy and cost, then roll out - never straight to 100%; (3) scope lessons: facts that are client-specific (contract terms) belong in that company's records the worker can cite, not in a global lesson - the co-founder is right; (4) releases are immutable with a manifest that records which companies ran which version and when, so rollback is a decision with evidence, not a config edit; (5) her sentence "the process worked" is the real defect: a process whose gate cannot fail will eventually ship something that can.

**The harmless detail that looks suspicious:** "manifest written, tagged v41" - the artifact exists, but a manifest that no canary and no held-out gate feeds is paperwork, not safety.

**Where it rests:** step 43 (the worker that learns - gate on held-out cases only, the candidate waits for approval, nothing writes memory first) and step 44 (releases and typed tools - immutable release, manifest, canary), Key concepts of both.
