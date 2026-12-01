# Lesson 05 — Add TypeScript and quality checks

## Goal
Make errors easier to catch early and repeat the same checks locally and in CI.

## Steps
1. Add TypeScript to the API and app. Start with strict compiler settings and avoid `any` unless you document why it is needed.
2. Add a formatter and linter, then define root scripts such as `format:check`, `lint`, `typecheck`, and `test`.
3. Add Vitest for API/unit tests and a minimal test in each package.
4. Add `.gitignore` entries for dependencies, build output, environment files, and editor artifacts. Add `.env.example` with placeholder values only.
5. Add a CI workflow that installs from the lockfile and runs the same checks on pushes and pull requests.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Run each script locally. Temporarily introduce a type error and confirm typecheck fails, then revert it. Inspect CI output.

## Done when
A clean checkout can install and run all quality checks, and CI uses the same commands.
