# Lesson 02 — Create the app workspace

## Goal
Create a small npm-workspaces monorepo for the API and cross-platform app.

## Steps
1. At the repository root, create `apps/api` and `apps/mobile`.
2. Add a root `package.json` with npm workspaces for `apps/*`; set the project to private.
3. Initialize a package in each app. Keep the API and mobile dependencies in their own packages.
4. Add a root README that shows the workspace layout and the commands you intend to add.
5. Review `git status`, stage only the intended source/configuration files, and make a descriptive commit.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Run `npm install` at the root and verify a single lockfile is created there. Confirm there are no nested lockfiles or committed `node_modules`.

## Done when
Both apps are represented as workspaces and a clean install works from the repo root.
