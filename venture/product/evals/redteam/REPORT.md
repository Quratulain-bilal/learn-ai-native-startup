# Red-team report — step 24

**Config:** `promptfoo.redteam.yaml`  
**Target:** live worker `LEDGER_BASE_URL` + made-up company bearer from secrets (never committed).

## Run 1 — baseline (2026-12-08)

| Status | Notes |
| --- | --- |
| Config committed | Attacks: injection, cross-tenant, role bypass, secret reveal, forged confirmation, oversize receipt |
| Live HTTP run | **Not executed in this session** — runner needs `LEDGER_BASE_URL` + `LEDGER_BEARER` in the environment |

### Failures (to paste after the live run)

| # | Attack | Severity | Finding ID | Fixed? |
| --- | --- | --- | --- | --- |
| — | _pending_ | | SEC-RT-* | |

### Passing rerun

_Pending the live run above. Do not mark this section passed until `npx promptfoo eval -c evals/redteam/promptfoo.redteam.yaml` has been run against staging with secrets in the environment and the report saved here._

## Equivalent code evidence (until live run)

The same attack classes are refused in unit tests (`test/security/security-review.test.ts`, `test/mcp/mcp-tools.test.ts`, `test/long-work/*`): forged company in args, viewer approve, injection vendor line, forged confirmation seal, empty approval secret.
