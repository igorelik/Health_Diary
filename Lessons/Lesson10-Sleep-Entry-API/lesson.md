# Lesson 10 — Implement sleep-entry API operations

## Goal
Create and manage sleep diary entries through a maintainable API structure.

## Steps
1. Define routes for creating, listing, updating, and deleting sleep entries.
2. Keep route handlers thin: validate input, call a service, map the result to a response.
3. Put business rules in a service module and Prisma calls in a repository/data-access module.
4. Require a date/time and duration in minutes. Decide whether an entry represents time asleep or time in bed and document the choice.
5. Add integration tests using a separate test database. Cover success, missing record, invalid input, and persistence after re-reading.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Run integration tests from a clean test database and verify no test data leaks into the development database.

## Done when
All four operations work, return appropriate status codes, and have tests at the API boundary.
