## Product definition

Build a personal health diary with manual sleep and exercise entry, trend reports, and an AI assistant that answers questions using structured diary data and optional text notes. The assistant supports text/voice input, configurable text/voice output, follow-up context, and starting/finishing conversations.

## Technology choices

- **App:** Expo + React Native + TypeScript for iOS, Android, and web. (apps/mobile)
- **API:** Node.js + TypeScript + Express. (apps/api)
- **Database:** PostgreSQL locally through Docker Compose, then a managed PostgreSQL service on Azure, AWS, or Google Cloud.
- **Data access:** Prisma migrations and routine queries. Keep date rules and business logic in tested service functions.
- **Tests:** Vitest for API and unit logic; React Native Testing Library for UI; PostgreSQL integration tests against a dedicated test database.
- **AI:** hosted LLM called from the backend only. SQL handles numeric metrics; RAG retrieves text notes. Start with synthetic data.
- **Privacy:** use synthetic data for development; do not include real health data or secrets in prompts, fixtures, logs, or commits. Keep credentials out of source control.
- **Coding agents:** inspect relevant files and tests before editing. For code changes, write or update tests before implementation, then run the relevant checks. Keep changes focused and reviewable. Report changed files, verification performed and results, and any remaining issues. Do not commit, push, deploy, or access external systems unless explicitly requested.

## Project roadmap
See [Lessons/ProjectPlan.md](Lessons/ProjectPlan.md) for the roadmap and the relevant lesson guide for task-specific requirements.
