# Lesson 26 — Protect user data and API access

## Goal
Enforce per-user access and establish safe handling for sensitive diary data.

## Steps
1. Add an authentication approach suitable for learning and production, with passwords/tokens handled by a trusted library or identity provider rather than custom cryptography.
2. Derive the user ID from the verified session on the server; never trust a client-supplied owner ID.
3. Add ownership filters to all sleep, exercise, notes, reports, and conversation queries. Add tests attempting cross-user access.
4. Review data sent to the LLM, logging, retention, export/deletion, rate limits, backups, TLS, and secret rotation. Start with synthetic data for hosted AI.
5. Write a concise data-flow/privacy note and ensure errors/logs do not include note text, credentials, or tokens.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Authorization tests prove user A cannot read/update/delete user B's records; security checklist is documented.

## Done when
Every user-owned route enforces server-verified ownership and the data flow is understood.
