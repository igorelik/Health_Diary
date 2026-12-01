# Health Diary learning project

A step-by-step learning project for a cross-platform health diary with a Node.js API, PostgreSQL, and an AI assistant. The lessons also teach how to configure and work effectively with coding agents.

Start with [`Lessons/ProjectPlan.md`](Lessons/ProjectPlan.md). The lesson titles below link directly to their detailed guides.

## Phase 1 — Environment and agent setup

- [Lesson 01 — Set up the development environment](Lessons/Lesson01-Setup-Development-Environment/lesson.md)
- [Lesson 02 — Create the app workspace](Lessons/Lesson02-Scaffold-Monorepo/lesson.md)
- [Lesson 03 — Configure the project for coding agents](Lessons/Lesson03-Configure-Coding-Agents/lesson.md)
- [Lesson 04 — Work effectively with coding agents](Lessons/Lesson04-Work-With-Coding-Agents/lesson.md)
- [Lesson 05 — Add TypeScript and quality checks](Lessons/Lesson05-TypeScript-Quality-CI/lesson.md)
- [Lesson 06 — Run PostgreSQL locally](Lessons/Lesson06-Local-PostgreSQL/lesson.md)

## Phase 2 — API and data

- [Lesson 07 — Build the first API endpoint](Lessons/Lesson07-API-Health-Endpoint/lesson.md)
- [Lesson 08 — Connect Prisma and create the data model](Lessons/Lesson08-Prisma-Schema-Migrations/lesson.md)
- [Lesson 09 — Validate requests and standardize errors](Lessons/Lesson09-Validation-Error-Handling/lesson.md)
- [Lesson 10 — Implement sleep-entry API operations](Lessons/Lesson10-Sleep-Entry-API/lesson.md)
- [Lesson 11 — Implement exercise-entry API operations](Lessons/Lesson11-Exercise-Entry-API/lesson.md)

## Phase 3 — Cross-platform diary

- [Lesson 12 — Create the React Native app shell](Lessons/Lesson12-Expo-App-Shell/lesson.md)
- [Lesson 13 — Connect the app to the API](Lessons/Lesson13-API-Client-Loading-States/lesson.md)
- [Lesson 14 — Build the sleep diary screen](Lessons/Lesson14-Sleep-Entry-UI/lesson.md)
- [Lesson 15 — Build the exercise diary screen](Lessons/Lesson15-Exercise-Entry-UI/lesson.md)

## Phase 4 — Reports

- [Lesson 16 — Define reporting date ranges](Lessons/Lesson16-Reporting-Calendar-Rules/lesson.md)
- [Lesson 17 — Add sleep and exercise summaries](Lessons/Lesson17-Reporting-Summaries/lesson.md)
- [Lesson 18 — Display diary trends](Lessons/Lesson18-Reporting-Charts/lesson.md)

## Phase 5 — AI assistant

- [Lesson 19 — Connect a hosted LLM safely](Lessons/Lesson19-LLM-Provider-Adapter/lesson.md)
- [Lesson 20 — Translate questions into safe query plans](Lessons/Lesson20-AI-Query-Plan/lesson.md)
- [Lesson 21 — Generate answers from computed metrics](Lessons/Lesson21-AI-Grounded-Answers/lesson.md)
- [Lesson 22 — Add notes and retrieval augmented generation](Lessons/Lesson22-Notes-RAG/lesson.md)
- [Lesson 23 — Add conversations and follow-up context](Lessons/Lesson23-Conversation-History/lesson.md)
- [Lesson 24 — Evaluate retrieval and answers](Lessons/Lesson24-AI-Evaluation/lesson.md)

## Phase 6 — Voice and release readiness

- [Lesson 25 — Add voice input and spoken answers](Lessons/Lesson25-Voice-Input-Output/lesson.md)
- [Lesson 26 — Protect user data and API access](Lessons/Lesson26-Authentication-Privacy/lesson.md)
- [Lesson 27 — Verify platforms and prepare deployment](Lessons/Lesson27-Cross-Platform-Deployment/lesson.md)

## Project structure

- `apps/api/` — Node.js API workspace.
- `apps/mobile/` — React Native mobile app workspace.
- `Lessons/ProjectPlan.md` — progress checklist and roadmap.
- `Lessons/LessonNN-Name/lesson.md` — detailed guide for each lesson.

The root `package.json` defines both apps as npm workspaces. Run `npm install` once
from the repository root to install dependencies and create the root lockfile.
Run app scripts from the root with the workspace name, for example:

```sh
npm run <script> --workspace=@health-diary/api
npm run <script> --workspace=@health-diary/mobile
```

Each app's `package.json` will define its own scripts as those features are added.

## Local prerequisites

See Lesson 01 for setup. Lesson 06 introduces the local PostgreSQL container.
