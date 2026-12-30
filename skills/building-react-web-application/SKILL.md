---
name: building-react-web-application
id: 83101311-e63c-4973-811e-5a84cc1a9e19
description: Makes every Vite + React app come out with the same structure, by settling the choices the official docs leave open — folders, names, shared code, pages, data, forms, errors, UI parts, styling and tests, on one fixed stack (TypeScript, TanStack Router, Query and Form, Zod, Base UI, Tailwind CSS 4, Zustand). Use when creating a Vite + React app, or when adding, changing, moving or reviewing code in an app whose `package.json` has `vite` and `@tanstack/react-router`.
metadata:
  version: "4.0.0"
---

# Building React Web Application

- **Definition:** makes every Vite + React app come out with the same structure, by settling the choices the official docs leave open.
- **In scope:** the libraries, folders, names, shared code, where pages, data, forms, errors, UI parts and styling go, the lint rules, and when to write a test.
- **Out of scope:** how the app looks and behaves (the requirements decide), how a library works (its docs explain it), the backend, tests of whole flows, and deployment.
- **Already decided:** the libraries and the top-level folders.

## Workflow

1. **Contract** — read [web-app-contract.md](references/web-app-contract.md).
2. **Recipe** — match every **Recipes** row the request touches; open every file in its Read column.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Create an app | "Create a Vite + React app in apps/web", "Add the lint rules to this app" | [scaffolding-application.md](references/scaffolding-application.md) |
| Build a feature | "Add a settings page", "Fetch orders from the API", "Add a profile form", "Protect the dashboard", "Show a message when saving fails" | [building-feature.md](references/building-feature.md) |
| Build a UI part | "Add a dialog", "Build the select from the design", "Apply the design's colors", "Add dark mode" | [building-ui-part.md](references/building-ui-part.md) |
| Place or share code | "Where does this file belong?", "Two features need this hook" | The contract is enough |
| Write a test | "Test the discount rule", "Should this have a test?" | [writing-tests.md](references/writing-tests.md) |
