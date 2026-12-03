# Health Diary — Project Plan and Lesson Checklist

This plan is the index for the step-by-step learning project. Complete lessons in order and tick a box only after the lesson's completion checks pass. Each lesson has its own folder and detailed guide.

## Product definition

Build a personal health diary with manual sleep and exercise entry, trend reports, and an AI assistant that answers questions using structured diary data and optional text notes. The assistant supports text/voice input, configurable text/voice output, follow-up context, and starting/finishing conversations.

## Technology choices

- **App:** Expo + React Native + TypeScript for iOS, Android, and web.
- **API:** Node.js + TypeScript + Express.
- **Database:** PostgreSQL locally through Docker Compose, then a managed PostgreSQL service on Azure, AWS, or Google Cloud.
- **Data access:** Prisma migrations and routine queries. Keep date rules and business logic in tested service functions.
- **Tests:** Vitest for API and unit logic; React Native Testing Library for UI; PostgreSQL integration tests against a dedicated test database.
- **AI:** hosted LLM called from the backend only. SQL handles numeric metrics; RAG retrieves text notes. Start with synthetic data.
- **Coding agents:** repository-level `AGENTS.md`, focused task prompts, small reviewable changes, and human-run verification. Add skills, MCP, or subagents only when a repeated workflow or external integration needs them.

## How to use this checklist

- Work sequentially. Each lesson guide includes a goal, concrete steps, checks, and a definition of done.
- Use coding agents on bounded tasks: inspect and plan first, agree on scope, review the diff, and run checks yourself.
- Keep changes small and commit a working checkpoint at the end of each lesson with a descriptive message.
- Run formatting, lint, type-check, and relevant tests before marking a lesson complete.
- Tell Codex **“Lesson N complete”** when ready for review. Codex will help review the outcome, tick the lesson, and draft a LinkedIn post about what you learned. Review and edit any post before sharing it.
- Git repository setup is already handled in this project. There is no separate lesson for `git init`; Git usage and review habits are practiced throughout.

## Phase 1 — Environment and agent setup

- [x] **Lesson 01 — Set up the development environment** ([guide](Lesson01-Setup-Development-Environment/lesson.md))
- [x] **Lesson 02 — Create the app workspace** ([guide](Lesson02-Scaffold-Monorepo/lesson.md))
- [x] **Lesson 03 — Configure the project for coding agents** ([guide](Lesson03-Configure-Coding-Agents/lesson.md))
- [ ] **Lesson 04 — Work effectively with coding agents** ([guide](Lesson04-Work-With-Coding-Agents/lesson.md))
- [x] **Lesson 05 — Add TypeScript and quality checks** ([guide](Lesson05-TypeScript-Quality-CI/lesson.md))
- [ ] **Lesson 06 — Run PostgreSQL locally** ([guide](Lesson06-Local-PostgreSQL/lesson.md))

## Phase 2 — API and data

- [ ] **Lesson 07 — Build the first API endpoint** ([guide](Lesson07-API-Health-Endpoint/lesson.md))
- [ ] **Lesson 08 — Connect Prisma and create the data model** ([guide](Lesson08-Prisma-Schema-Migrations/lesson.md))
- [ ] **Lesson 09 — Validate requests and standardize errors** ([guide](Lesson09-Validation-Error-Handling/lesson.md))
- [ ] **Lesson 10 — Implement sleep-entry API operations** ([guide](Lesson10-Sleep-Entry-API/lesson.md))
- [ ] **Lesson 11 — Implement exercise-entry API operations** ([guide](Lesson11-Exercise-Entry-API/lesson.md))

## Phase 3 — Cross-platform diary

- [ ] **Lesson 12 — Create the React Native app shell** ([guide](Lesson12-Expo-App-Shell/lesson.md))
- [ ] **Lesson 13 — Connect the app to the API** ([guide](Lesson13-API-Client-Loading-States/lesson.md))
- [ ] **Lesson 14 — Build the sleep diary screen** ([guide](Lesson14-Sleep-Entry-UI/lesson.md))
- [ ] **Lesson 15 — Build the exercise diary screen** ([guide](Lesson15-Exercise-Entry-UI/lesson.md))

## Phase 4 — Reports

- [ ] **Lesson 16 — Define reporting date ranges** ([guide](Lesson16-Reporting-Calendar-Rules/lesson.md))
- [ ] **Lesson 17 — Add sleep and exercise summaries** ([guide](Lesson17-Reporting-Summaries/lesson.md))
- [ ] **Lesson 18 — Display diary trends** ([guide](Lesson18-Reporting-Charts/lesson.md))

## Phase 5 — AI assistant

- [ ] **Lesson 19 — Connect a hosted LLM safely** ([guide](Lesson19-LLM-Provider-Adapter/lesson.md))
- [ ] **Lesson 20 — Translate questions into safe query plans** ([guide](Lesson20-AI-Query-Plan/lesson.md))
- [ ] **Lesson 21 — Generate answers from computed metrics** ([guide](Lesson21-AI-Grounded-Answers/lesson.md))
- [ ] **Lesson 22 — Add notes and retrieval augmented generation** ([guide](Lesson22-Notes-RAG/lesson.md))
- [ ] **Lesson 23 — Add conversations and follow-up context** ([guide](Lesson23-Conversation-History/lesson.md))
- [ ] **Lesson 24 — Evaluate retrieval and answers** ([guide](Lesson24-AI-Evaluation/lesson.md))

## Phase 6 — Voice and release readiness

- [ ] **Lesson 25 — Add voice input and spoken answers** ([guide](Lesson25-Voice-Input-Output/lesson.md))
- [ ] **Lesson 26 — Protect user data and API access** ([guide](Lesson26-Authentication-Privacy/lesson.md))
- [ ] **Lesson 27 — Verify platforms and prepare deployment** ([guide](Lesson27-Cross-Platform-Deployment/lesson.md))

## Possible later diary fields

Mood, energy, notes, wake time, bedtime, or optional context tags. Add fields when a defined user flow or report needs them.
