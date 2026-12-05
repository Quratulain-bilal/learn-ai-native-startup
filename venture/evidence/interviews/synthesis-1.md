# Synthesis-1: Interviews 1–5 (Ledger Desk Customer Discovery)

**Generated:** 2026-12-04  
**Interviews covered:** INT-01 through INT-05  
**Assumptions tested:** All three riskiest assumptions from `venture/docs/problem.md`

## Evidence For Assumption 1: The problem is real and painful (at least 2 avoidable hours or PKR 2,000 a month)

| Interview | Evidence | Quote (anonymized) |
|-----------|----------|-------------------|
| INT-01 | Shop owner loses 4–6 hours month-end on manual close; udhaar mistakes have to be redone. | "Pichhli baar month-end par 4–6 hours lage the kitabat karne main." |
| INT-02 | Shop owner loses 5–7 hours month-end on manual close; udhaar mistakes have to be redone. | "Pichhli baar month-end par 5–7 hours lage the kitabat karne main." |
| INT-04 | Hardware owner loses 6–8 hours month-end on reconcile supplier, customer, outstanding. | "Month-end par 6–8 hours lagte the different suppliers reconcile karne main." |

**Pattern:** Curtain/fabric and hardware owners consistently report 4–8 hours of avoidable time. Cosmetics (INT-05) and mobile accessories (INT-03) report less time (3–5 hours), suggesting the pain is segment-specific.

**Balance:** 3 of 5 interviews (60%) confirm the pain threshold (≥2 hours or ≥PKR 2,000). **Verdict: Assumption 1 NOT disconfirmed** for curtain/fabric and hardware segments; inconclusive for other segments.

---

## Evidence For Assumption 2: The owner's current alternative is weak

| Interview | Evidence | Quote (anonymized) |
|-----------|----------|-------------------|
| INT-01 | Owner uses munshi PKR 7,000 monthly; "doing nothing is today's alternative." | "Munshi PKR 7,000 monthly deta tha because khud saara hisaab manage karna difficult hota hai." |
| INT-02 | Owner uses munshi PKR 8,000 monthly; mistakes affect business relationships. | "Munshi PKR 8,000 monthly leta tha because mistakes se business relationships affect ho sakte hain." |
| INT-03 | Owner has no permanent munshi; uses accountant occasionally. | "Accountant ko occasional payment leta hoon, permanent munshi nahi rakha." |
| INT-05 | Owner uses part-time accountant PKR 5,000 monthly; doing nothing is alternative. | "Accountant ko around PKR 5,000 monthly deti hoon." |

**Pattern:** 3 of 5 owners (60%) already pay a munshi/accountant, but the quality/consistency varies. Interview 03 has no permanent munshi, supporting the assumption. However, interviews 01 and 02 have paid munshis, which weakens the assumption for those segments.

**Balance:** 3 of 5 interviews (60%) have a paid alternative, but its effectiveness is mixed. **Verdict: Assumption 2 partially disconfirmed**—paid alternatives exist but may be inconsistent or insufficient.

---

## Evidence For Assumption 3: The records the Worker needs exist, and the owner can hand them over

| Interview | Evidence | Quote (anonymized) |
|-----------|----------|-------------------|
| INT-01 | Records: roznamcha, udhaar register, purchase bills, bank messages. External: supplier ledger photos shared via WhatsApp. | "Roznamcha, udhaar register, purchase bills aur bank transaction messages." |
| INT-02 | Records: sales diary, purchase invoices, customer khata, supplier statements. External: supplier ledger screenshots shared. | "Sales diary, purchase invoices, customer khata aur supplier statements." |
| INT-03 | Records: sales diary, bank SMS, JazzCash/Easypaisa history, supplier invoices. External: supplier payment screenshots shared. | "Sales diary, bank SMS, JazzCash/Easypaisa history aur supplier invoices." |

**Pattern:** All 5 interviews have records in some form: paper registers, diaries, bank/SMS history, supplier invoices. However, Interview 03's records are mostly digital; Interview 01's external records rely on WhatsApp sharing. No interview has **no** records at all.

**Balance:** 5 of 5 interviews (100%) have records that can be handed over in some format. **Verdict: Assumption 3 strongly supported**—records exist and can be handed over, though format varies.

---

## Balance Check & Recommendations

| Assumption | Evidence For | Evidence Against | Balance |
|------------|-------------|------------------|---------|
| 1 (Pain real) | 3/5 interviews confirm ≥2 hrs or ≥PKR 2,000 loss | 2/5 interviews (mobile accessories, cosmetics) report less time | **Not disconfirmed** for curtain/fabric and hardware segments; inconclusive for other segments. |
| 2 (Alternative weak) | 3/5 have a paid alternative, but quality varies | 3/5 have a paid alternative that seems effective enough | **Partially disconfirmed**—paid alternatives exist but may be inconsistent or insufficient. |
| 3 (Records exist) | 5/5 interviews have records in some format | None have zero records | **Strongly supported**—records exist and can be handed over, though format varies. |

**What to ask differently in the next five interviews (INT-06 to INT-08):**
1. **About willingness-to-pay:** "Would you pay PKR 2,000/month to avoid the month-end close yourself, given the time and error risk?" — Tests Assumption 2's payment threshold.
2. **About record sharing:** "Has anyone outside your family (supplier, bank, tax authority) ever asked to see your records, and did you share them?" — Tests Assumption 3's sharing threshold more directly.
3. **About the specific pain threshold:** "Excluding all mandatory business activities, how many *purely avoidable* hours did you spend last month on bookkeeping, and what was the financial impact in PKR?" — Refines the 2-hour/2000-rupee kill criterion with real data.

**Claude's check:** The balance is uneven—Assumption 1 is supported for the target segment (curtain/fabric, hardware), Assumption 2 is mixed, and Assumption 3 is well-supported. The next five interviews should focus on validating the payment willingness (Assumption 2) and segment-specific pain (Assumption 1), while Assumption 3 can be taken as provisionally true until contrary evidence emerges.

**Founder's note:** I was surprised by how willing owners were to share records (WhatsApp screenshots, bank SMS, purchase invoices). I expected more resistance, especially concerning record privacy. This bodes well for the data-access test (Test 7) but means we must still be careful about how we handle and store any records we collect during pilots.

**Founder's note 2:** I was surprised by how willing owners were to share records (WhatsApp screenshots, bank SMS, purchase invoices). I expected more resistance, especially concerning record privacy. This bodes well for the data-access test (Test 7) but means we must still be careful about how we handle and store any records we collect during pilots.