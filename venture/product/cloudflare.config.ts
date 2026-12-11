import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig(({ mode }) => {
	const staging = mode === "staging";
	const workerName = staging ? "ledger-desk-staging" : "ledger-desk-product";

	const env: Record<string, ReturnType<typeof bindings.text> | undefined> = {
		PI_WORKER: bindings.durableObject({ worker: workerName, exportName: "PiWorker" }),
		SDK_WORKER: bindings.durableObject({ worker: workerName, exportName: "SdkWorker" }),
		CASE_FILE: bindings.durableObject({ worker: workerName, exportName: "CaseFileDO" }),
		COORDINATOR: bindings.durableObject({ worker: workerName, exportName: "CoordinatorDO" }),
		REVIEW_DRAFT: bindings.durableObject({ worker: workerName, exportName: "ReviewDraftDO" }),
		OAUTH_STORE: bindings.durableObject({ worker: workerName, exportName: "OAuthStoreDO" }),
		AUTH_STORE: bindings.durableObject({ worker: workerName, exportName: "AuthStoreDO" }),
		OUTREACH_STORE: bindings.durableObject({ worker: workerName, exportName: "OutreachDO" }),
		BRIEF_STORE: bindings.durableObject({ worker: workerName, exportName: "BriefDO" }),
		MONTHLY_CLOSE: bindings.workflow({
			name: staging ? "monthly-close-staging" : "monthly-close",
			worker: workerName,
			exportName: "MonthlyClose",
		}),
		DREAM: bindings.workflow({
			name: staging ? "dream-staging" : "dream",
			worker: workerName,
			exportName: "Dream",
		}),
	};

	if (staging) {
		env.LOAD_SEED = bindings.text("1");
		env.OAUTH_DEMO = bindings.text("1");
		env.ALLOW_TEST_BEARER = bindings.text("1");
		env.WEBHOOK_SECRET = bindings.text("step34-staging-load-secret");
		env.CLOSE_COMPANIES = bindings.text("co-demo-shop");
		env.CLOSE_BUDGET_MICRO_USD = bindings.text("100000");
	}

	const schedules = staging
		? ["0 6 1 * *", "0 3 * * *"]
		: ["0 6 1 * *", "0 7 * * 1", "0 8 * * 1", "0 9 * * 1", "0 3 * * *"];

	return {
		worker: {
			name: workerName,
			compatibilityDate: "2026-08-22",
			compatibilityFlags: ["nodejs_compat"],
			entrypoint: "src/index.ts",
			observability: {
				enabled: true,
				traces: {
					enabled: true,
				},
			},
			triggers: schedules.map((schedule) => triggers.scheduled({ schedule })),
			env,
			exports: {
				PiWorker: exports.durableObject({ storage: "sqlite" }),
				SdkWorker: exports.durableObject({ storage: "sqlite" }),
				CaseFileDO: exports.durableObject({ storage: "sqlite" }),
				CoordinatorDO: exports.durableObject({ storage: "sqlite" }),
				ReviewDraftDO: exports.durableObject({ storage: "sqlite" }),
				OAuthStoreDO: exports.durableObject({ storage: "sqlite" }),
				OutreachDO: exports.durableObject({ storage: "sqlite" }),
				BriefDO: exports.durableObject({ storage: "sqlite" }),
				AuthStoreDO: exports.durableObject({ storage: "sqlite" }),
				MonthlyClose: exports.workflow({
					name: staging ? "monthly-close-staging" : "monthly-close",
				}),
				Dream: exports.workflow({
					name: staging ? "dream-staging" : "dream",
				}),
			},
		},
	};
});
