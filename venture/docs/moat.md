# The moat (step 45)

**The question: if a well-funded rival copied the product today, would our users stay?**

**Evidence for "yes":**

1. **The expert's judgment on hard cases** - the edge-case suite (`venture/product/test/edge-cases/`): 24 confirmed cases from the expert, each a situation generic software gets wrong, recorded and replayed in CI. Two runs with the admitted KSoR rules retrieved into the worker's context: the worker passes 18 and 17 of 24, the plain model 9 and 10 (without the KSoR the worker passed 4 - the judge is noisy, individual cases flip). The cases are the map; the remaining failures are the work. A copycat copies features, not the answers.
2. **The corrections** - every reviewer correction, with its reason, feeds the learning records (step 45 signal wiring, `submit_review`). A rival starts with zero corrections from these shops; our learning loop has them, and `learning-report.md` says honestly how few there are so far.
3. **The work customers built on us** - the close as the deliverable, the udhaar khata, the WhatsApp habit, the accountant's signing flow that starts from our event: `integration-audit.md` maps it. Leaving means redoing the month by hand.
4. **The governed door into their own system** - the QuickBooks Online adapter (contract-tested, per-company tokens, declared gaps) lets a customer keep their books where they are. Starting is easy; leaving means losing our audit trail beside their books.
5. **The economics** - review is the biggest cost ($4.80 per customer on demo rows, 276x the model line), so a rival cannot win by buying cheaper models; they need fewer corrections, which is exactly what the expert's rules and this shop's corrections give us: `unit-economics.md`.

**Evidence against "yes" (stated plainly):**

- Two pilots and one bookkeeper prospect: the switching cost is a claim from conversations, not measured churn.
- The product can be copied in its visible parts (WhatsApp, close, screens) in weeks; the expert's rules are few, and on the expert's own cases the worker passes 4 of 24 today.
- If a rival hired the same expert, the judgment advantage narrows to the cases only we have seen.

**The rival's plan, and what it can't touch:** a funded rival copies the tools, undercuts the price and hires a bookkeeper of its own. It beats our visible features and our speed. It cannot copy the corrections this shop already gave us, the cases our expert confirmed, or the signing habit woven into the accountant's month - unless customers leave, which is the question this page answers with evidence, not belief.

## Pivot triggers (from the Piggyback Protocol Pivot)

Each trigger is a measure with a threshold - **my thresholds, set by me** - where it stands today, and what I do when it crosses. Staying the expert-in-the-middle is a valid end state; the pivot is optional.

| Measure | Today | Threshold (set 2026-12-10) | On crossing |
| --- | --- | --- | --- |
| Share of revenue that depends on one incumbent (QuickBooks/Xero marketplace or a vendor's channel) | 0 of 2 pilots (no revenue yet) | **50%** | Review the pivot: diversify or own the channel |
| Direct-channel CAC against marketplace CAC | CAC $100 per pilot (founder walk-ins, assumed founder cost) | **Pivot when direct CAC <= marketplace CAC** | Move to direct |
| Cost of each adapter (build + keep passing contract tests) | 1 adapter, fake-vendor tested; sandbox run pending | **More than 40 hours per adapter, or a contract failure open over 2 weeks** | Reconsider which vendors to support |
| Domain coverage (confirmed edge cases per workflow) | 24 cases (munshi-confirmed), 0 expert-approved rules yet | **20 confirmed cases AND a majority fixed** | The moat is real enough to sell on |
| Incumbent pressure (a vendor ships our close for free, or closes its marketplace to us) | none recorded | **Any such event** | Review within a month |

**Do I pivot at all? Not yet** - stay the expert-in-the-middle while there are two pilots and no revenue; revisit when a threshold crosses. (Set by the founder, 2026-12-10.)

Honest note: the thresholds were set by the founder on 2026-12-10 after the AI co-founder proposed them; the measures and where each stands are filled from the repo's records.
