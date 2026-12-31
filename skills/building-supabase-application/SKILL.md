---
name: building-supabase-application
id: 35def0a6-93b1-4d12-9c9d-c32fdaab2773
description: Makes every Supabase backend, and its release to production, come out with the same structure, by settling the choices the official docs leave open — folders, names, tables and who may reach them, database functions, Edge Functions, files, sign-in settings, tests, a check on every pull request, and a release through GitHub Actions. Use when creating a Supabase backend, when adding, changing or reviewing anything in a Supabase folder (`config.jsonc` or `config.toml` beside `migrations/`), or when releasing Supabase to production or fixing that release.
metadata:
  version: "2.0.0"
---

# Building Supabase Application

- **Definition:** makes every Supabase backend, and its release to production, come out with the same structure, by settling the choices the official docs leave open.
- **In scope:** folders, names, tables and who may read or change them, database functions, Edge Functions, where files and sign-in settings go, tests of the backend, and how a release is set up.
- **Out of scope:** what the app stores and who is allowed to do what (the requirements decide), how Supabase works (its docs and its own skills explain it), the apps that use the backend, and tests of whole flows.
- **Already decided:** Supabase, on top of its official skills. Everything is closed until a rule opens it. The release is part of this skill, and GitHub Actions does it.

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Supabase's own skills, [`supabase`](https://github.com/supabase/agent-skills/tree/main/skills/supabase) and [`supabase-postgres-best-practices`](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | user | required | All | Both are among the project's skills or the user's, found by `name` | `npx skills add supabase/agent-skills` |
| Docker | user | required | Create a backend, Database, Edge Function, Tests | `docker info` succeeds | https://docs.docker.com/get-started/get-docker/ |
| Deno | user | required | Edge Function | `deno --version` succeeds | https://docs.deno.com/runtime/getting_started/installation/ |
| GitHub CLI and repository | user | required | Release | `gh repo view` finds the repository | https://cli.github.com, then `gh auth login`; create the repository and push the project |
| Supabase login | user | required | Release | `npx supabase projects list` succeeds | `npx supabase login` |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [supabase-app-contract.md](references/supabase-app-contract.md).
3. **Recipe** — match every **Recipes** row the request touches; open every file in its Read column.

- An online project is changed only by the release workflow. The one exception is creating the project, after the user confirms.
- The user sets every secret. Read only the names of secrets, never their values.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-supabase-application", "Is building-supabase-application ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Create a backend | "Set up Supabase", "Add a backend to this app" | [scaffolding-application.md](references/scaffolding-application.md) |
| Database | "Add an orders table", "Only admins may edit events", "Rename this column", "Store uploads", "Book seats without overbooking" | [changing-database.md](references/changing-database.md), [writing-tests.md](references/writing-tests.md) |
| Edge Function | "Handle the Stripe webhook", "Call this service with our key", "Run this every night" | [building-edge-function.md](references/building-edge-function.md), [changing-database.md](references/changing-database.md), [writing-tests.md](references/writing-tests.md) |
| Settings | "Let people sign in with Google", "Set the redirect addresses", "Set up the mail server", "Add a secret" | [changing-settings.md](references/changing-settings.md) |
| Tests | "Prove a stranger can't read this", "Check Supabase on pull requests" | [writing-tests.md](references/writing-tests.md) |
| Release | "Deploy Supabase to production", "Which secrets does the release need?", "The Supabase deploy failed" | [deploying-application.md](references/deploying-application.md), [changing-settings.md](references/changing-settings.md) |
