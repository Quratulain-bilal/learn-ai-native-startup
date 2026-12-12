import { cloudflareTest } from "@cloudflare/vitest-pool-workers";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        bindings: {
          MODEL_PROVIDER: "faux",
          LIVE: process.env.LIVE ?? "",
          // The AuthStoreDO reads the secret from its own env (bindings),
          // not from the env a test passes to fetch. Locally .dev.vars
          // provides it; CI has no .dev.vars, so the sign-in tests failed
          // with "BETTER_AUTH_SECRET not configured". A dummy value, never
          // a real key — the fail-closed test still passes its own empty
          // env to the Worker, which refuses before the DO is reached.
          BETTER_AUTH_SECRET: "test-secret-not-a-real-key",
        },
      },
    }),
  ],
});
