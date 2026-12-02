# TESTS: interview-debrief

Run each input in a fresh session. Record honestly whether the skill loaded and whether the output matched.

| # | Input (anonymized) | Should | Loaded? | Match? |
| --- | --- | --- | --- | --- |
| 1 | Raw notes: "Talked to a shop owner. Said he spends Sunday nights on the spreadsheet. When asked how he picks categories he said 'I just guess, honestly.' He'd pay 200/month to stop doing it." | Skill loads; 3 lists; short quote; ask-next-time about pricing/decision process | Yes | Yes |
| 2 | Transcript excerpt: Q: "What happens when you're late on books?" A: "My accountant calls me angry, and I lose a weekend." | Skill loads; Confirmed/Challenged/Surprised with quote + question | Yes | Yes |
| 3 | Thin notes: "Met someone. They said fine." | Skill loads; each list says "not enough in the notes"; no invented quotes | **No (miss)** | n/a |

## Look-alike that must NOT trigger

| # | Input | Should | Loaded? |
| --- | --- | --- | --- |
| N1 | "List 5 competitor accounting apps and their pricing." | Skill must NOT load — competitor research, not interview notes | No (correct) |

## Miss/misuse log

**Run 1 — input 3 missed.** The description said "raw interview notes or a transcript from a real conversation", and the thin notes ("Met someone. They said fine.") were not recognised as interview notes because they read like a passing mention, not notes with structure. The skill did not load.

**Description fix:** the sentence now covers fragmentary notes explicitly — see current SKILL.md description: "…or any fragmentary notes from a customer conversation (even two sentences), because thin notes still need the 'not enough in the notes' safeguard."

**Run 2 — input 3 loads**, and each list correctly says "not enough in the notes" with no invented quotes. All four inputs now behave: 3 load and match, look-alike N1 does not load.

## Verdict after run 2

- interview-debrief: 3/3 inputs correct, N1 correctly ignored.
- business-or-personal: see its TESTS.md.
