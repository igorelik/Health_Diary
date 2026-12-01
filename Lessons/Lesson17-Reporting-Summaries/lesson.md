# Lesson 17 — Add sleep and exercise summaries

## Goal
Compute reliable metrics in SQL/backend code, not by asking the LLM to do arithmetic.

## Steps
1. Add summary service functions for average/total sleep and exercise minutes/calories by day and type.
2. Accept validated start/end boundaries and timezone context from the reporting layer.
3. Return values plus metadata: period start/end, unit, entry count, and whether the result is empty.
4. Write unit tests with fixed fixtures, including no records, one record, boundary records, and several activity types.
5. Add API integration tests to verify serialization and date filtering against PostgreSQL.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Compare the API output to hand-calculated fixture results.

## Done when
Summary calculations are deterministic, unit-labelled, and covered at service and API levels.
