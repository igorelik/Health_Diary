# Lesson 11 — Implement exercise-entry API operations

## Goal
Create and manage exercise records.

## Steps
1. Define create/list/update/delete routes for exercise entries.
2. Include activity type, duration in minutes, optional calories, intensity, and occurrence time. Decide whether duration/calories may be zero and encode that rule.
3. Apply pagination and date filtering to list routes. Use stable ordering (for example, occurrence time then ID) and cap page size.
4. Keep route, service, and data-access responsibilities separate as in the sleep API.
5. Add integration tests for CRUD, activity validation, sorting, empty date ranges, and page-size limits.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Exercise API tests pass using fixtures with known dates and values.

## Done when
Exercise data can be managed and queried by a bounded date range with stable ordering.
