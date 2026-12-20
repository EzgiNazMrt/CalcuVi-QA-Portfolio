# Historical GPA quality review — sanitized case study

**Origin:** product implementation evidence, AI-assisted; no independent human audit claimed.

A historical verification phase compared independently specified exact rational oracles with results. The report states 28/28 subcases matched, including validation errors and exact cumulative values. The same phase recorded a CI timeout and outstanding browser/manual acceptance. A benchmark exceeded its reference target and was retained as a risk instead of relaxing the target. A recovery proposal split browser projects into separate CI jobs without removing assertions.

**Quality engineering takeaway:** distinguish implemented tests, executed tests, cancelled runs and human acceptance. Preserve failed or missing evidence rather than converting it into PASS.

See [evidence and limitations](../test-evidence/product-source-record.md). This describes a historical intermediate phase, not the current state of GPA or an independently reproduced audit.
