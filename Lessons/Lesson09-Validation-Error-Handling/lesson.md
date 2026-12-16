# Lesson 09 — Validate requests and standardize errors

## Goal
Reject bad input at the API boundary with useful, predictable errors.

## How request validation works

Zod is a library that checks data at runtime against rules called a schema. TypeScript helps catch mistakes while writing code, but it cannot guarantee that data sent over the network has the expected types or values. For example, a caller might send text where the API expects a number, omit a required field, or provide an invalid timestamp. Zod checks the actual request data when it arrives and can provide TypeScript types for the validated result.

For a JSON request, the API processes input in this order:

1. Express reads the request body and converts valid JSON text into JavaScript values. Malformed JSON gets a `400` response with an `INVALID_JSON` error.
2. A validation helper checks the body against the matching Zod schema. Sleep and exercise schemas define required fields and rules such as UUID user IDs, timestamps, allowed activity types, intensity labels, and durations between 1 and 1,440 minutes.
3. If the input fails validation, processing stops. The API returns a `400` response with a `VALIDATION_ERROR` code and field-level details. The route handler does not run, so it cannot call the service or database with invalid input.
4. If the input passes, the handler receives parsed values with types inferred from the schema and can pass them to the service layer.

The same approach applies to query parameters such as `?limit=7`. Query parameters arrive as text, so a schema can convert `"7"` to the number `7` and then check that it meets the required rules.

## Steps
1. Add a runtime schema validator such as Zod to the API.
2. Define request schemas for sleep and exercise fields: required values, integer ranges, ISO timestamps, allowed activity types, and low/medium/high intensity.
3. Add middleware or route helpers that parse request bodies and query parameters before business logic runs.
4. Return a consistent error shape with a machine-readable code and safe human-readable message.
5. Write unit tests for valid input, missing fields, invalid intensity, impossible duration, invalid date, and malformed JSON.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
The invalid requests return 4xx responses and never reach the database service. Valid requests produce typed parsed values.

## Done when
Every write route uses a tested validation schema and error responses are consistent.
