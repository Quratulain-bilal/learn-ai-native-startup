# Step 02: How AI Workers Work — NOTES

Done when: venture/toolkit/tiny-worker/ has one tool, an agent loop with a five-turn and five-cent cap, a trace.json from one real run, fixture tests that pass with no key (including a turn-cap test), and I can explain model, token, tool, agent loop, MCP server and AI Worker in my own words.

## What I did

- Built `venture/toolkit/tiny-worker/`: TypeScript (strict, Node 24, Vitest).
- One tool: `lookupCategories` (made-up bakery chart of accounts, all data invented).
- Agent loop in `src/worker.ts`: model call → run tool when asked → send result back → stop on final answer, five turns, or five cents, whichever first.
- Trace: every call writes input tokens, output tokens, cost and time to `trace.json`.
- Model boundary in `src/model.ts`: fixture factory for tests; Groq wrapper in `src/groq.ts` for the real run.
- Tests (no key, no network): tool called once with right input then stop; turn-cap test (always-tool fixture stops at 5); tokens and cost recorded. 3/3 passed.
- One real run via Groq free tier (`openai/gpt-oss-120b`): stopReason `end_turn`, 170 in / 452 out tokens, total cost $0.000243, answer categorized METRO FLOUR SUPPLY as Ingredients/COGS. Key lives only in git-ignored `.env`.
- Co-founder check: answered 5/5 questions on agent loop, tools, MCP, AI Worker and trace.

## The six words (my own words)

- **Model:** The part that reads text and writes text. It only thinks and talks; it cannot run code or open files.
- **Token:** A piece of a word that the model reads or writes. Every token is billed, so longer answers cost more.
- **Tool:** A function in my code that the model asks to run. The model requests it; my worker actually runs it and sends the result back.
- **Agent loop:** The cycle: model call → if it asks for a tool, run it and reply → again, until a final answer or a cap stops it.
- **MCP server:** A standard way to expose my tools so Claude, ChatGPT and my own worker can all use the same tools without special glue for each.
- **AI Worker:** An agent loop turned into a dependable employee: a job, tools, limits, a trace and a cost per result — not just a one-off prompt.

## Caps (why they exist)

- Turn cap (5): a confused model that keeps asking for tools would loop forever; my code stops it.
- Dollar cap (5 cents): every call costs money; my code stops the run before the bill grows without end.

## Dr. Gilsdorf rounds

| Round | Clear ( /10) | Specific ( /10) | Honest ( /10) | Overall | What changed |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | 8 | 9 | 8.3 | First NOTES draft: build summary, six words, 5/5 co-founder check. |
| 2 (final) | 9 | 9 | 9.5 | 9.2 | Added exact real-run numbers (tokens, cost, stop reason), named the model and free tier, recorded that the real run answered without calling the tool and what that means. |

Evidence: real trace.json numbers cited; tests 3/3; no key in any committed file; no invented achievements.

## What I would do differently

- Check available models on the provider before writing the wrapper; the first model id was 404 and cost a run cycle.

## Provider note

Original step names Anthropic Console. SUBMITTING.md allows "any other model provider you use". Used Groq free tier per instructor guidance; no card required. Cost recorded from published prices; free tier may not bill.

## Practice questions

- Score: 11/11 — answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** an AI worker is a loop of model calls and tool calls, and its cost is measurable from published prices - not a mystery.
- **What was hard, and how I got past it:** working without a card on the free tier, I recorded cost from published prices and said plainly that the free tier may not bill - an honest number beats a neat one.
- **What I will learn next on my own:** directing code - writing a spec and failing tests before letting the AI write the implementation.