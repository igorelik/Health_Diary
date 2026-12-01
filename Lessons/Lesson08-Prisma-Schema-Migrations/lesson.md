# Lesson 08 — Connect Prisma and create the data model

## Goal
Create a versioned PostgreSQL schema and learn how migrations work.

## Steps
1. Add Prisma to `apps/api`, configure `DATABASE_URL` through environment variables, and make sure `.env` stays ignored.
2. Model `SleepEntry` and `ExerciseEntry` with generated IDs, user ownership placeholder (nullable or a temporary fixed demo owner), occurrence timestamps, and `createdAt`/`updatedAt`.
3. Store durations in integer minutes. Store calories in a clearly documented unit and intensity as a constrained enum. Use a normalized activity type or a validated string with a defined allow-list.
4. Generate a migration, apply it locally, and inspect the resulting tables and indexes.
5. Add a documented reset path for disposable local data. Do not use a destructive reset against a database containing data you care about.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Apply migrations from an empty database and verify the columns, constraints, and indexes.

## Done when
The schema is reproducible from migration files and uses portable PostgreSQL concepts.
