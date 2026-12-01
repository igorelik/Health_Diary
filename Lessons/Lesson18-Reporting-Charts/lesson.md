# Lesson 18 — Display diary trends

## Goal
Show trends that are understandable and accessible.

## Steps
1. Add report screens for sleep duration and exercise minutes/calories over selectable periods.
2. Choose a chart library compatible with Expo web and native, or begin with accessible platform-neutral bars.
3. Show units, date labels, missing-data gaps, and the selected period. Do not imply a missing entry means zero sleep/activity.
4. Add tests for data transformation into chart series and for empty state behavior.
5. Verify charts at phone and desktop widths and with accessibility labels.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
Use a fixture with known daily values and confirm the chart labels and totals match.

## Done when
Both reports render correct values and clearly distinguish missing data from zero.
