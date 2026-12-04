# Operations Phase Rules (`instructions/operations/operations-rules.md`)

## Purpose
The **Operations Phase** governs production packaging, deployment readiness, release verification, and ongoing maintenance of **Gia Đình Trang Sỹ**.

---

## Stage 1: Build, Packaging & Deployment Verification
- Verify production build output (`.next/`) contains all required artifacts and passes smoke checks.
- Ensure target deployment/distribution steps documented in [`aidlc-docs/operations/release-and-packaging.md`](../../aidlc-docs/operations/release-and-packaging.md) are verified.

## Stage 2: Continuous Feedback Loop
- Any bug report, UX adjustment, or new feature request triggers a new scoped Unit (e.g., `UNIT-0N`) or maintenance cycle recorded in `aidlc-docs/construction/plans/construction-plan.md`, `aidlc-docs/aidlc-state.md`, and `aidlc-docs/audit.md`.
