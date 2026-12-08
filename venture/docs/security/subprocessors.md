# Subprocessors

Every company that processes customer data for Ledger Desk, what it sees, and
under what terms. Updated 2026-12-09 (step 32).

| Subprocessor | What it sees | Where | Terms / documentation |
| --- | --- | --- | --- |
| **Cloudflare** (Workers, Durable Objects, Workflows, queues, AI Gateway) | everything that runs through the application: requests, logs, gateway metadata, stored objects | the Workers region of the deployment | [Cloudflare privacy policy](https://www.cloudflare.com/privacypolicy/), [Cloudflare trust](https://www.cloudflare.com/trust-hub/) |
| **Neon** (serverless Postgres) | the database: books, documents and passages (pgvector), usage, feedback, audit log | the Neon region chosen for the project | [Neon security](https://neon.com/security), [Neon privacy](https://neon.com/privacy-policy) |
| **Groq** (model inference, reached through AI Gateway) | the prompts and answers sent for inference | US | [Groq privacy](https://groq.com/privacy-policy/) |
| **Cloudflare Workers AI** (embeddings, bge-m3) | document passages and questions embedded for search | Cloudflare network | same as Cloudflare above |
| **Meta / WhatsApp** (messaging channel) | messages sent through WhatsApp, and the phone number | global | [WhatsApp privacy](https://www.whatsapp.com/legal/privacy-policy) |
| **Stripe** (payments - from step 36) | billing details and payment events, never the books | global | [Stripe privacy](https://stripe.com/privacy) |
| **GitHub** (source code only) | no customer data is ever committed | global | [GitHub privacy](https://docs.github.com/site-policy/privacy-policies) |

## Not a subprocessor

- **Claude / ChatGPT**: they are the *hosts* the customer uses to reach us. When a
  customer uses Ledger Desk inside them, the host's own terms apply to that
  conversation; our data handling starts at our connector.

## Changes

A new subprocessor is added to this file before it is used, and customers are
notified per their contract.
