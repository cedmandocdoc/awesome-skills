# Deploying Application

## Overview

Use to set up releases, to repair them, or to say what is left. A workflow that releases on every merge comes out, and a `DEPLOYMENT.md` that guides the user through what can't be automated.

## Prerequisites

`check-supabase.yml`, per [scaffolding-application.md](./scaffolding-application.md) → **Check every pull request**. The release runs it first. A backend that keeps its own way of working leaves out the step that compares the schema files.

## Guidelines

### How a release works

| Who | Does |
| --- | --- |
| GitHub Actions, on a merge to the production branch that touches the Supabase folder | Runs the check, then sends the migrations, settings, secrets, Edge Functions and buckets |
| The user | Creates the token, sets the secrets, and does the other steps of `DEPLOYMENT.md` |

- There is one online project, production.
- GitHub Actions is used, not [Supabase's GitHub integration](https://supabase.com/docs/guides/deployment/branching/github-integration.md). That one can't wait for our other jobs, and can't run some changes.
- The order is: the database, then the Edge Functions, then the apps.
- A removal waits for a later release, when no installed app uses the old part any more. Every database change must work with the apps people have now.

### Files

| File | Our way |
| --- | --- |
| `.github/workflows/deploy-supabase.yml` | Copy [`../assets/deploy-supabase.yml`](../assets/deploy-supabase.yml). Leave out the lines for secrets, functions or buckets while the config has none. Pin each action that isn't GitHub's own to a commit, with its version in a comment |
| `<supabase folder>/DEPLOYMENT.md` | Copy [`../assets/deployment.md`](../assets/deployment.md), with one row for each secret and only the steps this app needs. When another tool wrote a file with this name, ask where ours goes |

Every command that reaches the online project carries `--remote=<ref>`, and `--yes` when it changes something. Without `--remote`, a database command changes the local copy, and still passes.

### The access token

`SUPABASE_ACCESS_TOKEN` is the token the release works with. The database password isn't needed.

1. Show the user the permissions in [`../assets/ci-token-permissions.tsv`](../assets/ci-token-permissions.tsv) as a table. Rows marked `always` apply. The others apply when the config has that section: `db` for `db.settings`, `network` for `db.network_restrictions`, `ssl` for `db.ssl_enforcement`. When a name appears twice, show the higher level.
2. The user creates it at https://supabase.com/dashboard/account/tokens and sets it as a secret of the GitHub repository. It must reach the production project. What else it reaches is the user's choice.
3. From the repo's root, run `bash <this skill>/scripts/probe-ci-token.sh <ref>`, followed by the other marks that apply. It tries each permission on a throwaway branch, changes nothing online, and deletes the branch.

| Exit | Meaning |
| --- | --- |
| 0 | The token is ready |
| 1 | The secret or a permission is missing. Show which |
| 2 | The check itself didn't run |

### 1. Find the values

Read the repo, and make one assumption for each value.

| Value | Where to look |
| --- | --- |
| Production branch | The remote's default branch |
| Online project | `remotes.production` in the config, else `supabase projects list`, else a new one with a name, an organization and a region |
| Addresses of the released apps | The hosts and schemes in the apps' own configs |
| Mail server | The provider the repo already uses, else unknown |
| Secrets | Every `env(NAME)` in the config, and every `Deno.env.get` in `functions/` except `SUPABASE_*` |
| Database version | `db.major_version` in the config must match the online project |

### 2. Confirm

Show one table: value, assumption, where it came from. For an existing project, first write its own settings into the config with `supabase config pull --remote=<ref> --remote-label production`. Then add what `supabase config diff --remote=<ref>` says will change. Wait for the user's answer.

### 3. Set up

1. Create the project when there is none, with `supabase projects create`. Keep no copy of the database password.
2. Write the production block, per [changing-settings.md](./changing-settings.md).
3. Write the two files. Fill in every `{{…}}`.

### 4. Tell the user

- The files to commit and merge, and that a release fails while a secret is missing, and names it.
- Every step of `DEPLOYMENT.md` still open, with its How.
- After the merge: whether the run passed. Then `supabase migration list --remote=<ref>` and `supabase functions list --remote=<ref>` show what is online.

When a step is finished, set its Status.

## Check

- `supabase config validate` passes.
- A search for `{{` in the two files finds only GitHub's own `${{`.
- Every `env(NAME)` in the config is in the workflow, in `env` and in the loop, and has a row in `DEPLOYMENT.md`.
