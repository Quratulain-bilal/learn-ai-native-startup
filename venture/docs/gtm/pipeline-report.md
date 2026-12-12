# Pipeline report (step 48, weekly)

**Runs on schedule:** `.github/workflows/pipeline-report.yml`, every Monday 08:30 UTC (and on demand), from `scripts/pipeline-report.mjs` - it reads the outreach tracker and prints aggregate counts only. No prospect details.

## This week's report (the run of 2026-12-10)

Pipeline by segment and stage:

| Segment | first-contact | replied | pilot-agreed | close-signed | paying |
| --- | --- | --- | --- | --- | --- |
| bookkeeper | 0 | 2 | 2 | 0 | 0 |
| shop-owner | 2 | 0 | 0 | 0 | 0 |

- The bookkeeper sector has 4 contacts: 2 replied, 2 pilot-agreed (one Deal A accepted in principle - a free reviewer seat and close work, no shop-count promise; one asked again by 2026-12-24).
- Two shop-owner contacts are new (from the bookkeeper's referrals).

CAC by channel, against step 41:

| Channel | CAC | How it is known |
| --- | --- | --- |
| Walk-in bazaar (step 41 baseline) | **$100 per pilot customer** | ASSUMED founder rate $10/hour; 20 hours; 2 pilots |
| Bookkeeper referral (step 41's chosen channel) | **pending** | Cash and founder hours for this channel are not tracked yet - not guessed |

## What the report does not say

- No revenue: no paying customer yet, so no CAC number for the bookkeeper channel and no "the channel works" claim.
- The pipeline stages come from the tracker's status column; a stage is only as true as the tracker.

## The weekly rhythm

1. Monday: the outreach cron drafts the batch (the product), this report counts the pipeline.
2. The founder approves every message before it is sent.
3. A row that appears twice without a decision is a bottleneck (the cadence rule) - it goes into the bottleneck map.
