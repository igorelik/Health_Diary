# Lesson 07 — Build the first API endpoint

## Goal
Create a minimal, testable Node.js API.

## Steps
1. In `apps/api`, create an Express app separately from the process entry point so tests can import it without opening a port.
2. Add `GET /health` returning a small JSON status and an appropriate HTTP status code.
3. Add centralized not-found and error middleware. Avoid returning stack traces to clients.
4. Add a startup entry point that reads the port from configuration and handles graceful shutdown on termination signals.
5. Write an HTTP-level test for the health route and one for an unknown route. Use an in-process test server or an HTTP testing library.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Run the API tests and start the server; request `/health` with curl.

## Done when
The route response is tested and the app can be imported in tests without side effects.
