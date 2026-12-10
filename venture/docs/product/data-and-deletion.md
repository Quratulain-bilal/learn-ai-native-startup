# Data and deletion

What Ledger Desk keeps, where, and how it goes away.

## What is kept

- **Your books and records:** in Neon Postgres, shared tables with forced row-level security, the company set per transaction. One company's rows are invisible to another's at the database, not only in code.
- **The case files:** one append-only file per matter (claims, decisions, episodes), with an origin on every claim.
- **Receipts and documents:** in object storage, under your company's key, as evidence.
- **Usage rows and logs:** identifiers and outcomes only (correlation ID, tool name, duration, company ID) - never amounts, vendor names or record contents.
- **Auth data:** Better Auth's own tables (users, sessions, companies, members, invitations, SSO providers).

## Retention

Retention rules live in the product (`src/retention.ts`) and are applied to the stores they cover: drafts, sessions and sandbox data go; books stay while you need them. The sandbox tenant resets nightly and holds made-up data only.

## Deletion

- Deleting a company or a conversation is a real deletion through the product's own deletion path (`src/deletion.ts`), recorded - not a hidden flag.
- On request, your company's data is deleted from the stores; an audit record that a deletion happened is kept (who, when), not the deleted contents.
- What deletion cannot undo: messages the bank or the AI host keeps on their side (see the privacy notice), and backups until their cycle rolls.

## Who sees what

- **Support** sees the case, not your ledger; it never copies customer data elsewhere.
- **The model providers** process what is sent to them under their terms; the subprocessors are listed in `venture/docs/security/subprocessors.md`.
- **Another company** sees nothing: the tenant walls are tested in every release.

## Your rights

Access, correction and deletion of your data: ask support or use the product's deletion path. The privacy notice in the product states the full policy.
