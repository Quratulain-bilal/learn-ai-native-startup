# Case drill — 5.2 Compliance and Enterprise Readiness

A founder sells his AI claims-processing worker to a mid-size insurance broker. The buyer's procurement sends a security questionnaire. His answers (copied from his own site):

- "Data residency: EU (Frankfurt)" — true: his Neon branch and Worker are EU.
- "Subprocessors: see our public list" — the list (last updated 8 months ago) shows his cloud provider and model vendor A. In reality the worker also calls vendor B for document OCR (added last quarter) and vendor C for e-signatures (added last month). None are on the list; no DPAs are signed with B or C.
- "Retention: 30 days for document images" — his R2 bucket shows images from 11 months ago; the cleanup cron was written but never enabled in production config.
- "Right to deletion: on request" — deletion exists for the main tables; OCR output in vendor B's storage is not covered, and nobody has written down how to ask B to delete.
- "Certifications: SOC 2 in progress" — there is no auditor engaged; the answer came from a template.

The founder says: "Everyone inflates these forms; we'll fix it after the deal closes." His engineer notes the questionnaire itself is stored in the same ticket system the whole team can read.

**What is wrong, and what should the founder do?**

## My diagnosis (13 Dec 2026, my own words)

Core: five of six questionnaire answers describe a company he hasn't built yet - only residency is true; false answers in a buyer-relied document are misrepresentation, not inflation; missing DPAs with vendors B and C while they process personal data; retention cron written but never enabled (11 months of images vs a 30-day claim); deletion stops at vendor B with no written path; 'SOC 2 in progress' from a template with no auditor; the questionnaire readable by the whole team; the one true answer lends credibility to the other five.

Fixes: hold the questionnaire and tell the buyer it follows an internal check; audit every claim; sign DPAs with B and C and disclose them; enable the retention cron and verify with a real deletion, then answer with the real setting including how pre-existing old data was handled; write and test vendor B's deletion path end to end with a timeline; remove the SOC 2 line or engage an auditor and state true status; restrict questionnaire storage to the customer record; rule: change the product or change the answer, and honest gap with a date beats a false claim; living claims list (claim, evidence, owner, last checked).

## Comparison with the sealed answer (13 Dec 2026)

Line-by-line match; no design-level gap. My extras: holding the questionnaire with a buyer message, disclosing B and C proactively, handling the pre-existing 11-month data, honest deletion scope with timeline, 'in progress' being the easiest claim to verify (auditor name), living claims list. Sealed's sharper frames I missed at the top: 'not inflation, a false statement' broken into the first point, 11-vs-30 contrast in one line.
