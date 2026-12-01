# Lesson 24 — Evaluate retrieval and answers

## Goal
Measure whether the assistant answers the questions the app supports.

## Steps
1. Create a versioned fixture set with question, expected metric/period, expected note IDs, and expected answer constraints.
2. Include cases for ambiguous dates, no data, unsupported medical advice, irrelevant notes, and prompt-injection text inside a note.
3. Add an evaluation command that runs deterministic checks on query plans/retrieved sources and optional model-based checks on answer grounding.
4. Report pass/fail and enough detail to diagnose failures without printing private user data.
5. Run the evaluation whenever prompts, retrieval, or provider settings change.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Deliberately break one expected result and confirm the evaluator fails with a useful explanation.

## Done when
The team can compare assistant changes against a repeatable set of representative questions.
