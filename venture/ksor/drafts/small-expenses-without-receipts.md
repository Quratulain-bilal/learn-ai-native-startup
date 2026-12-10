# DRAFT - small expenses without a receipt

**Status: DRAFT - not admitted.** This document is a proposal from the step 44 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 44 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-expense-4` - "Rickshaw aur chai ka kharcha, parchi koi nahi." Expert: *"Chhote kharche bina parchi ke likhna, magar \"bina parchi\" ka nishan lagana."* Generic software refuses the entry when there is no receipt.

**Expert's advice (2026-12-10) - advice, not approval:** *"Badal dein. Owner khud ek hadd tay kare (maslan ek kharche ki), aur mahine ke aakhir mein bina parchi ka kul kharcha alag dikhe. Tax mein aise kharche kitne maane jate hain, yeh apne accountant se poochein."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: badlein. Pehle se koi default hadd mat rakhein, owner shuru mein khud tay kare. Jab tak hadd tay na ho, kharcha likha jaye magar report mein saaf dikhe ke \"hadd abhi tay nahi\". Hadd se bara kharcha bina parchi ke aaye to worker poochay, rokay nahi. Tax ka asar draft mein na likhein, sirf \"accountant batayega\"."*

**The proposed working rule (after that advice):** a small expense without a receipt is recorded with a "no receipt" marker. There is **no default limit**: the owner sets the limit at the start. Until it is set, the expense is recorded and the report says plainly "limit not set". An expense without a receipt above the limit: the worker **asks, it never blocks**. The month-end report shows the total spent without receipts as its own line. The worker never marks such an entry as evidenced.

**Open questions for the expert:** how the report shows "limit not set", and the exact question the worker asks when an amount is over the limit. Tax treatment is for the accountant, as the expert said - the draft states no tax effect.
