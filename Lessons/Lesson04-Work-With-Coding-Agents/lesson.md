# Lesson 04 — Work effectively with coding agents

## Goal
Practice the everyday loop for using a coding agent: plan a bounded task, give it useful context, review the changes, verify the result, and improve the project instructions when you learn something repeatable.

Lesson 03 configured durable project guidance. This lesson is about how you and the agent collaborate on each task.

## A simple working loop

1. **Choose one outcome.** Describe the user-visible or technical result in one sentence. Avoid asking for a whole phase or several unrelated features at once.
2. **Give the right context.** Point the agent to `AGENTS.md`, the relevant lesson guide, and the source/test files it needs. State constraints that apply only to this task.
3. **Start with discovery and a plan.** Ask the agent to inspect the current code, identify likely files and tests, list assumptions, and propose a small plan without editing. Correct misunderstandings before implementation.
4. **Agree on scope and acceptance checks.** Specify what behavior should change, edge cases, and what must stay out of scope. Ask clarifying questions when a requirement is ambiguous.
5. **Implement in small steps.** Have the agent write or update a focused test, implement the smallest change, and refactor only after tests pass. If the task is too broad, split it.
6. **Review the diff yourself.** Check the changed files, API/data implications, security/privacy, error handling, and whether the test actually exercises the behavior. Do not rely on a verbal summary alone.
7. **Verify independently.** Run the relevant tests, lint, and type-check commands yourself. If something fails, give the exact failure output and ask for a diagnosis; do not ask the agent to hide or bypass it.
8. **Close the loop.** Ask the agent to summarize changes and remaining risks. Commit a small checkpoint after you are satisfied. If the agent repeats a mistake, update `AGENTS.md` or the relevant test/tooling rather than relying on memory in the next prompt.

## Prompt examples

### Planning only

```text
Read the repository AGENTS.md, Lessons/ProjectPlan.md, and Lesson 07's guide.
Inspect the current API and tests. Do not edit files.

Goal: prepare to add the sleep-entry API.
Return: the existing route/service/test structure, the smallest proposed file list,
required validation and edge cases, verification commands, and assumptions or
questions. Keep the proposal limited to this lesson.
```

### Implement one bounded feature

```text
Read AGENTS.md and the guide for the current lesson.
First summarize the relevant files and propose a test-first plan. Wait for my
approval before editing.

Goal: add GET /health that returns the documented status JSON.
Scope: API app, its health route, and focused tests.
Out of scope: database connectivity, authentication, deployment, and unrelated
refactoring.
Acceptance: success response has the expected status and JSON; unknown routes
still return the standard error format.
Verification: run the focused API test and the API package type-check.

After approval, implement only this scope, run the checks, inspect the diff,
and report changed files and actual command results. Do not commit or deploy.
```

### Debug a failing test

```text
Read AGENTS.md and inspect the failing test and implementation. Do not change
anything yet.
Failure: [paste the exact test name and output]
Expected: [what should happen]
Actual: [what happened]
Find the likely cause and propose the smallest fix plus a regression test. After
I approve, implement the fix and run the focused test and relevant broader checks.
```

### Request a review

```text
Review the current diff against the lesson acceptance criteria. Do not edit files.
Look for correctness bugs, missing edge-case tests, security/privacy issues, and
unintended scope. Report findings by severity with file/line references. If there
are no findings, say so and list what you verified and what you did not verify.
```

## Durable instructions versus task prompts

- Put stable rules in `AGENTS.md`: architecture, directory map, commands, coding conventions, privacy boundaries, and verification expectations.
- Put the current goal, scope, non-goals, acceptance checks, and temporary constraints in the task prompt or the lesson guide.
- Put repeatable mechanical checks in code, tests, linters, and CI. A sentence in an instruction file cannot replace a test.
- Keep instructions concise and revise them when project conventions change. Do not copy the whole lesson plan into every prompt.
- Ask the agent to use only synthetic diary data. Never paste API keys, passwords, real health records, or other sensitive data into a prompt.

## Practice task

Use the implementation example with a small task from the current lesson. First run the planning-only phase. Review the proposal and give feedback. Then authorize the bounded implementation, inspect the diff, and run the checks yourself. If the plan misses an important edge case, add that case to the acceptance criteria and test.

## Checks

- The implementation request has one clear outcome, explicit scope, and out-of-scope items.
- You reviewed the agent's plan before edits and personally inspected its diff.
- You ran the relevant verification commands and recorded their real results.
- No secrets or personal health data were included in prompts or generated fixtures.

## Done when
You have completed one plan-first agent-assisted change, can explain the difference between `AGENTS.md` guidance and a task prompt, and have reviewed and verified the resulting change yourself.
