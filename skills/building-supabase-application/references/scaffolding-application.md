# Scaffolding Application

## Overview

Use when a repo has no Supabase folder yet. A local backend comes out that is closed by default, and checked on every pull request.

## Guidelines

### 1. Create the folder

1. Install `supabase` as a dev dependency of the root `package.json`.
2. Run `supabase init`. The folder is `apps/supabase/` when the repo has `apps/`, else `supabase/`.
3. In the config, set `project_id` to the app's name. Two projects with the same `project_id` share their local containers.
4. Remove every `env(…)` line the app doesn't use. A new config has seven, and the release asks for a value for each.

### 2. Close everything

1. Copy [`../assets/defaults.sql`](../assets/defaults.sql) and [`../assets/raise_error.sql`](../assets/raise_error.sql) to `schemas/`.
2. Copy [`../assets/access_guard_test.sql`](../assets/access_guard_test.sql) to `tests/`.
3. Run `supabase start`, then write the first migration per [changing-database.md](./changing-database.md) → **Change the schema**.

### 3. Check every pull request

Copy [`../assets/check-supabase.yml`](../assets/check-supabase.yml) to `.github/workflows/`.

| Part | Our way |
| --- | --- |
| `{{SUPABASE_ROOT}}`, `{{WORKING_DIRECTORY}}` | The Supabase folder, `apps/supabase`, and the folder that holds it, `apps` |
| `{{LOCKFILE}}` | The root lockfile. It sets the version of Supabase's tool. The action can't read the one of Yarn: there, give it the same `version` by hand |
| Types | One `gen types` line for each copy. Remove the step while there is no copy |
| Deno and the Edge Functions | Remove both steps while there is no function |
| Actions that aren't GitHub's own | Pin each to a commit, with its version in a comment |

### 4. Tell the next agent

Add a line to the repo's `AGENTS.md`: "`<supabase folder>` follows building-supabase-application. Load it before changing files there."

## Check

- Every command under [supabase-app-contract.md](./supabase-app-contract.md) → **Check** that applies passes.
- A search for `env(` in the config finds only names the app uses.
- A search for `{{` in the workflow finds nothing.
