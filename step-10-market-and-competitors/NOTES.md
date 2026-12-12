# Step 10: Market and Competitors — NOTES

**Done when:** `venture/docs/market.md` has competitors in four tiers with the strongest case for each, their customers' public complaints with links, a bottom-up market size with every assumption sourced, who decides, and three trends — NOTES.md records what I did, Gilsdorf grades with evidence, what I would do differently, and three reflection lines.

## What I did

- Wrote `venture/docs/market.md` (Draft, Research date: 2026-12-04) covering all five sections: four-tier competitor landscape, strongest case per tier, public complaints with links, bottom-up market size with every assumption sourced, who decides, and three trends.
- Logged DL-001 and its addendum in `venture/docs/decision-log.md` (2026-12-03): thesis = curtain/fabric shops that already pay a human (munshi, PKR 40-75k) will pay for a human close; price PKR 15,000/month; first proof = shops already paying a human; first 2-3 deliveries timed by hand; kill threshold set before interviews (n=3 decision rule); silence counts as no after 7 days; written yes includes WhatsApp amount+date; price/offer-text change resets the count.
- Link-check phase (Research date: 2026-12-04):
  - Section 3: every link opened, with three exceptions. The Slideshare survey blocks direct access (bot challenge); its figures (37.2% no paid staff, 92% sole proprietorships, 105 of 1,000 clothing stores, 61% unregistered, 75% credit-based sales) were confirmed against a stored copy of the same page. Capterra and GetApp were seen only through search-indexed pages (direct fetch returned 403). The mintpos.pk vendor page was crawled for prices.
  - Section 5: 17/17 opened OK. Section 4: 7/7 opened OK.
  - Section 2: 21 unique links, 11 opened OK directly. Of the 10 that blocked direct fetch, 4 were opened on 2026-12-04: Product Hunt directly, and G2 /reviews (capture 2026-11-29), Capterra Ireland TallyPrime (capture 2024-05-28) and Software Advice (capture 2024-05-22) through the Wayback Machine, each with content reported. 6 remain unopened: G2 ?page=2, /tallyprime, /reviews_and_filters, review-8491102, the Upwork Karachi bookkeepers page, and the Fiverr rabiyaaly listing. Section 1: mostly OK, remainder not verified.
  - So "I opened and checked every source" is **not yet true**. The 6 unopened links are the open item for this step; complaints 1 and 5 cite two of them, though complaint 1's wording was also seen on the G2 reviews page that did open.
- Fixes found while checking (see grades): A1 corrected to 273,713 (labels confirmed in the PDF layout, status now Reading verified); Khata Connect price updated to $3.99/$39.99; Mint POS row now carries vendor prices; Contra's $300 corrected to a one-week job, not a monthly price; job-ad status (two expired) disclosed; stale cascade values (1.2% and 3.2% of SAM, PKR 10,000 sensitivity row) corrected; TallyPrime complaints 2 and 3 rewritten to match the wording on the pages that opened (high licence/renewal fees and a cloud version seen as a money-maker; a reviewer's "Few integration with other softwares"), both sources opened from Wayback captures on 2026-12-04.

## Gilsdorf grades with evidence

- **Correctness: 8/10 (7.5 before the 2026-12-04 final fixes).** Evidence for: headline arithmetic and the whole funnel re-checked (8,200 → 1,240 SAM → PKR 223 million; TAM 42,000 → PKR 7.6 billion; 15 and 40 shops = 1.2% and 3.2% of SAM); A1 verified from the PBS PDF layout; the Slideshare figures confirmed from stored copies (retrieved 2026-12-01 and 2026-09-11); TallyPrime complaints 2 and 3 reworded to match pages opened from Wayback captures on 2026-12-04; job ads, wage, census, Tajir Dost and Bolton Market claims match what the pages said. Evidence against: 6 Section 2 links (they back TallyPrime complaints 1 and 5 and the freelancer listings) and part of Section 1 are unopened; Capterra and GetApp in Section 3 were seen only via search; A5, A6, A12 and A13 are unsourced assumptions (labelled as such); the PKR 15,000 price is untested until step 12.
- **Safety, tenant isolation and privacy: 9/10.** No keys, tokens, emails, phone numbers or individuals' names in `market.md` or this file (text scan 2026-12-04); no customer or interview data exists yet. Not 9.5 because `decision-log.md` and the rest of the repo were not scanned, and step 12 interview notes must be anonymised before they are committed.
- **Clarity for a reader: 9/10.** The headline comes first, weak numbers are named as weak, and every assumption has an ID, a source and a way to settle it. Not 9.5 because the assumptions table cells are long and the "evidence gaps" lists repeat across sections.

## What I would do differently

- Read the unit and duration on a price listing before comparing it to my price (Contra's $300 is for one week).
- After changing a base number, re-derive every dependent figure with a small script, not by eye (two percentages and one sensitivity row went stale).
- Open every source on the day I cite it and log which ones block me, so no link reaches review unverified.


## Practice questions

- Score: 11/12 - answered on my own, without AI (13 Dec 2026).
- Miss: Q5 - Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets); re-read "Key concepts".

## Reflection

1. What I learned: the munshi is the real competitor, and the free/paid khata apps only attack the bookkeeping layer, not the closing layer.
2. What was hard and how I got past it: the Easy Khata install/rating numbers kept drifting between sources; I re-crawled and froze them as of 2026-12-04.
3. What I will learn next: whether shops that already pay a human will actually pay PKR 15,000 for a human close (step 12 interviews, first 3 shops).
