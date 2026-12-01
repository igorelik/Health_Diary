# Lesson 25 — Add voice input and spoken answers

## Goal
Support speech while preserving text as the reliable fallback.

## Steps
1. Choose platform-compatible speech-to-text and text-to-speech capabilities. Check current Expo/native support and permissions before selecting packages.
2. Add a microphone control with clear recording, processing, cancel, and permission-denied states. Let users review/edit transcription before sending.
3. Add a setting for spoken answers, plus playback, stop, and interruption controls.
4. Do not record continuously. Avoid retaining audio unless the user explicitly chooses a feature that needs it and the retention behavior is documented.
5. Test permission denial, transcription failure, empty transcription, and voice setting persistence; manually test web, iOS, and Android.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Text-only use remains fully functional when speech APIs are unavailable or declined.

## Done when
Voice is optional, accessible, and tested on the platforms the app claims to support.
