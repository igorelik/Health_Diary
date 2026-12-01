# Lesson 22 — Add notes and retrieval augmented generation

## Goal
Use RAG for diary text while keeping numeric records in PostgreSQL queries.

## Steps
1. Add a private text-note record with owner, timestamp, content, and created/updated metadata. Add ownership tests even before full sign-in.
2. Define a retrieval interface and choose an embedding/vector store for local development. If using pgvector, document that it is a PostgreSQL extension and verify the intended cloud service supports it before deployment.
3. On note creation/update, split text into modest overlapping chunks, generate embeddings, and store chunk-to-note references. Handle deletion/update cleanup.
4. At question time, retrieve a small number of relevant chunks scoped to the current owner and pass them to the LLM with instructions to cite note dates/IDs and say when evidence is insufficient.
5. Test chunking, retrieval relevance on a tiny fixture, owner scoping, and citation inclusion.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
A known question retrieves the expected note and unrelated users' notes are never candidates.

## Done when
Text questions use retrieved passages with traceable references; metrics still use ordinary queries.
