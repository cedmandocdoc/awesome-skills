---
name: building-tests
id: b315ad43-eba0-4d22-9784-9b8765b42360
description: Writes and maintains end-to-end tests that sit outside the apps, use them as a person would, and prove that people can finish the main things a product is for, in every app that is needed for it — with Playwright, and Maestro for the steps on a phone. Use when the user asks for end-to-end or E2E tests, or a test of a whole flow, user journey, or path across apps, or when setting up, writing, changing, running, or fixing tests in an `e2e/` folder.
metadata:
  version: "2.1.0"
---

# Building Tests

- **Definition:** writes and maintains end-to-end tests. They sit outside the apps, use them as a person would, and prove that people can finish the main things the product is for, in every app that is needed for it.
- **In scope:** which paths get a test, where the files go, test data and signing in, paths that cross apps, and when the tests run.
- **Out of scope:** tests of one function, one component or the database, and how Playwright and Maestro work (Playwright's own skill and Maestro's docs explain it).
- **Already decided:** Playwright runs every test, on top of its official skill, and Maestro does the steps on a phone. The backend is a real one, on this computer. No fixed form of specification is needed.

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Playwright's own skill, [`playwright-cli`](https://github.com/microsoft/playwright-cli/tree/main/skills/playwright-cli) | user | required | Write, Run | It is among the project's skills or the user's, found by `name` | `npx skills add microsoft/playwright-cli --skill playwright-cli` |
| Maestro | user | required | A path has a step on a phone | `maestro --version` succeeds | https://docs.maestro.dev/maestro-cli/how-to-install-maestro-cli |
| Emulator or simulator | user | required | A path has a step on a phone | `maestro list-devices` shows one | [Android](https://developer.android.com/studio/run/managing-avds) or [iOS](https://developer.apple.com/documentation/xcode/installing-additional-simulator-runtimes) |
| Maestro's tools for agents | user | optional | A path has a step on a phone | The tool `inspect_screen` is available | https://docs.maestro.dev/get-started/maestro-mcp |
| Test folder | auto | required | Write, Run | `e2e/playwright.config.ts` exists and covers every app that the path needs | [setting-up-tests.md](references/setting-up-tests.md) |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Run tests only against a backend on this computer. They create accounts and data.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-tests", "Is building-tests ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Write | "Test that a customer can book and the shop can approve", "Which flows need a test?", "Update the tests for this feature" | [writing-test.md](references/writing-test.md) |
| Run | "Run the end-to-end tests", "Why does this test fail?", "This test fails only sometimes" | [running-tests.md](references/running-tests.md) |
