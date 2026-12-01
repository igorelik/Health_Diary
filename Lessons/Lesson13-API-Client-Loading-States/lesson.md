# Lesson 13 — Connect the app to the API

## Goal
Create one typed client and handle loading, empty, and error states consistently.

## Steps
1. Add an API base URL configuration per environment. Use a device-reachable host for simulators; do not assume `localhost` means the development computer on a physical phone.
2. Create typed functions for health check and listing sleep/exercise records.
3. Centralize HTTP error handling and timeouts. Avoid logging tokens, personal diary content, or full request bodies.
4. Create reusable loading, empty, and retryable error UI states.
5. Mock the client in component tests and cover success, loading, empty result, and network failure.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Use the app against the local API and verify each state without hard-coded data in the screen.

## Done when
Screens call the API client and tests do not depend on a running network service.
