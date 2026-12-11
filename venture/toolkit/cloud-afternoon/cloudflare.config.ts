import { bindings, defineConfig, exports } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .dev.vars, .dev.vars.example. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "ledger-desk-toolkit",
		compatibilityDate: "2026-12-01",
		entrypoint: "src/index.ts",
		observability: {
			enabled: true,
		},
		env: {
			COMPANY_COUNTER: bindings.durableObject({
				/**
				 * cf migrate: `COMPANY_COUNTER` binds to `CompanyCounter`, which this Worker exports. Use `exports.CompanyCounter` from `cloudflare:workers` (or `ctx.exports.CompanyCounter`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `COMPANY_COUNTER` from `worker.env`.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "ledger-desk-toolkit",
				exportName: "CompanyCounter",
			}),
		},
		exports: {
			CompanyCounter: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
