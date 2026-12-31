# Deploying Application

## Overview

Use to put an app online, to change what it uses on Cloudflare, or to repair or undo a release. A config and a workflow come out, and a list of what only the user can do.

## Guidelines

### 1. Set up the app

Follow `cf-cli`, then settle these parts our way. Learn each part from the official docs. Where they differ, our way wins.

| Part | Official docs | Our way |
| --- | --- | --- |
| Account | [Account defaults](https://developers.cloudflare.com/cf/projects/cloudflare-config/#set-account-defaults) | `accountId` stands in `cloudflare.config.ts`, so that every command and the release reach the same account. Ask when the user has several |
| Database and storage | [Bindings](https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings) | Create each one once with `cf`, after the user confirms, and write its ID or name in the config. The release creates none, because `cf` [doesn't write the ID back](https://developers.cloudflare.com/cf/projects/#deploy) |
| Secret | [Secrets](https://developers.cloudflare.com/cf/wrangler/reference/#secrets) | Its name stands in the config as `bindings.secret()` and in the workflow. Its value is a GitHub repository secret with the same name |
| Value that only this computer uses | [Modes](https://developers.cloudflare.com/cf/projects/#modes) | Name it in the config with `mode === "development" && bindings.text("")`. Without that, `.dev.vars` drops it silently |
| Public value that the build needs, such as `VITE_API_URL` | [Build variables](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#environment-variables) | In the workflow, at the build step. Git ignores every `.env*` file |

### 2. Set up the release

GitHub Actions does the release, so that it can run the project's own checks first.

Copy [`../assets/deploy.yml`](../assets/deploy.yml) to `.github/workflows/deploy-<app>.yml`. Fill in the `{{ }}`, use the project's package manager, and leave out the lines for a database or secrets while the app has none.

| Rule | Reason |
| --- | --- |
| The release first runs every check that a pull request runs, end-to-end tests too | Something that fails a check never goes online |
| Each check workflow starts on `pull_request` and `workflow_call`. When the project has none, write one that runs its own lint, type and test scripts | The release and the pull request run the same file |
| Keep the order of the file: checks, build, database, deploy | A step that fails stops the ones after it |
| A database change must work with the version that is online now | The database changes before the new version is there |

### 3. Say what the user must do

In the chat, with a link for each step:

- Create an [account API token](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/) and set it as the GitHub secret `CLOUDFLARE_API_TOKEN`. List the [permissions](https://developers.cloudflare.com/workers/authorization/workers/) that this app's config needs.
- Set each other secret that `gh secret list` doesn't show, and say where its value comes from.
- Merge.

### 4. After the merge

Wait for the release, open the app's address, and tell the user what is online. When the release fails, read its log, repair what is in the repo, and tell the user what only they can repair.

To undo a release, revert its merge. That releases the version before. Database changes stay.

## Check

- `npx cf deploy --dry-run` passes in the app's folder.
- Every `bindings.secret()` in the config is in the workflow, in `env`, in the loop and in the secrets file.
- Every database and storage in the config has an ID or a name that exists in the account.
- The user has the list of what only they can do.
