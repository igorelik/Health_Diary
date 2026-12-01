# Lesson 23 — Add conversations and follow-up context

## Goal
Support ongoing conversations and an explicit way to start a fresh one.

## Steps
1. Model conversations and messages separately, including role, timestamp, status, and owner.
2. Add API operations to create a conversation, append a user/assistant message, list recent conversations, and close/archive one.
3. Limit history sent to the LLM to a bounded recent window plus the current turn's retrieved evidence. Keep structured facts in queryable records rather than relying on chat memory.
4. Make “new conversation” create a new conversation ID; make “finish” stop appending to the current one without deleting history.
5. Test follow-up context, history limits, closed conversation behavior, and strict owner isolation.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
A follow-up can resolve a reference from the previous turn; a new conversation cannot see that prior context.

## Done when
Conversation lifecycle and data isolation are covered by API tests.
