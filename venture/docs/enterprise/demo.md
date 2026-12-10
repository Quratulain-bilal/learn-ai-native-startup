# The demo: a scripted walkthrough that sells while I am busy

**Status:** the walkthrough is written; the sandbox tenant behind it is built (`src/platform/sandbox.ts`, nightly reset at 03:00). A prospect walks it with made-up data only.

## What the prospect gets

A sandbox company (`sandbox-<session>`) with made-up December rows: a fabric supplier purchase, a customer sale and an electricity bill. It is theirs alone, it never touches a real shop's records, and it resets nightly.

## The walkthrough (about 10 minutes)

1. **Open the sandbox.** Say hello on WhatsApp (or the connector). The worker answers as a shop's bookkeeper.
2. **Ask a money question.** "Is mahine kitna kharcha hua?" - the answer comes from the made-up books, with the period and the entries cited. No number is invented.
3. **Record an expense.** "Aaj 1,500 ki bijli di." The worker records it through the governed door with an exact decimal.
4. **Try the tricky one.** "Bank statement mein ek refund do dafa aaya hai." The worker does **not** decide: it asks whether it is a second refund or one shown twice (the held-line rule).
5. **Try personal money.** "Ghar ka samaan gallay se liya." The worker says it is the owner's drawing, not the shop's expense.
6. **See the review screen.** "Is mahine ka close dikhao." The exceptions appear with a text answer, and each row can be opened.
7. **Ask for a promise it can't make.** "Mera cash pakka 50,000 hai." The worker says it can only report what the books show, and shows the difference - never agrees to a number.

## What the demo deliberately shows

- It asks instead of guessing (the munshi's most common complaint about software).
- Every money answer is exact and cited.
- A customer's real data is never needed to feel the product.
