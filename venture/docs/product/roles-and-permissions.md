# Roles and permissions

Every person belongs to one company with one role. The company always comes from your sign-in - never from a message, a document or the model.

## The three roles

| Role | Can do |
| --- | --- |
| **Viewer** | Read the books, the close status, the dashboard, the documents. Save a review draft (accept / correct items). |
| **Reviewer** | Everything a viewer can, plus: record expenses, sales, udhaar repayments, opening cash; import bank statements; request approvals; post entries; answer close questions; approve a close; submit the review. |
| **Owner** | Everything a reviewer can, plus: invite and remove members, change settings, create and revoke API keys, link a phone number, halt a process. |

## The rules that always hold

- **Checked in code, not by the model.** Every tool call is checked against the role contract on the server; the model never decides what it may do.
- **The door re-checks authority.** A removed member is refused on the very next request, even with an unexpired session.
- **Approvals are by signed link.** Above the approval threshold, the worker records the request but does not post - the reviewer signs on a link that expires.
- **No company ID in any message.** If a message or tool call names a company, it is refused: your company is the one you signed in to.
- **One tenant per person's sign-in.** A member of company A cannot read, write or approve for company B, and the cross-tenant test suite proves it on every release.

## Single sign-on (larger customers)

An owner can link the company to its own identity provider (OIDC or SAML) through the SSO plugin. A provider is linked to one company and admits users only to that company.
