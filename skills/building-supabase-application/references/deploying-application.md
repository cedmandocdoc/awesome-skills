# Deploying Application

## Overview

Use to set up releases, to repair them, or to say what is left. A workflow that releases on every merge comes out, and a list of what only the user can do.

## Prerequisites

`check-supabase.yml`, per [scaffolding-application.md](./scaffolding-application.md) → **Check every pull request**. The release runs it first. A backend that keeps its own way of working leaves out the step that compares the schema files.

## Guidelines

### How a release works

On a merge to the production branch that touches the Supabase folder, GitHub Actions runs the check. Then it sends the migrations, settings, secrets, Edge Functions and buckets.

- There is one online project, production.
- GitHub Actions is used, not [Supabase's GitHub integration](https://supabase.com/docs/guides/deployment/branching/github-integration.md). That one can't wait for our check, and [can't run some changes](https://supabase.com/docs/guides/deployment/branching/github-integration.md#migrations).
- The order is: the database, then the Edge Functions, then the apps. The apps' releases don't wait for this one, so merge an app change that needs something new here after this release has finished.
- A removal waits for a later release, when no installed app uses the old part any more. Every database change must work with the apps people have now.

### 1. Confirm the values

Find each value in the repo, and make one assumption where it is missing. Show one table: value, assumption, where it came from. Wait for the user's answer.

- The production branch.
- The online project: `remotes.production` in the config, else one from `supabase projects list`, else a new one with a name, an organization, its plan and a region.
- The addresses of the released apps, and the mail server.
- The secrets: every `env(NAME)` in the config, and every `Deno.env.get` in `functions/` except `SUPABASE_*`.
- The database version: `db.major_version` in the config must match the online project.

For an existing project, first write its own settings into the config with `supabase config pull --remote=<ref> --remote-label production`. Then add to the table what `supabase config diff --remote=<ref>` says will change.

### 2. Set up

1. Create the project when there is none, with `supabase projects create`. Keep no copy of the database password: the release works with the token alone.
2. Write the production block, per [changing-settings.md](./changing-settings.md).
3. Copy [`../assets/deploy-supabase.yml`](../assets/deploy-supabase.yml) to `.github/workflows/`, and fill in every `{{…}}`. Leave out the lines for secrets, functions or buckets while the config has none. Pin each action that isn't GitHub's own to a commit, with its version in a comment.

Every command that reaches the online project carries `--remote=<ref>`, and `--yes` when it changes something. Without `--remote`, a database command changes the local copy, and still passes.

### 3. Say what the user must do

In the chat, with a link for each step. Leave out what is done already, or what this app doesn't need:

- Create a [token](https://supabase.com/dashboard/account/tokens) that reaches the production project, with the permissions below. Set it as the GitHub secret `SUPABASE_ACCESS_TOKEN`. What else it reaches is the user's choice.
- Set each other secret that `gh secret list` doesn't show, and say where its value comes from.
- Verify the sending domain at the mail provider.
- Decide on [backups](https://supabase.com/docs/guides/platform/backups.md): which ones there are depends on the plan, and uploaded files aren't in them.
- Merge.
- Make the first administrator: sign up in the app, then run the SQL you give them in the project's SQL editor.

The token's permissions:

| Level | Permissions |
| --- | --- |
| Read and write | Project settings, Database, Auth config, Data API config, Storage config, Edge Functions, Edge function secrets |
| Read only | API keys, API key secrets, Connection pooling, Add-ons, Database config, SSL enforcement, Network restrictions, Realtime config |

Database config, Network restrictions and SSL enforcement need **Read and write** when the config has `db.settings`, `db.network_restrictions` or `db.ssl_enforcement`.

### 4. After the merge

Wait for the release. Then `supabase migration list --remote=<ref>` and `supabase functions list --remote=<ref>` show what is online. Tell the user.

When it fails, read its log, repair what is in the repo, and tell the user what only they can repair, such as a missing permission. Then run it again: changes that are already online are skipped.

## Check

- `supabase config validate` passes.
- A search for `{{` in the workflow finds only GitHub's own `${{`.
- Every `env(NAME)` in the config is in the workflow, in `env` and in the loop.
- The user has the list of what only they can do.
