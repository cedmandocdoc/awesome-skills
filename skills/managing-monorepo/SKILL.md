---
name: managing-monorepo
id: e0e993e7-a5f9-4bea-9923-166b503df045
description: Sets up a repository for several apps with pnpm and Turborepo, the official way, with one root command per app, such as `pnpm web:dev`. Use when starting a project that will hold more than one app, such as a web and a phone app, when turning a repository into a monorepo, or, in a repository with `pnpm-workspace.yaml` and `turbo.json`, when adding an app or a shared package, or adding or renaming a script in one.
metadata:
  version: "3.0.0"
---

# Managing Monorepo

- **Definition:** sets up a repository for several apps with pnpm and Turborepo, the official way, with one root command per app.
- **In scope:** starting the repository, adding an app or a shared package, and naming the root commands.
- **Out of scope:** what goes inside an app, tests, and releases.
- **Already decided:** pnpm, Turborepo, and root commands named per app.

## Workflow

1. **Recipe** — match one **Recipes** row; open every file in its Read column.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Start, add, or name a command | "Start a project with a web and a phone app", "Share this code between the apps", "Add a test script to the web app" | [managing-workspace.md](references/managing-workspace.md) |
