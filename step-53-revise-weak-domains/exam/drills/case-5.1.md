# Case drill — 5.1 Security Review and Threats

A founder is two weeks from opening his AI bookkeeping worker to outside users. His security review doc lists: SQL injection (parameterised queries - fixed), transport TLS (done), admin password (strong, in a secret manager), dependency audit (npm audit - two high transitive, accepted with dates). Threats he marked "not applicable": prompt injection ("our users are honest small-business owners"), approval links ("they expire in 15 minutes"), and insider access ("we are four people, we trust each other").

The approval link from his own code:

```
/approve/<jobId>/<timestamp>            # no signature, no expiry check server-side
verify: if (Date.now() - timestamp < 900000) ok
```

A demo user's screenshots (in his own evidence folder) show the approve URL format. His tool layer lets the worker call `record_expense` with an approval token the client's chat app passes along. The threat model was written by his co-founder in one sitting and signed off by both founders; no one has replayed a single attack against the running system, and the review doc's last line reads: "No open threats."

**What is wrong, and what should the founder do?**

## My diagnosis (13 Dec 2026, my own words)

Core: the threat model is a list of fixed generic items, not an attack analysis - the product-specific threats (approval link, chat token, prompt injection) were marked not-applicable; the link is unsigned with a caller-supplied timestamp (attacker forges from scratch, future timestamps pass), not bound to user/company/action/single-use, and its format sits in evidence screenshots; 'our users are honest' ignores that the worker reads content the user does not write (invoices, vendor names, PDFs); the tool layer trusts a token the chat passes; trust confused with controls; the review was never replayed against the running system, written and signed by the same pair; 'no open threats' is the real defect.

Fixes: server-side random stored token (or HMAC) bound to company/job/user/action, server-set expiry, single-use, signed-in approver; tool layer verifies issuer/company/job/amount/unused before record_expense, model can request but never mint; plant injection text in test invoices/PDFs; replay suite (forge, replay, future timestamp, guess ids, cross-company token) plus an outsider try; per-person credentials, access log with reason, non-editable audit; dependency reachability check; threat doc with threat/test/result/owner reviewed by someone other than the author; launch date as decision (invited group first if not ready); remove link-format screenshots.

## Comparison with the sealed answer (13 Dec 2026)

Same core. My extras: forge-from-scratch via caller timestamp (sealed stops at replay), injection source spelled out (documents the user doesn't write), cross-tenant token test, stored-token vs HMAC tradeoff, author=approver blind spot, launch-as-decision, reachability of dependency findings. Sealed's principles I missed in one-liner form: 'not a threat model, the absence of one', 'token is a claim to verify never a credential to trust', audit trail founders cannot silently edit, assume every screenshot is public, review as living list. Its harmless-detail framing (the well-kept dependency acceptance as the measuring stick) beat my take.
