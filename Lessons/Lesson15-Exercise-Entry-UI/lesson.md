# Lesson 15 — Build the exercise diary screen

## Goal
Let a user record, review, and edit exercise entries.

## Steps
1. Add fields for activity type, duration, calories (optional), intensity, and occurrence date/time.
2. Use accessible labels and controls that work with keyboard, touch, and screen readers.
3. Add history with edit and delete actions. Confirm before deletion and refresh data after changes.
4. Add component tests for required fields, optional calories, edit, delete confirmation, and API errors.
5. Check layout in a narrow phone viewport and a wide browser viewport.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Create and edit an entry on web; verify the same record can be read via the API. Smoke-test one native platform.

## Done when
Exercise CRUD is usable on web and one native platform with tested key interactions.
