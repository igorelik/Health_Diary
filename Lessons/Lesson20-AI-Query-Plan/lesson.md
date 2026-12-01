# Lesson 20 — Translate questions into safe query plans

## Goal
Map natural-language metric questions to a constrained plan; never execute model-generated SQL.

## Steps
1. Define a schema for a small set of supported metrics, aggregations, periods, and optional activity types.
2. Prompt the model to return structured output that matches that schema. Include examples and tell it to ask a clarification when the period is ambiguous.
3. Parse and validate the response with runtime validation. Reject unknown fields, metrics, operators, and unreasonable ranges.
4. Map the valid plan to existing reporting service functions; backend code computes dates and executes parameterized queries.
5. Test valid plans, malformed JSON, unsupported requests, ambiguity, and attempted SQL injection strings.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Inspect generated plans and confirm no model output is interpolated into SQL or ORM query fragments.

## Done when
Questions produce validated plans and only allow-listed backend functions can access metrics.
