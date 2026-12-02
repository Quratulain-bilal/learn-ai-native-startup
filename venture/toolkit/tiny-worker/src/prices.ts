// Published Groq prices, USD per 1M tokens.
// Source: https://home.cloud.groq.io/pricing and https://console.groq.com/docs/models
// Read on: 2026-12-02
// Note: two Groq pages disagreed on gpt-oss-120b ($0.15/$0.60 vs $0.33/$0.71);
// we use the on-demand pricing table ($0.15/$0.60) and record the date so a
// later reader can re-check. Free tier may not bill at all.

export type PriceTable = {
  model: string;
  inputPerMillion: number;
  outputPerMillion: number;
  source: string;
  readOn: string;
};

export const PRICES: PriceTable[] = [
  {
    model: "openai/gpt-oss-120b",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    source: "https://home.cloud.groq.io/pricing",
    readOn: "2026-12-02",
  },
  {
    model: "openai/gpt-oss-20b",
    inputPerMillion: 0.075,
    outputPerMillion: 0.3,
    source: "https://home.cloud.groq.io/pricing",
    readOn: "2026-12-02",
  },
];

export function priceFor(model: string): PriceTable {
  const hit = PRICES.find((p) => p.model === model);
  if (!hit) throw new Error(`No price recorded for ${model}`);
  return hit;
}

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  const p = priceFor(model);
  return (inputTokens / 1_000_000) * p.inputPerMillion + (outputTokens / 1_000_000) * p.outputPerMillion;
}
