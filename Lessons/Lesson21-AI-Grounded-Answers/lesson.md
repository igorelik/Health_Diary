# Lesson 21 — Generate answers from computed metrics

## Goal
Have the model explain a metric result without letting it calculate or fabricate the number.

## Steps
1. Execute the validated query plan in the reporting service.
2. Send the model only the question, result, unit, date range, and relevant constraints. Tell it to report missing data honestly.
3. Return an answer object containing text, metric value, unit, and the exact period used.
4. Keep the numeric result as a separate trusted field in the API response; do not parse a number back out of prose.
5. Add tests for correct period explanation, empty data, provider failure, and ensuring returned metric values equal backend results.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Run a small set of known questions against fixed fixtures and verify both values and answer wording.

## Done when
The answer is grounded in backend-computed data and exposes the period and units clearly.
