# Case drill — 4.6 The Three Governed Records

A founder runs a maintenance-scheduling AI worker for small clinics (reminders, service logs, parts records). During a demo, the buyer asks how the worker knows which rules it may apply when it schedules a technician. The founder opens his architecture notes:

- **KSoR:** the maintenance manager approves a rule pack (e.g. "no visit booked without a confirmed address"); the worker's system prompt embeds the pack's current text and is regenerated every morning from a config file in the repo.
- **SSoR:** each scheduling decision is a row in a `case_records` table: the claim, the decision, who decided (the worker or the human), and a timestamp. Rows are updated in place when a correction comes in, so the table always shows the latest truth.
- **DSoR:** the worker calls the clinic's own scheduling system through one port with an adapter; the tool reads the port directly with a service key that has access to all clinics' calendars, and the worker passes the clinic id in its request.

The founder says: "Rules are versioned in git, corrections are clean because we overwrite, and the calendar access is one key so it's simple to audit - one log for everything."

One of his engineers recently changed a config line on a Friday, and by Monday three clinics had visits booked without confirmed addresses; the config diff shows the change, but nothing shows which rule version each of the six bookings actually ran under, because the morning regeneration overwrote the previous text.

**What is wrong, and what should the founder do?**

## My diagnosis (13 Dec 2026, my own words)

Core: git diff says what changed in the file, not which rule a booking ran on; the KSoR is an overwritten config, not a record; in-place SSoR updates destroy history; the DSoR's single all-clinics key plus a model-passed clinic id is cross-tenant risk.

Compared with the sealed answer: same root. My gap is the central principle - every decision must cite document + version, and the worker must read the admitted record at decision time ('regenerate nothing over a live rule'); I kept prompt-embedding and stored prompt text per version, which is a workaround, not the design. My priority was flat across the three records; the sealed answer correctly roots Monday's incident in KSoR.

My points the sealed answer did not take up: hard rules enforced in the adapter so a config line cannot break them (my most practical fix), incident containment with reconstructed versions labelled inference not proof, telling the buyer the honest no plus fix and date, and 'one log for everything' really being three questions joined.

If I write it again, first line: KSoR is not an overwritten config but a versioned admitted record that every decision cites, read at decision time; without that link the other two fixes stay half-done.
