# Loan calculator: delayed JavaScript regression

**Contribution:** AI-assisted product testing managed by the portfolio owner. This is a sanitized case study, not a personal coding claim.

**Scenario:** the loan form is rendered before its JavaScript is ready. An early interest-unit selection may be lost during hydration.

**Expected behavior:** controls stay disabled until ready; the first permitted selection is retained. The form then returns the expected repayment figures.

**Verification design:** intercept JavaScript requests, hold them behind a gate, check disabled controls and unchanged selection, release the gate, select a rate unit, calculate and assert the exact displayed figures. Repeat in both locales and configured browser/device projects.

**Evidence:** [selected regression code](../tests/playwright/source-excerpts/loan-hydration.spec.ts). The excerpt was inspected at the source revision documented in the [provenance record](../test-evidence/product-source-record.md). This portfolio has not rerun the product regression; no current release verdict is asserted.
