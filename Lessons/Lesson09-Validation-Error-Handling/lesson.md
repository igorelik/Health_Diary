# Lesson 09 — Validate requests and standardize errors

## Goal
Reject bad input at the API boundary with useful, predictable errors.

## Steps
1. Add a runtime schema validator such as Zod to the API.
2. Define request schemas for sleep and exercise fields: required values, integer ranges, ISO timestamps, allowed activity types, and low/medium/high intensity.
3. Add middleware or route helpers that parse request bodies and query parameters before business logic runs.
4. Return a consistent error shape with a machine-readable code and safe human-readable message.
5. Write unit tests for valid input, missing fields, invalid intensity, impossible duration, invalid date, and malformed JSON.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
The invalid requests return 4xx responses and never reach the database service. Valid requests produce typed parsed values.

## Done when
Every write route uses a tested validation schema and error responses are consistent.
