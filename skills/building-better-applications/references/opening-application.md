# Opening Application

## Overview

Use for the moment an app opens, by its icon, by its address, or by a link to one of its pages.

## Guidelines

### The flow

1. Show the outline of the first screen at once. No advertising, and no waiting on purpose.
2. Find out who is signed in. Until that is known, show the outline, not the sign-in page.
3. Open the page the link asked for. No link → the place the person left. No place → the app's main job.
4. Load that page, per [loading-data.md](./loading-data.md).

### Defaults

| Default | Because |
| --- | --- |
| The first screen looks almost like the outline shown before it | A jump makes the start feel slow ([Apple](https://developer.apple.com/design/human-interface-guidelines/launching)) |
| Return people to where they were, with what they had typed | The phone may have closed the app, not the person ([Apple](https://developer.apple.com/design/human-interface-guidelines/launching), [Android](https://developer.android.com/docs/quality-guidelines/core-app-quality)) |
| A link to a page that needs sign-in opens that page after signing in | Otherwise the link is lost |
| With no connection, open with what the device kept, and say so | An app that opens empty looks broken ([Android](https://developer.android.com/topic/architecture/data-layer/offline-first)) |
| When something it needs to start fails, show a message and "Try again" | A blank screen gives no way on |
| A newer version is offered, never over unsaved work. The old one keeps working until people take it | People have the app open for days |

### Exceptions

| When | Instead |
| --- | --- |
| The old version can no longer work correctly | Ask for the update before going on ([Android](https://developer.android.com/guide/playcore/in-app-updates)) |
| The place they left is gone, or no longer open to them | The page above it |
| A different person signs in | The main job, with nothing of the first person |

## Check

- Open a link while signed out, then sign in: that page opens.
- Open the app with the network off: it opens and says so.
- Make the first read fail: there is a message and "Try again".
- Release a new version with a half-filled form open: the form survives.
