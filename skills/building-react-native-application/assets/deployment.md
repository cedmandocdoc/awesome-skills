---
doc_type: deployment
generated_by: building-react-native-application
---

# {{APP_NAME}} deployment

A push to `{{PRODUCTION_BRANCH}}` that touches the app runs every check, builds the app, and submits it to TestFlight and to Google Play's internal testing. Each time uses one iOS and one Android build of your [Expo plan](https://expo.dev/pricing).

Run the commands below in your own terminal, from `{{APP_FOLDER}}`.

## Once

| Step | How | Done when | Status |
| --- | --- | --- | --- |
| `EXPO_TOKEN` in GitHub | [Make a token](https://expo.dev/accounts/{{EXPO_ACCOUNT}}/settings/access-tokens) with the **Developer** role, for a robot user or yourself. Then `gh secret set EXPO_TOKEN`, and paste it | `gh secret list` shows it | todo |
| iOS: Apple Developer Program | [Join](https://developer.apple.com/programs/enroll/), and give the agent your Team ID | `appleTeamId` is in `eas.json` | todo |
| iOS: signing | `npx eas-cli@latest credentials:configure-build -p ios -e production`. Again after a year, when the certificate ends | The first iOS build finishes | todo |
| iOS: app in App Store Connect | [New app](https://appstoreconnect.apple.com/apps) with `{{BUNDLE_ID}}`. Give the agent [its ID](https://docs.expo.dev/submit/ios/#how-to-find-ascappid) | `ascAppId` is in `eas.json` | todo |
| iOS: key for submitting | `npx eas-cli@latest credentials -p ios`, with [the choices listed here](https://docs.expo.dev/submit/ios/#automate-with-expo-workflows) | The first build is in TestFlight | todo |
| iOS: screenshots, privacy answers | In [App Store Connect](https://appstoreconnect.apple.com/apps), under the version and **App Privacy** | The version can be sent for review | todo |
| Android: Google Play developer account | [Sign up](https://play.google.com/console/signup) | You can open [Play Console](https://play.google.com/console) | todo |
| Android: app in Play Console | [**Create app**](https://play.google.com/console) | The app is in the list | todo |
| Android: key for submitting | [Make the key file](https://expo.fyi/creating-google-service-account), outside the project. Then `npx eas-cli@latest credentials -p android`, with [the choices listed here](https://docs.expo.dev/submit/android/#prerequisites), and delete the file | The first build is in internal testing | todo |
| Android: copy of the signing key | After the first build: `npx eas-cli@latest credentials -p android` → download the keystore, and store it in your password manager | You have the copy | todo |
| Android: store page, content rating, data safety, audience, privacy policy | The setup list on the app's dashboard in [Play Console](https://play.google.com/console) | The dashboard shows no open task | todo |
| Android: Google's test, only for a personal account made after 13 November 2023 | [A closed test](https://support.google.com/googleplay/android-developer/answer/14151465) with at least 12 testers, for 14 days in a row. Then apply for production on the dashboard | Google gives access to production | todo |

## Each release

1. Test the build in TestFlight and in internal testing.
2. When `store.config.json` changed, and Apple has processed the build: `npx eas-cli@latest metadata:push --profile production`. It replaces the texts in App Store Connect, so edit them only in the file.
3. iOS: in [App Store Connect](https://appstoreconnect.apple.com/apps), add the build to the version and send it for review.
4. Android: in [Play Console](https://play.google.com/console) → **Internal testing**, promote the release to **Production** and send it for review.
5. After the App Store release, raise `expo.version` in the app config. The App Store refuses a new build of a released version.
