# Spec - record_sale (written through the template, 2026-12-10)

## 1. The problem

A cloth shop owner sells several kinds of cloth in one sale (suit, chadar, parde) and today writes that as one line in a paper register. The product had no way to record a sale at all: only expenses could be entered. So bikri stayed in the register while the product answered only "kitna kharcha hua", and both pilot owners said they would not pay until sales and udhaar are written correctly together.

## 2. The user evidence

- pilot-02, cycle 2 feedback: "kapre ki alag alag qisam (suit, chadar, parde) ki bikri ek line mein likhna mushkil laga" (`venture/evidence/pilots/iteration-log.md`).
- Both owners' price condition, cycle 3: they consider paying only when bikri and udhaar meet correctly on one sheet (iteration log, cycle 3).
- Not the founder's idea alone: two real owners named the gap.

## 3. The done-when sentence

Done when an owner states one sale with several items and the product records it once with an exact total, cash or udhaar, and a retry with the same key never records it twice.

## 4. Failure cases

- Credit sale without `customerId` → refused with a question naming `customerId` (test: refuses a credit sale without a customer code).
- Total of zero → refused (test).
- Amount that is not an exact decimal (`12.345`) → schema refuses before any side effect (test).
- Same idempotency key twice → second call reports duplicate; exactly one cash row exists (test).
- Non-allowed role → the tool is on the owner/reviewer allowlists in `src/tenant/index.ts`; unknown roles fail closed (covered by the step-24 suite).
- Door refuses (bad currency/date) → error returned, nothing posted (execute path returns refused).

## 5. Tenant impact

- Writes journal entries (cash or `receivable:<code>` debit, sales credit) for the signed-in company through the DSoR door.
- The company id comes from the verified token context (`TenantContext`), never from tool input or the model.
- Covered by the cross-tenant suite (unchanged surface) and the tool's own tests use the ctx company only.

`Tenant isolation: record_sale posts only to the company in the verified context; no company field exists in its input schema.`

## 6. Cost impact

- No model calls: the total is computed in code from exact-decimal strings (paisa BigInt, never floats).
- One door post (two journal lines) per sale; no storage beyond the ledger rows.
- No unbounded loop: `items` capped at 20 by schema.

## 7. The approval

Approved by the founder, 2026-12-10, as the cycle-3 change recorded in `venture/evidence/pilots/iteration-log.md` (cycle 3) and `venture/docs/pmf-verdict.md` section 7. This is the first feature run through the template; it was written the same week as the code, so the next spec is written before the code, as the template requires.
