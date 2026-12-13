# Security at Ledger Desk

Plain words about how we keep a shop's books safe.

## Who can see your data

- Only the people your company gave a role: **owner**, **reviewer** or **viewer**.
  Each role can do only certain things, checked on every action.
- **Each company is separate.** A shop's books, documents and search results are
  never mixed with another shop's. We prove it with tests that try to cross them
  in every place data is stored.
- Our own staff act only through the same governed door, and every action is
  recorded.

## Where it lives

- The application runs on Cloudflare Workers; the database is Neon (Postgres,
  EU/US region chosen per deployment).
- Uploaded policies and receipts are stored per company, under the company's own
  prefix.
- The AI models that read your messages are reached through Cloudflare AI Gateway.

## Personal data before it reaches a model

- Text that leaves Ledger Desk for a model provider is checked first by our own
  copy of an open-weight privacy filter (OpenAI Privacy Filter), running on our
  infrastructure, and personal values are replaced with placeholders before the
  request goes out. The real values stay in our database, under your company
  only, for 7 days at most.
- It is a **measured layer, not anonymization**: we measure and publish what it
  misses as well as what it finds (precision and recall per type, on made-up
  text in our customers' formats), and a flow fails closed - if the filter
  cannot answer, the text is not sent unfiltered.

## Encryption

- In transit: HTTPS/TLS everywhere.
- At rest: provided by Cloudflare and Neon.

## How long we keep it

| Data | Kept |
| --- | --- |
| Chat drafts | 30 days |
| Feedback | 1 year |
| Usage records | 400 days |
| Placeholder mapping (the real text behind masked values) | 7 days |
| Audit log | 2 years |
| Bookkeeping records and receipts | 7 years (what tax law requires) |

After that it is deleted automatically. You can ask us to delete your data sooner
(see below); records the law requires us to keep are kept for that period and
nothing else.

## Deleting your data

Write to us from your signed-in account or your linked number. We delete your
company's data from every store we own, keep an append-only record of what was
deleted and where, and send you that record. See `deletion.md` for exactly what we
can and cannot delete (for example, copies kept by the messaging app or the model
provider under their own terms).

## Who else processes it

See `subprocessors.md`: Cloudflare, Neon, our model providers and the messaging
platform, each with what it sees.

## Reporting a problem

Email the address on your subscription (placeholder until launch) or open a
private security report on our GitHub repository. We aim to answer within two
business days. Please do not post a vulnerability publicly before we reply.

## Is it up?

Our status page lives at
https://quratulain-bilal.github.io/learn-ai-native-startup/ (source:
`status/index.html` in the repository). It is hosted outside the Ledger Desk
platform, so it keeps working when the platform does not. It lists what is
affected and when (UTC) for anything a customer can notice, and never anyone's
data.
