# Deploying Application

## Overview

Use to set up releases, to repair them, or to say what is left. Files that build and submit the app on every push come out, and a `DEPLOYMENT.md` that guides the user through what can't be automated.

## Guidelines

### How a release works

| Who | Does |
| --- | --- |
| GitHub Actions, on a push to the production branch that touches the app | Starts a build of both platforms, and sends the App Store texts when they changed |
| Expo | Builds, signs, and submits to TestFlight and Google Play's internal testing |
| The user | Releases the tested build to everyone, in each store |

- There is one kind of build, `production`.
- GitHub Actions is used, not Expo Workflows. It sits beside the repo's other checks, and the Expo project needs no link to GitHub.

### Files

| File | Official docs | Our way |
| --- | --- | --- |
| `<app>/eas.json` | [All settings](https://docs.expo.dev/eas/json.md), [version numbers](https://docs.expo.dev/build-reference/app-versions.md) | As in **Examples**. In a repo that uses pnpm, `pnpm` beside `node` holds the repo's pnpm version, because Expo's servers otherwise use their own. Expo counts the builds; for an app already in a store, the user first sets the last number with `eas build:version:set`. The `EXPO_PUBLIC_*` values stand here, because they ship inside the app and are no secrets |
| `<app>/store.config.json` | [Its schema](https://docs.expo.dev/eas/metadata/schema.md) | Holds the App Store texts. For an app that is already in App Store Connect, start from `eas metadata:pull`. Google Play has no such file |
| `.github/workflows/deploy-<name>.yml` | [Builds from CI](https://docs.expo.dev/build/building-on-ci.md) | Copy [`../assets/deploy.yml`](../assets/deploy.yml). `<name>` is the app's folder name. Pin each action to a commit, with its version in a comment |
| `<app>/DEPLOYMENT.md` | Submitting to the [App Store](https://docs.expo.dev/submit/ios.md) and [Google Play](https://docs.expo.dev/submit/android.md) | Copy [`../assets/deployment.md`](../assets/deployment.md). When another tool wrote a file with this name, ask where ours goes |

### Keys

- `EXPO_TOKEN` is the only secret in GitHub, and the user sets it. It needs the **Developer** role on the account that owns the Expo project. What else it reaches is the user's choice.
- Signing and store keys stay on Expo. The user adds them with `eas credentials` in their own terminal, because it asks for their Apple password.
- Run every other `eas` command from the app's folder with `--non-interactive`. When one still needs an answer, a step of `DEPLOYMENT.md` is open: stop and name it.

### 1. Find the values

Read the repo, and make one assumption for each value.

| Value | Where to look |
| --- | --- |
| App folder | An app config beside a `package.json` with `expo` |
| Platforms, iOS bundle ID, Android package, version | The app config. When an ID is missing, build it from the company's domain and the app's name |
| Expo account and project | `extra.eas.projectId`, else a new project on the account of `eas whoami` |
| Production branch | The remote's default branch |
| Package manager, Node version | The lockfile, `packageManager`, `.nvmrc`, else the Node version in use |
| Paths that start a release | The app folder, the lockfile, and the workspace packages the app imports |
| `EXPO_PUBLIC_*` values for the released app | The names in `src/libs/env.ts`; the values from the repo, else unknown |
| Encryption of its own, beyond HTTPS | Assume none |
| Apple Team ID, App Store Connect app ID | `eas.json`, else unknown |
| App Store texts | `store.config.json`, else the requirements |

### 2. Confirm

Show one table: value, assumption, where it came from. Mark what is unknown, and what can't change after the first release: the bundle ID and the package name. Wait for the user's answer.

### 3. Set up

1. Link the Expo project with `eas init`.
2. Write the four files. Fill in every `{{…}}`, use the repo's own package manager, and leave out a platform the app doesn't have.
3. Write the encryption answer into the app config as [`ios.config.usesNonExemptEncryption`](https://docs.expo.dev/versions/latest/config/app.md). Our builds never ask for it, and testers can't open a build without it.

### 4. Tell the user

- The files to commit and merge, and that a push fails while a step of `DEPLOYMENT.md` is open.
- Every step of `DEPLOYMENT.md` still open, with its How.
- After the first push: the state of the builds on Expo, not only of the run on GitHub. The run is green as soon as the builds have started.

When the user finishes a step, write what they give into `eas.json` and set the step's Status.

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

- `npx expo-doctor` passes, and so does `eas config --platform <platform> --profile production --non-interactive` for each platform.
- `eas metadata:lint` accepts the App Store texts.
- A search for `{{` in the four files finds only GitHub's own `${{`.
- Every name in `src/libs/env.ts` is in `eas.json`.
