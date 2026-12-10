# FAQ

**Does Ledger Desk replace my munshi?**
No. It does the work a munshi does (the books, the close), and a reviewer - your accountant or your munshi - still signs the close. The worker drafts; a person signs.

**Can it post to my books without my approval?**
Above your approval threshold, no: it records the request and the reviewer signs on a signed link. Every write goes through the governed door, with a decision recorded before the answer.

**What if the AI is wrong?**
Every money answer cites the entries it used and states the period and the as-of date. When it is not sure it asks you instead of guessing, and you can correct it in the review screen - with a reason, which makes the worker better. A wrong cash answer is treated as a trust-critical bug (P1 at least).

**Which languages?**
The worker answers in the language you write in - Urdu, Roman Urdu or English.

**Does it work on WhatsApp?**
Yes - that is the shop's channel: text, receipts, and the close. Approvals still happen on signed links, never by message alone.

**Where does my data live?**
In our Postgres (Neon) with row-level security; receipts in object storage. See "Data and deletion" and the privacy notice.

**Can I export my data?**
The API gives you your transactions, and the reports are delivered to you. Ask support for anything else you need.

**Can my accountant use their own system?**
Yes, where an adapter exists (Xero today): they keep their books, Ledger Desk does the work in them. See "The API and integrations".

**How do I leave?**
Ask support to delete your company, or use the deletion path. Books, drafts and sandbox data are deleted; the audit record of the deletion stays without its contents.

**Who can see my shop's numbers?**
Only the members of your company - the database refuses anything else - and support never sees the ledger, only the case.
