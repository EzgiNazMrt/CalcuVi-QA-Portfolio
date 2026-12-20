# Selected product test design examples

| Scenario | Technique | Expected outcome |
|---|---|---|
| 80 at 0% discount | Boundary value | 80 |
| 80 at 100% discount | Boundary value | 0 |
| 99.99 at 12.5% discount | Exact arithmetic oracle | 69993/800 |
| 1 as a percentage of 3 | Exact arithmetic oracle | 100/3 |
| Percentage input changes after calculation | State transition | Old result disappears |
| Loan JavaScript delayed | State transition / timing | Controls disabled before readiness |

Sources: [Vitest excerpts](../../tests/typescript/README.md) and [Playwright excerpts](../../tests/playwright/README.md). These are selected existing AI-assisted product cases, not newly executed tests.
