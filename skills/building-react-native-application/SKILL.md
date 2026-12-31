---
name: building-react-native-application
id: ddfed93c-f419-4c5f-8832-85acc8f85f00
description: Makes every Expo app, and its release to the App Store and Google Play, come out with the same structure, by settling the choices the official docs leave open — folders, names, shared code, screens, links, data, forms, errors, UI parts, styling, tests and releases, on one fixed stack (TypeScript, React Navigation, TanStack Query and Form, Zod, `@rn-primitives`, NativeWind, Zustand). Use when creating an Expo app, when adding, changing, moving or reviewing code in an app whose `package.json` has `expo`, `@react-navigation/native`, and `nativewind`, or when releasing that app to TestFlight, the App Store, or Google Play.
metadata:
  version: "5.0.0"
---

# Building React Native Application

- **Definition:** makes every Expo app, and its release to the App Store and Google Play, come out with the same structure, by settling the choices the official docs leave open.
- **In scope:** the libraries, folders, names, shared code, where screens, links, data, forms, errors, UI parts and styling go, the lint rules, when to write a test, and how a release is set up.
- **Out of scope:** how the app looks and behaves (the requirements decide), how a library works (its docs explain it), the backend, tests of whole flows, and what is written on the store pages.
- **Already decided:** the libraries, the top-level folders, tabs drawn in code, and that the release is part of this skill. Expo's release skill and Callstack's React Navigation skill are the base. GitHub Actions starts the release.

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Callstack's skill, [`react-navigation`](https://github.com/callstackincubator/agent-skills/tree/main/skills/react-navigation) | user | required | Create an app, Build a feature | It is among the project's skills or the user's, found by `name` | `npx skills add callstackincubator/agent-skills --skill react-navigation` |
| Expo's own skill, [`eas-app-stores`](https://github.com/expo/skills/tree/main/plugins/expo/skills/eas-app-stores) | user | required | Release | It is among the project's skills or the user's, found by `name` | `npx skills add expo/skills --skill eas-app-stores` |
| Expo account | user | required | Release | `npx eas-cli@latest whoami` names the account | Sign up at https://expo.dev/signup, then `npx eas-cli@latest login` |
| GitHub CLI and repository | user | required | Release | `gh repo view` finds the repository | https://cli.github.com, then `gh auth login`; create the repository and push the project |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [native-app-contract.md](references/native-app-contract.md).
3. **Recipe** — match every **Recipes** row the request touches; open every file in its Read column.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-react-native-application", "Is building-react-native-application ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Create an app | "Create an Expo app in apps/mobile", "Add the lint rules to this app" | [scaffolding-application.md](references/scaffolding-application.md) |
| Build a feature | "Add a settings screen", "Fetch orders from the API", "Add a profile form", "Only managers may open Reports", "Open this screen from a link" | [building-feature.md](references/building-feature.md) |
| Build a UI part | "Add a dialog", "Build the select from the design", "Apply the design's colors", "The keyboard covers the input" | [building-ui-part.md](references/building-ui-part.md) |
| Place or share code | "Where does this file belong?", "Two features need this hook" | The contract is enough |
| Write a test | "Test the discount rule", "Should this have a test?" | [writing-tests.md](references/writing-tests.md) |
| Release | "Deploy the mobile app", "Submit to TestFlight", "The deploy workflow failed", "What is left before the release?" | [deploying-application.md](references/deploying-application.md) |
