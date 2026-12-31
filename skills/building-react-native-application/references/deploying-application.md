# Deploying Application

## Overview

Use to set up releases, to repair them, or to say what is left. A workflow that builds and submits the app comes out, and a `DEPLOYMENT.md` with what only the user can do.

## Prerequisites

Expo's own skill, `eas-app-stores`, is the base. Read it first, and its file for each store when something goes wrong there.

## Guidelines

### Where we differ from Expo's skill

Our way wins.

| Part | It says | Our way |
| --- | --- | --- |
| What starts a release | Expo Workflows, on a version tag | GitHub Actions, on every push to the production branch that touches the app. The pull request and the release run the same checks |
| Build profiles | `development` and `production` | Only `production` |
| Store keys | Kept on Expo, or a key file named in `eas.json` | Kept on Expo. The user adds them with `eas credentials` in their own terminal |
| Google Play track | `production` for a public release | Always `internal`. The user promotes the build after testing it |

### 1. Confirm the values

Find each value in the repo, and make one assumption where it is missing. Show one table: value, assumption, where it came from. Wait for the user's answer.

- The app folder, its platforms, the version, the bundle ID and the Android package. Say that both IDs can't change after the first release.
- The Expo account and project.
- The production branch, the package manager and the Node version.
- The value of each `EXPO_PUBLIC_*` name in `src/libs/env.ts` for the released app.
- Whether the app has encryption of its own, beyond HTTPS.
- The Apple Team ID and the App Store Connect app ID, when they exist already.

### 2. Write the files

Link the Expo project with `npx eas-cli@latest init`. Fill in every `{{…}}`, and leave out a platform the app doesn't have. Run `eas` commands with `--non-interactive`. When one still needs an answer, a step of `DEPLOYMENT.md` is open: stop and name it.

| File | Official docs | Our way |
| --- | --- | --- |
| `<app>/eas.json` | [All settings](https://docs.expo.dev/eas/json.md) | As in **Examples**. The `EXPO_PUBLIC_*` values stand here, because they ship inside the app and are no secrets. In a repo that uses pnpm, `pnpm` beside `node` holds the repo's pnpm version. For an app already in a store, the user first sets the last build number with `eas build:version:set` |
| The app config | [`usesNonExemptEncryption`](https://docs.expo.dev/versions/latest/config/app.md) | Holds the encryption answer. Testers can't open a build without it |
| `<app>/store.config.json` | [Its schema](https://docs.expo.dev/eas/metadata/schema.md) | Holds the App Store texts. For an app that is already in App Store Connect, start from `eas metadata:pull` |
| `.github/workflows/deploy-<name>.yml` | [Builds from CI](https://docs.expo.dev/build/building-on-ci.md) | Copy [`../assets/deploy.yml`](../assets/deploy.yml). `<name>` is the app's folder name. Pin each action that isn't GitHub's own to a commit, with its version in a comment. Use the repo's package manager. Add the path of each workspace package the app imports |
| Each workflow that checks pull requests | [Reusing workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows) | It starts on `pull_request` and `workflow_call`, so that the release runs it too. When the repo has none, write one that runs the app's lint, types and tests, and `npx expo-doctor` |
| `<app>/DEPLOYMENT.md` | | Copy [`../assets/deployment.md`](../assets/deployment.md). When another tool wrote a file with this name, ask where ours goes |

### 3. Tell the user

- What to merge, and that a release fails while a key in `DEPLOYMENT.md` is missing.
- Every step of `DEPLOYMENT.md` that is still open.
- That each release uses one iOS and one Android build of their Expo plan.

When the user finishes a step, write what they give into `eas.json` and set the step's Status.

### 4. After a merge

Follow the builds on Expo with `eas build:list`, not only the run on GitHub: the run is green as soon as the builds have started. When one fails, repair what is in the repo, and tell the user what only they can repair.

## Examples

`eas.json`, filled in:

```json
{
  "cli": { "appVersionSource": "remote" },
  "build": {
    "production": {
      "node": "24.12.0",
      "autoIncrement": true,
      "env": { "EXPO_PUBLIC_API_URL": "https://api.example.com" }
    }
  },
  "submit": {
    "production": {
      "ios": { "ascAppId": "1234567890", "appleTeamId": "AB12XYZ34S" },
      "android": { "track": "internal" }
    }
  }
}
```

## Check

- `npx expo-doctor` passes, and so does `npx eas-cli@latest config --platform <platform> --profile production --non-interactive` for each platform.
- `npx eas-cli@latest metadata:lint` accepts the App Store texts.
- A search for `{{` in the files finds only GitHub's own `${{`.
- Every name in `src/libs/env.ts` is in `eas.json`.
- `deploy` needs a job for each workflow that checks pull requests.
