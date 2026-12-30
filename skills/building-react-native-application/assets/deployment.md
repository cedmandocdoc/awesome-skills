---
doc_type: deployment
generated_by: building-react-native-application
---

# {{APP_NAME}} deployment

## Target

| Field | Value |
| --- | --- |
| App folder | `{{APP_FOLDER}}` |
| iOS bundle ID | `{{BUNDLE_ID}}` |
| Android package | `{{ANDROID_PACKAGE}}` |
| Expo project | `{{EXPO_PROJECT_ID}}` on `{{EXPO_ACCOUNT}}` |
| Apple team | `{{APPLE_TEAM_ID}}` |
| Production branch | `{{PRODUCTION_BRANCH}}` |
| Workflow | `.github/workflows/deploy-{{NAME}}.yml` |

## Automatic

A push to `{{PRODUCTION_BRANCH}}` that touches the app builds it, submits it to TestFlight and to Google Play's internal testing, and sends the App Store texts when `store.config.json` changed. Edit those texts in `store.config.json`, not in App Store Connect: the next change sent from here replaces them.

To release without a push, run `gh workflow run deploy-{{NAME}}.yml --ref {{PRODUCTION_BRANCH}}`. Add `-f action=texts` to send the App Store texts alone.

## Once, by hand

Run the `eas` commands in your own terminal, from `{{APP_FOLDER}}`.

| Step | How | Done when | Status |
| --- | --- | --- | --- |
| `EXPO_TOKEN` in GitHub | At https://expo.dev/accounts/{{EXPO_ACCOUNT}}/settings/access-tokens, make a robot user or a personal token with the **Developer** role. Then run `gh secret set EXPO_TOKEN` and paste it | `gh secret list` shows `EXPO_TOKEN` | todo |
| iOS: Apple Developer Program | Join at https://developer.apple.com/programs/enroll/ and give the agent the Team ID under **Membership details** | `appleTeamId` is in `eas.json` | todo |
| iOS: signing | `eas credentials:configure-build -p ios -e production`, and sign in with your Apple ID. Repeat it when the certificate ends after a year | The first iOS build finishes | todo |
| iOS: app in App Store Connect | https://appstoreconnect.apple.com/apps → **New App** with `{{BUNDLE_ID}}`. Give the agent the **Apple ID** number under **App Information** | `ascAppId` is in `eas.json` | todo |
| iOS: key for submitting | `eas credentials -p ios` → `production` → **App Store Connect: Manage your API Key** → **Set up your project to use an API Key for Expo Submit** | The first build is in TestFlight | todo |
| Android: Google Play developer account | Sign up at https://play.google.com/console/signup | You can open https://play.google.com/console | todo |
| Android: app in Play Console | https://play.google.com/console → **Create app** | The app is in the list | todo |
| Android: Google service account | Follow https://expo.fyi/creating-google-service-account, and keep the key file out of the repository. In Play Console → **Users and permissions**, give the account: View app information, Edit and delete draft apps, Release to production, Release apps to testing tracks, Manage testing tracks and edit tester lists, Manage store presence. You choose whether it reaches all your apps or only this one | The account is in Play Console under **Users and permissions** | todo |
| Android: key for submitting | `eas credentials -p android` → `production` → **Google Service Account** → **Manage your Google Service Account Key for Play Store Submissions** → **Set up a Google Service Account Key for Play Store Submissions**. Then delete the file | The first build is in internal testing | todo |
| Android: copy of the signing key | After the first build: `eas credentials -p android` → download the keystore, and store it in your password manager | You have the copy | todo |
| Android: store page, content rating, data safety, audience, privacy policy | The setup list on the app's dashboard in Play Console. Reuse the texts of `store.config.json` | The dashboard shows no open task | todo |
| iOS: screenshots, privacy answers | In App Store Connect, under the version and under **App Privacy** | The version can be sent for review | todo |

## Each release

1. Raise `expo.version` in the app config after a version is released in the App Store. It refuses a new build of a released version.
2. Test the build in TestFlight and in internal testing.
3. iOS: at https://appstoreconnect.apple.com/apps, add the build to the version and send it for review.
4. Android: at https://play.google.com/console → **Testing** → **Internal testing**, open the release → **Promote release** → **Production**, and send it for review.
