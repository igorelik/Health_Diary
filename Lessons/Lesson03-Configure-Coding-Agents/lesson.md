# Lesson 03 — Configure the project for coding agents

## Goal
Give coding agents durable, focused project context and a repeatable task-and-review workflow before feature development begins.

## Steps
1. In the repository root, create `AGENTS.md`. Keep it concise and project-specific. Include the app purpose, stack, key directories, privacy constraints, expected test-first workflow, and a rule to inspect before editing and report changed files and verification results.
2. Point agents to `Lessons/ProjectPlan.md` for the roadmap and the relevant lesson guide for the current task. Avoid copying the full roadmap or every lesson into `AGENTS.md`; focused instructions are easier to keep current.
3. Add `docs/agent-task-template.md` with this reusable structure:

   - **Context to read:** root `AGENTS.md`, project plan, the selected lesson, and relevant source/tests.
   - **Goal:** one observable outcome.
   - **Scope:** files/areas that may change.
   - **Out of scope:** adjacent features and unrelated cleanup.
   - **Acceptance checks:** behavior and edge cases.
   - **Verification:** exact commands to run, once known.
   - **Workflow:** inspect and summarize; propose a plan; implement only the agreed scope; run checks; report files changed, results, and remaining issues. Do not commit, push, deploy, or access external systems unless explicitly requested.
4. Ask your coding agent to do a read-only orientation: read the instructions and plan, summarize the architecture and constraints, and make no changes. Check whether the summary is accurate. This is a simple way to confirm it found the repository guidance.
5. Use the template for one small documentation-only task. Ask for a plan first, review the proposed scope, then let the agent edit. Inspect `git diff`, run `git diff --check`, and confirm only expected files changed.
6. Keep root guidance short. Add a nested `AGENTS.md` under `apps/api` or `apps/mobile` only when that area has distinct rules worth repeating. Update instructions when a mistake or review comment recurs; do not add a new rule for a one-off issue.
7. Add exact verification commands to `AGENTS.md` after Lesson 05 defines them. Keep scripts/linters/tests as enforcement; instructions should tell the agent what to do, while tooling checks what can be checked mechanically.

## Agent task prompt example

```text
Read the repository AGENTS.md, Lessons/ProjectPlan.md, and the guide for the selected lesson.
First inspect the relevant files and summarize the current state, proposed file changes, and verification commands. Do not edit yet.

Goal: [one observable outcome]
Scope: [allowed files or area]
Out of scope: [nearby work to leave alone]
Acceptance checks: [observable behavior and edge cases]

After I confirm the plan, implement only this task. Run the listed checks, inspect your own diff, and report changed files, test output, and unresolved issues. Do not commit, push, deploy, or use real health data or secrets.
```

## What belongs where
- `AGENTS.md`: durable repository rules, architecture map, privacy constraints, and verification expectations.
- `Lessons/ProjectPlan.md` and lesson guides: product scope, roadmap, task-specific acceptance criteria.
- The current prompt/template: one task's goal, scope, non-goals, and checks.
- Scripts and CI: mechanical enforcement such as format, lint, type-check, and tests.
- Skills can be considered later for a workflow that repeats and needs richer reusable steps. MCP is for authorized external systems; this local app does not need an MCP server to build its own code. Add subagents only when a task can be cleanly split and independently reviewed.

## Checks
Confirm the coding agent can summarize the correct project instructions without editing files. For the documentation exercise, verify the diff is limited to the intended documentation, `git diff --check` passes, and no secrets or personal health data appear in the prompt or files.

## Done when
A concise root `AGENTS.md` and reusable task template exist, an agent has completed a read-only orientation, and you have personally reviewed one bounded agent-assisted documentation change.
