# Lesson 27 — Verify platforms and prepare deployment

## Goal
Prove the core flow works across targets and deploy a staging version with portable configuration.

## Steps
1. Exercise the main flow—record sleep, record exercise, view trends, ask a metric question, start a new conversation—on web, iOS, and Android.
2. Check responsive layouts, keyboard behavior, timezones, permissions, and network configuration on physical devices where possible.
3. Choose one cloud first. Deploy the Node API and managed PostgreSQL using environment variables and migration commands; keep provider-specific setup documented separately.
4. Run migrations against an empty staging database, verify health checks, configure TLS, and set backups and basic monitoring.
5. Use synthetic data in staging. Document rollback and how to restore a backup before considering real personal data.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
CI passes, staging health is green, migrations apply from scratch, and the critical user flows work on all three targets.

## Done when
A repeatable staging deployment exists and its provider-specific dependencies are documented.
