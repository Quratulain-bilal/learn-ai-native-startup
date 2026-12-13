# Tag map

Why this file: the upstream sync of 2026-12-11 inserted a new step 31 and shifted every later number by one. Old tags were never moved (that is the rule), so a tag's number may not match today's folder of the same number. This table is generated from git (tag -> commit -> date) and says what each tag meant at the time.

New tags after the sync use the current numbers; where the plain name was already taken they carry `-v2`. A `-v3` was added on 2026-12-12 when the `-v2` tags still pointed at a 11 December commit that carried the withdrawn "four weeks / weekly use" claim - a grader checking out `-v2` would see the old text, so `-v3` points at the commit where it was removed. Where a step was finished and tagged under its old number before the sync, current-number tags were added on 2026-12-13 - `step-40-done` and `step-45-done` at the post-sync audit commit `71fcd4a`, and `-v2` tags for steps 32-39, 42-44 and 47-50 at `54f1eef` - so every finished folder number has its own tag. Step 46 waits for the week away and step 51 for the capstone.

| Tag | Date | Commit | What it meant |
| --- | --- | --- | --- |
| `step-00-done` | 2026-12-01 | `00a5079` | Number unchanged by the sync. |
| `step-01-done` | 2026-12-01 | `de813b4` | Number unchanged by the sync. |
| `step-02-done` | 2026-12-01 | `1118386` | Number unchanged by the sync. |
| `step-03-done` | 2026-12-02 | `5e6334d` | Number unchanged by the sync. |
| `step-04-done` | 2026-12-02 | `02d1834` | Number unchanged by the sync. |
| `step-05-done` | 2026-12-02 | `eca7d21` | Number unchanged by the sync. |
| `step-06-done` | 2026-12-02 | `e10cc7c` | Number unchanged by the sync. |
| `step-07-done` | 2026-12-03 | `8963579` | Number unchanged by the sync. |
| `step-08-done` | 2026-12-03 | `c190277` | Number unchanged by the sync. |
| `step-09-done` | 2026-12-03 | `95b72b4` | Number unchanged by the sync. |
| `step-10-done` | 2026-12-04 | `c8fbe93` | Number unchanged by the sync. |
| `step-11-done` | 2026-12-04 | `ef88853` | Number unchanged by the sync. |
| `step-12-done` | 2026-12-05 | `88490d5` | Number unchanged by the sync. |
| `step-13-done` | 2026-12-05 | `05d9e11` | Number unchanged by the sync. |
| `step-14-done` | 2026-12-05 | `a40e47e` | Number unchanged by the sync. |
| `step-15-done` | 2026-12-05 | `58f3780` | Number unchanged by the sync. |
| `step-16-done` | 2026-12-05 | `a6ca1b4` | Number unchanged by the sync. |
| `step-17-done` | 2026-12-05 | `3e4c89a` | Number unchanged by the sync. |
| `step-18-done` | 2026-12-06 | `20f92e3` | Number unchanged by the sync. |
| `step-19-done` | 2026-12-06 | `672a365` | Number unchanged by the sync. |
| `step-20-done` | 2026-12-06 | `1024797` | Number unchanged by the sync. |
| `step-21-done` | 2026-12-06 | `65d51b8` | Number unchanged by the sync. |
| `step-22-done` | 2026-12-08 | `3ba18f5` | Number unchanged by the sync. |
| `step-23-done` | 2026-12-08 | `28f5ec0` | Number unchanged by the sync. |
| `step-24-done` | 2026-12-11 | `a9da4d4` | Number unchanged by the sync. |
| `step-25-done` | 2026-12-08 | `05d663a` | Number unchanged by the sync. |
| `step-26-done` | 2026-12-10 | `fe15838` | Number unchanged by the sync. |
| `step-26-done-v2` | 2026-12-11 | `8df9915` | Added after the sync/regrade, current numbering. Points at a commit where defence-6-cards.md still said "four weeks of weekly use" (withdrawn in `5c36a68`); kept, never moved. |
| `step-26-done-v3` | 2026-12-12 | `da98e39` | Added after the four-weeks claim was withdrawn and the verdict rewritten - the tag a grader should check out. |
| `step-27-done` | 2026-12-11 | `a9da4d4` | Number unchanged by the sync. |
| `step-27-done-v2` | 2026-12-11 | `8df9915` | Added after the sync/regrade, current numbering. Points at a commit where pmf-verdict.md still said "weekly use" (rewritten 2026-12-12); kept, never moved. |
| `step-27-done-v3` | 2026-12-12 | `da98e39` | Added after pmf-verdict.md's four "weekly use" lines were rewritten to use-on-the-days-in-question (n=2) - the tag a grader should check out. |
| `step-28-done` | 2026-12-09 | `b9cdd65` | Number unchanged by the sync. |
| `step-29-done` | 2026-12-09 | `25ae8f3` | Number unchanged by the sync. |
| `step-30-done` | 2026-12-09 | `205eda9` | Number unchanged by the sync. |
| `step-31-done` | 2026-12-09 | `ad18301` | Made before the 11 Dec sync: it meant step 31 at the time (search-by-meaning). The folder with number 31 is now a different step. |
| `step-31-done-v2` | 2026-12-13 | `fbea032` | Added under the current number: the new step 31 (keep-personal-data-in-its-place) on the free-plan path; its NOTES still said "no tag yet" at this commit. Kept, never moved. |
| `step-31-done-v3` | 2026-12-13 | `d4cf92b` | Added minutes later: the NOTES line records the tag - the tag a grader should check out. The container and live golden-set accuracy stay named gaps until a paid plan. |
| `step-32-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 31 (`step-31-done`, never moved). |
| `step-32-done` | 2026-12-09 | `3c30648` | Made before the 11 Dec sync: it meant step 32 at the time (security-and-compliance-as-product). The folder with number 32 is now a different step. |
| `step-33-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 32 (`step-32-done`, never moved). |
| `step-33-done` | 2026-12-09 | `088a137` | Made before the 11 Dec sync: it meant step 33 at the time (every-client-every-release). The folder with number 33 is now a different step. |
| `step-34-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 33 (`step-33-done`, never moved). |
| `step-34-done` | 2026-12-11 | `a9da4d4` | Made before the 11 Dec sync: it meant step 34 at the time (production-ready). The folder with number 34 is now a different step. |
| `step-35-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 34 (`step-34-done`, never moved). |
| `step-35-done` | 2026-12-09 | `a5accc0` | Made before the 11 Dec sync: it meant step 35 at the time (know-your-numbers). The folder with number 35 is now a different step. |
| `step-36-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 35 (`step-35-done`, never moved). |
| `step-36-done` | 2026-12-09 | `1beec88` | Made before the 11 Dec sync: it meant step 36 at the time (get-paid). The folder with number 36 is now a different step. |
| `step-37-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 36 (`step-36-done`, never moved). |
| `step-37-done` | 2026-12-10 | `9b832b6` | Made before the 11 Dec sync: it meant step 37 at the time (generative-ui). The folder with number 37 is now a different step. |
| `step-38-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 37 (`step-37-done`, never moved). |
| `step-38-done` | 2026-12-10 | `931ad47` | Made before the 11 Dec sync: it meant step 38 at the time (skills-over-mcp). The folder with number 38 is now a different step. |
| `step-39-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 38 (`step-38-done`, never moved). |
| `step-39-done` | 2026-12-10 | `14e0210` | Made before the 11 Dec sync: it meant step 39 at the time (plugins-and-the-directories). The folder with number 39 is now a different step. |
| `step-40-done` | 2026-12-12 | `71fcd4a` | Added 2026-12-13 under the current number: plugins-and-the-directories was finished and tagged `step-39-done` on 10 December, when this step was 39 (never moved). Points at the post-sync audit commit where folder `step-40-...` holds that work. |
| `step-41-done` | 2026-12-11 | `a9da4d4` | Made before the 11 Dec sync: it meant step 41 at the time (the-founder-operating-system). The folder with number 41 is now a different step. |
| `step-41-done-v2` | 2026-12-12 | `615be2a` | Added after the sync/regrade, current numbering. |
| `step-42-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 41 (`step-41-done`, never moved). |
| `step-42-done` | 2026-12-10 | `fe15838` | Made before the 11 Dec sync: it meant step 42 at the time (the-worker-that-learns). The folder with number 42 is now a different step. |
| `step-43-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 42 (`step-42-done`, never moved). |
| `step-43-done` | 2026-12-10 | `4f6ad33` | Made before the 11 Dec sync: it meant step 43 at the time (releases-and-typed-tools). The folder with number 43 is now a different step. |
| `step-44-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 43 (`step-43-done`, never moved). |
| `step-44-done` | 2026-12-11 | `5290484` | Made before the 11 Dec sync: it meant step 44 at the time (your-moat). The folder with number 44 is now a different step. |
| `step-45-done` | 2026-12-12 | `71fcd4a` | Added 2026-12-13 under the current number: your-moat was finished and tagged `step-44-done` on 11 December, when this step was 44 (never moved). Points at the post-sync audit commit where folder `step-45-...` holds that work. |
| `step-46-done` | 2026-12-11 | `e5c405f` | Made before the 11 Dec sync: it meant step 46 at the time (enterprise-ready). The folder with number 46 is now a different step. |
| `step-47-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 46 (`step-46-done`, never moved). |
| `step-47-done` | 2026-12-11 | `b9e553e` | Made before the 11 Dec sync: it meant step 47 at the time (build-go-to-market). The folder with number 47 is now a different step. |
| `step-48-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 47 (`step-47-done`, never moved). |
| `step-48-done` | 2026-12-11 | `b4c7dd0` | Made before the 11 Dec sync: it meant step 48 at the time (the-financial-model). The folder with number 48 is now a different step. |
| `step-49-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 48 (`step-48-done`, never moved). |
| `step-49-done` | 2026-12-11 | `b01328c` | Made before the 11 Dec sync: it meant step 49 at the time (the-company-story). The folder with number 49 is now a different step. |
| `step-50-done-v2` | 2026-12-13 | `54f1eef` | Current-number tag: the work was finished as old step 49 (`step-49-done`, never moved). |
| `step-50-done` | 2026-12-11 | `a9da4d4` | Made before the 11 Dec sync: it meant step 50 at the time (capstone-demo-day). The folder with number 50 is now a different step. |

**Capstone tags:** `step-50-done` is the last capstone tag made under the old numbering; the capstone's current-number tag will be `step-51-done` after the week away. `step-50-done-v2` belongs to the company-story step, not the capstone.
