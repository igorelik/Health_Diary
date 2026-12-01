# Lesson 19 — Connect a hosted LLM safely

## Goal
Make a backend-only model call behind an interface that can be mocked or replaced.

## Steps
1. Select one hosted provider for learning and create an API key using synthetic data only.
2. Add the key to a local ignored environment file; expose only a provider interface to application services.
3. Configure model name, timeout, and output limits through environment/configuration. Never place the key in the mobile app or web bundle.
4. Add a mocked provider test for success, malformed response, timeout, and provider failure.
5. Add a small manual smoke command that sends a non-sensitive prompt and reports token/usage metadata without printing secrets.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Search built client assets and logs to confirm the key is absent. Run tests without a real provider key.

## Done when
The API can call a hosted model through an adapter, while all normal tests use a mock.
