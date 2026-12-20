# Test strategy (draft)

Objective: demonstrate risk-based quality engineering with reproducible examples.

Scope: calculator correctness, boundary values, invalid inputs, accessibility, browser compatibility, regression and test reliability. Product-specific claims require approved evidence. Live testing requires a separate, rate-limited plan; destructive or load tests are out of scope on production.

Approach: use independent mathematical oracles, equivalence partitioning, boundary value analysis, unit/API/E2E tests as appropriate. Distinguish confirmation from regression testing.

Exit criteria for a scoped exercise: agreed requirements covered; no unresolved critical failures; evidence recorded; remaining risks documented. A passing practice suite is not a product release approval.
