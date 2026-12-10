# The 24 edge cases: a working munshi's review (2026-12-10)

An independent review by a working munshi (a small-shop bookkeeper) - the step the expert asked for before any rule is applied ("koi asli munshi dekhe"). No personal details are recorded here. The cases are in `venture/product/test/edge-cases/cases.ts`; this review confirms them, it does not change them.

## The verdict

**All 24 cases: "sahi".** Three carried a condition, and all three match the drafts already:

- Case 12 (cash deposit): "Naqd jama ki teen surtein hain (dukaan ki bikri, owner ka apna paisa, gaahak ne jama kiya), is liye pakka na ho to owner se poochein." - `cash-deposit-is-not-a-sale.md`.
- Case 14 (cheque): "Cash tab kam ho jab bank se paisa jaye, aur pending cheque alag dikhe." - `cheques-and-pending-payments.md`.
- Case 22 (a day with no sales): "Band din (jumma, chhutti) ko owner khud nishan lagaye, warna bhooli hui bikri aur band din mein farq nahi hota." - `close-checks.md`.

## The munshi's answers (their experience, not a rule)

- **No-receipt limit and count:** depends on the shop's size; there is no common amount - the owner sets the limit.
- **Asset threshold:** a kettle is not an asset, an AC is; the middle line is set by the owner and the accountant together.
- **Udhaar reminder:** 60 or 90 days both work; the owner picks by the kind of customer. No firm principle.
- **Cash/stock difference:** a small difference is normal; the owner sets the tolerance, but every difference is written, never hidden.
- **Closed days:** the owner marks them on the calendar; software never guesses Friday or a holiday.
- **The most common software mistake they see:** software deciding quietly - merging two entries into one, adjusting a difference by itself. The right behaviour is to ask the owner.

That last answer is the cross-cutting rule in `venture/ksor/drafts/ask-never-decide-silently.md`.
