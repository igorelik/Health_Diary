# Lesson 01 — Set up the development environment

## Goal
Verify the tools needed to build and run the app locally.

## Steps
1. Install or verify Git, Docker Desktop, an editor, and the current Node.js LTS release. Use `node --version`, `npm --version`, `git --version`, and `docker --version` to record versions in `Lessons/setup-notes.md`.
2. Start Docker Desktop and run `docker info` to confirm the engine is available.
3. Open the repository root in your editor. Run `git status --short` and confirm the project files are visible.
4. Read the root README and this project plan. Do not install app dependencies yet.

## Agent workflow practice
The reusable task template is introduced in Lesson 03. For this setup lesson, you can give the agent a one-off, read-only task: “Inspect this lesson and tell me which tools to check and which version commands to run. Do not install software or change files.” Verify its suggestions yourself. This lesson should not require repository edits.

## Checks
All commands work, Docker is running, and the notes contain tool versions without secrets.

## Done when
You can explain which tool runs JavaScript, which runs containers, and where the app source will live.
