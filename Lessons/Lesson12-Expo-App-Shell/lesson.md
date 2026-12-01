# Lesson 12 — Create the React Native app shell

## Goal
Run the same starter app on web, iOS, and Android using Expo.

## Steps
1. Create the Expo app in `apps/mobile` with TypeScript using the current Expo project guidance.
2. Add a simple home screen with navigation placeholders for Diary, Reports, and Assistant.
3. Keep screens and reusable UI components in clear folders; keep API and platform logic out of screen components.
4. Add an app-level error boundary or fallback screen and a basic theme with readable colors and spacing.
5. Add a smoke test for the home screen. Start web and one available simulator/device to verify it launches.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Run the smoke test and launch the app in web plus at least one native platform. Record any simulator setup limitation.

## Done when
The app has navigation placeholders and starts without platform-specific code in the shared shell.
