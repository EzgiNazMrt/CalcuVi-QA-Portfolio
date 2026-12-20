# AI-assisted testing methodology (draft)

1. Define requirements, constraints and an independent test oracle.
2. Ask an AI tool to propose scenarios or implementation where useful.
3. Review generated assertions, edge cases, dependencies and possible hallucinations.
4. Execute tests in an approved environment and retain actual results.
5. Investigate failures without weakening assertions just to obtain a pass.
6. Record provenance (personal, AI-assisted or AI-generated), review status and residual risk.

A second AI review can help but is not equivalent to independent human verification. Never include confidential material in prompts or public evidence.
