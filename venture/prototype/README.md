# Prototype — Ledger Desk Month-End Close

**Synthetic data only** — no real customer data, no sign-in, no database, no deploy.
A single-file prop: open it, answer three questions, see a preliminary month-end report.

## How to run

1. Open the file `venture/prototype/prop.html` in any browser (double-click it, or right-click → Open with → your browser).
2. Work on a phone-sized screen if you can; the page is built for a phone.
3. Keep dev tools closed and the network off if you like — the page makes no network calls and saves nothing.

No install, no server, no sign-in.

## What it shows

- **Task:** close the month in about five minutes on a phone.
- **Synthetic data:** 12 transactions, 3 udhaar customers (Ali, Bilal, Sana), 2 bank deposits, PKR 15,000 expenses, cash counted PKR 25,000.
- **Three questions:**
  1. How much cash is in the drawer now?
  2. Which udhaar customers paid today?
  3. What are the two unclear entries (PKR 2,500 received, PKR 1,200 paid, no receipt or bill)?
- **Then:** a preliminary report — total sales, expenses, udhaar collected and outstanding, cash expected versus counted, and the difference.

## What it leaves out on purpose

No sign-in, no saved data, no bank connection, no tax filing, no second screen, no real customer records. It only demonstrates the one core interaction.

## When showing it to a person

- Read the consent script from `venture/docs/discovery/consent.md` first and ask before recording.
- Give one task: "You've just got this on your phone. Do what you'd do."
- Then stay quiet and watch what they do, not what they say.
