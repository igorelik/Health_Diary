# Lesson 14 — Build the sleep diary screen

## Goal
Let a user record and review sleep entries.

## Steps
1. Add a sleep form with sleep duration, date, and start/end time if those fields are part of the chosen model.
2. Match client validation to the API, but treat backend validation as authoritative.
3. After saving, refresh or update the visible list and show a clear success/error state.
4. Show entries in a readable date order with durations formatted as hours and minutes.
5. Add component tests for validation, submission, API failure, and rendering a saved entry.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Manually create an entry in the app and confirm it is present in PostgreSQL through the API.

## Done when
The full create-and-read flow works and has focused UI tests.
