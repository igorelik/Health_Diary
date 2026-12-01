# Lesson 06 — Run PostgreSQL locally

## Goal
Run a local PostgreSQL database that can later be replaced by a managed PostgreSQL service.

## Steps
1. Add a `compose.yaml` at the root with a PostgreSQL service, a named data volume, and a health check.
2. Keep local credentials in an ignored `.env` file; document placeholder keys in `.env.example`. Never put credentials in source control.
3. Start it with `docker compose up -d` and inspect it with `docker compose ps` and `docker compose logs`.
4. Connect with `psql` (if installed) or a database client and run `SELECT version();`.
5. Restart the container and confirm the named volume preserves data. Add a short note on how to stop it without deleting the volume.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
The health check becomes healthy, a SQL query succeeds, and data survives a container restart.

## Done when
The database can be started and stopped using documented commands, with no cloud-specific feature in the schema.
