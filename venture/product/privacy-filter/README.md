# Privacy filter service

OpenAI Privacy Filter (`openai/privacy-filter`) through Transformers.js: text in, labelled personal-data spans out. The Worker calls it from `src/privacy/filter.ts` (`httpFilter`), and the module applies each flow's action.

```text
npm install
npm run download-model     # once: weights into ./models (git-ignored)
npm start                  # POST /detect, GET /health on :7860
echo "Paid Ayesha Khan 45,000" | npm run detect
```

- Request: `{ "text": string, "threshold"?: 0..1 }` · response: `{ "model": string, "spans": [{ label, start, end, score, text }] }`, both validated with Zod.
- Weights are baked into the image at build time (`Dockerfile`), so a cold start never downloads them.
- On Cloudflare it runs as a Container beside the Worker: `standard-1` at least (the model takes about 1.5 GiB; `lite` and `basic` cannot hold it). Containers need the Workers Paid plan - on the Free plan it runs locally, as the step README says.
- The evaluation lives in `evals/privacy/` (`node scripts/eval.mjs` writes `evals/privacy/results.json`); the measured report is `docs/privacy-filter-eval.md`.

It is a measured layer, not anonymization: it misses spans (measured per label), it is mainly English, and callers must fail closed when it cannot answer.
