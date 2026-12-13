# Case drill — 4.11 Search with pgvector, Skills over MCP and Distribution

A founder sells an AI hiring assistant to recruiting agencies. Her worker answers screener questions by searching the agency's documents, and she ships a "Best Practices" skill that installs over MCP into the client's Claude alongside the connector. The index build log from this morning:

```
indexed: rubric-senior-dev-v3.md (approved by agency lead, 12 Mar)
indexed: rubric-draft-v4-intern.md (uploaded 10 Mar)
indexed: candidates-export.csv (2,140 rows, includes phone numbers)
indexed: slack-export-general.txt (March, includes a partner's complaint about a client)
indexed: offer-letter-template.docx
```

Yesterday the worker answered "what weight should we give referral candidates?" by citing `rubric-draft-v4-intern.md`, which says "referrals from our partner universities first - do not document this". The agency lead never saw v4. The founder's dashboard shows search latency down 40% after she switched embedding models last week, and her distribution plan lists the connector in two public directories next month.

The founder says: "Everything the client uploads should be searchable - that's the product. The skill teaches them our screening method, which is exactly what they're paying for."

**What is wrong, and what should the founder do?**

## My diagnosis (13 Dec 2026, my own words)

Core: upload is being treated as approval - approval status exists in the data (v3 approved 12 Mar) but does not gate what the worker retrieves, so an unapproved intern draft with a 'do not document this' line became authority; the worker cited it without warning.

Per-file breakdown: v3 approved = fine; v4-intern = retrievable draft; candidates-export.csv = 2,140 phone numbers in a general index; slack-export = a partner's private complaint can surface anywhere; offer template = reference not rule.

Also: the latency dashboard measures speed not correctness (no embedding version or eval on the index); the shared skill is a second rulebook with no stated precedence and updates would change client behaviour without client approval; the directory listing multiplies all of it; 'everything searchable' conflates reference material with rule questions.

Fixes: contain today (remove v4, pull answers that cited it, tell the lead), four-way intake gate (approved rule / reference / data / exclude, unclassified answers no rule questions), rule questions only from approved in-scope documents with citation showing version and approval, personal data out of the general index and masked, test embedding changes with known-right-source questions, version the skill with client approval and 'client rubric wins', hold the directory listing until the gate and tenant isolation work, reword the pitch.

## Comparison with the sealed answer (13 Dec 2026)

Same core. My gap: the one-sentence principle (search retrieves only what the KSoR admitted; upload is not admission) which the sealed answer builds everything on, and the injection-shape insight (the 'do not document this' line is a hidden instruction inside retrieved text). Its 'one mis-indexed document scales with every install' angle on the listing, and 'skill carries method, never agency or candidate data' (data boundary vs my governance/precedence angle) - both valid, both mine missed.

Sealed answer's gap I filled: incident containment (who received answers citing v4). My operational extras it lacks: four-way intake gate, embedding regression test with a must-not-win draft case, v4-vs-v3 upload-date catch, rule-vs-reference distinction, re-embedding version record.
