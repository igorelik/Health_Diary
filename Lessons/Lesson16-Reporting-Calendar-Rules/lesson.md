# Lesson 16 — Define reporting date ranges

## Goal
Make time-based answers predictable before writing summaries.

## Steps
1. Choose and document the user's timezone strategy. Store timestamps in UTC and convert at display/query boundaries.
2. Define “last 7 days” as a precise interval and distinguish it from “previous calendar week.” Decide whether today is included and how partial days are handled.
3. Implement a small date-range utility that takes an explicit reference time and timezone rather than reading the system clock internally.
4. Add tests for daylight-saving transitions, midnight boundaries, week starts, and empty/future ranges.
5. Add examples to the README so the UI and AI assistant use the same definitions.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Date-range tests are deterministic and do not depend on when they run.

## Done when
The definitions are documented and shared by reports and future natural-language queries.
