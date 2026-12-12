# Data room (step 50)

The documents an investor or an enterprise buyer asks for, where each lives, and who may see it. **Sensitive originals stay outside this public repo** (signed contracts with names, bank statements, personal details) - they are listed here and handed over privately, never committed.

| Document | Where it lives | Who may see it |
| --- | --- | --- |
| Idea gate and MVP gate documents | `venture/docs/idea-gate.md`, `pmf-verdict.md`, `launch-gate.md` | public (in repo) |
| Metrics and the funnel | `venture/docs/metrics.md`, `funnel.md`, `gtm/pipeline-report.md` | public |
| Unit economics and the financial model | `venture/docs/unit-economics.md`, `finance/*.md`, `venture/product/reports/financial-model.ts` | public |
| The moat and its evidence | `venture/docs/moat.md`, `venture/product/test/edge-cases/` | public |
| Security pack | `venture/docs/security-review.md` (step 24), `security/*.md` (page, subprocessors, questionnaire), `enterprise/gap-analysis.md` | public; the questionnaire's answers may be shared under NDA |
| Contracts and terms (templates) | `order-form.md`, `terms.md`, `pilot-terms.md`, `privacy-notice.md` | public templates |
| **Signed contracts and client approvals** | **outside Git** (private) | only the counterparty and the founders; a redacted copy may go in `venture/evidence/` |
| Pilot close records | `venture/evidence/pilots/` (redacted, roles and codes only) | public (redacted) |
| Case study and memo | `venture/docs/story/case-study.md` (pending client approval), `memo.md` | public; the case study only after approval |
| Financial statements and tax | **outside Git** (private) | founders, adviser, investor under NDA |

## Rules

- A document enters this room only if a stranger could check it against something real.
- Nothing with a customer's name, bank data or a person's details is committed; the redacted copy is the one in Git.
- An honest gap is listed as a gap (`enterprise/gap-analysis.md`), not hidden.
