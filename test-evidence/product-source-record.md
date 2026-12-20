# Product source and historical evidence

## Provenance

Selected AI-assisted tests were read from CalcuVi's private main revision `cf52aaafd6f1` on 20 December 2026. Only selected test code, public UI labels and sanitized summaries are shared. The private implementation and raw logs are not included.

## Historical GPA verification example

The product's implementation evidence records 28/28 independently specified oracle subcases matched, and a local suite of 3,252 unit tests across 54 files passed. These are historical report claims, not fresh portfolio runs.

The same report records a CI attempt at revision `7d3a6ca953e4` where the quality steps passed but the E2E job timed out. GitHub Actions metadata was checked: run 41937693368 was completed with conclusion **cancelled**. The 732 scheduled browser tests must not be represented as passed. This is a historical intermediate result, not the latest product status.

## Portfolio execution status

The original Python practice CI succeeded on the prior portfolio revision. The newly published product excerpts are archival; the portable browser adaptation is not yet executed. No production release approval is implied.
