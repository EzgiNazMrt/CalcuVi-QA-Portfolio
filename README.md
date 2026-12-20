# CalcuVi QA Portfolio

An evolving software quality engineering portfolio associated with [CalcuVi](https://calcuvi.net), an international calculator website. This repository is separate from the private product source code.

## Scope and contribution transparency

- **Personal practice:** test code written by the portfolio owner during training, identified in each relevant file.
- **AI-assisted:** examples, documentation or automation drafted with AI assistance. These are not represented as independently authored work.
- **Product evidence:** only sanitized, reviewed and reproducible evidence may be published. Historical report claims and independently checked CI metadata are labeled separately; no fresh production test result is claimed.

## Repository map

| Area | Status |
|---|---|
| [Test strategy](docs/test-strategy/README.md) | Draft |
| [Test plans](docs/test-plans/README.md) | Template |
| [Test design](docs/test-design/README.md) | Template |
| [Python / pytest](tests/python/README.md) | Local practice example |
| [TypeScript / Vitest](tests/typescript/README.md) | Selected real product test excerpts |
| [Playwright](tests/playwright/README.md) | Product excerpts + portable adaptation (not run) |
| [API testing](tests/api/README.md) | Planned |
| [SQL testing](tests/sql/README.md) | Planned |
| [Defect reports](defect-reports/README.md) | [Loan hydration case study](defect-reports/loan-hydration-case-study.md) |
| [AI-assisted methodology](ai-assisted-testing/README.md) | Draft |
| [Independent audits](independent-audits/README.md) | [Historical GPA review](independent-audits/gpa-historical-review.md) |
| [Test evidence](test-evidence/README.md) | Sanitized historical evidence |
| [Certifications](certifications/README.md) | In preparation |

## Run the local practice tests

Python 3.10+ recommended.

```bash
python -m venv .venv
# macOS/Linux: source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest -q
```

The practice tests use a standalone demonstration function, not CalcuVi production code. CI is configured for the local practice suite only. No automated requests are sent to the live product.

## Publication policy

Do not publish private source code, credentials, customer data, internal URLs, proprietary business details, or unsanitized traces. Do not claim certifications or execution results without evidence.
