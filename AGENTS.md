## Product definition

Build a personal health diary with manual sleep and exercise entry, trend reports, and an AI assistant that answers questions using structured diary data and optional text notes. The assistant supports text/voice input, configurable text/voice output, follow-up context, and starting/finishing conversations.

## Technology choices

- **App:** Expo + React Native + TypeScript for iOS, Android, and web. (apps/mobile)
- **API:** Node.js + TypeScript + Express. (apps/api)
- **Database:** PostgreSQL locally through Docker Compose, then a managed PostgreSQL service on Azure, AWS, or Google Cloud.
- **Data access:** Prisma migrations and routine queries. Keep date rules and business logic in tested service functions.
- **Tests:** Vitest for API and unit logic; React Native Testing Library for UI; PostgreSQL integration tests against a dedicated test database.
- **AI:** hosted LLM called from the backend only. SQL handles numeric metrics; RAG retrieves text notes. Start with synthetic data.
- **Coding agents:** repository-level `AGENTS.md`, focused task prompts, small reviewable changes, and human-run verification. Add skills, MCP, or subagents only when a repeated workflow or external integration needs them.

## Project roadmap
Roadmap can be found in the Lessons/ProjectPlan.md file