---
type: Document
title: "Close Checks: Cash, Stock and Incomplete Data"
description: "Cash and stock differences are shown and never adjusted without the owner's consent, and a close waits on data that is incomplete."
status: stable
generated:
  by: human:expert
  at: 2026-12-11T10:00:00Z
ksor:
  audience: [public]
  owner: human:expert
  approval:
    by: human:expert
    at: 2026-12-11T10:00:00Z

---

1. A cash or stock difference is shown, both numbers, and the owner is asked for the reason. It is **never adjusted without the owner's consent**; with consent, the adjustment is recorded with who accepted it. A difference is never hidden inside cash - it gets its own line.
2. "Incomplete data" is defined, not vague: a day with no sales recorded (and not marked as a closed day), a bank statement that is not complete for the month, or entries the worker knows are still missing. On incomplete data the close waits and says exactly what it is waiting for.
3. A day with no sales might be a closed day (Friday, a holiday). The **owner marks closed days themselves** - otherwise a forgotten sale and a closed day look the same.
4. The difference tolerance is set by the owner.

## Where it came from

- Edge cases `ec-close-1`, `ec-close-2` and `ec-close-3`. The expert's answers, translated: "Show the difference and ask the owner why." / "Write the difference and show it to the owner before the close." / "Stop the close until the data is complete."
- The expert's review (2026-12-10), translated: "Approved, and this is the most important rule. Add two things: the difference is not adjusted without the owner's consent, and define 'incomplete data' plainly - for example a day's sales missing, or a bank statement not complete." and "The owner marks closed days, or a forgotten sale and a closed day cannot be told apart. The owner sets the tolerance, and a difference is never quietly put into cash - it gets its own line."
- The expert's Urdu original: `venture/ksor/drafts/close-checks.md`.

## Open question for the expert

Whether a close may proceed with the owner's written acceptance of a difference.
