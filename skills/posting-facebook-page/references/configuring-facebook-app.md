# Configuring Facebook App

## Overview

**Execution mode.** Once per Page: a Meta app in Development mode with Standard Access to the Page permissions, and a permanent Page token in `.env`. Runs the Meta app, token and public-posts rows of `SKILL.md` → **Setup**. Needs no App Review, no Business Verification and no Tech Provider, because the app only posts to a Page its own admin manages.

Steps 1–4 and 6 are clicks the user makes; walk them through one step per message and wait for each reply or screenshot.

## Prerequisites

- The user is an admin of the Page with full control (Page → **Settings** → **Page access**).
- Per [posting-contract.md](./posting-contract.md) → **Secrets**, **Poster script**.

## Guidelines

### 1. Create the app

At https://developers.facebook.com/apps → **Create app**:

| Screen | Choice |
| --- | --- |
| App details | Any name (the brand name works); contact email |
| Use cases | Filter **Content management** → tick **Manage everything on your Page**; never **Facebook Login** or an ads use case |
| Business | **I don't want to connect a business portfolio yet** when offered; linking an existing portfolio is also fine and needs no verification |
| Requirements, Overview | Accept; create the app |

The app starts in Development mode (**Publish** shows **Unpublished**). Skip **Become a Tech Provider**.

### 2. Check the permissions

**Use cases** → **Customize** on **Manage everything on your Page**. `pages_manage_posts`, `pages_read_engagement`, `pages_show_list` and `business_management` each show **Ready for testing**; click **Add** on any that don't. Never click **Add to App Review** or **Request advanced access**.

### 3. App ID and secret

**App settings** → **Basic**: the user copies **App ID** and, after **Show**, **App secret** into `.env`:

```text
FB_APP_ID=<App ID>
FB_APP_SECRET=<App secret>
```

`fb.js verify` reports `ok app`.

### 4. User token

**Tools** → **Graph API Explorer**:

1. **Meta App** → the app.
2. **User or Page** → **Get User Access Token** (the field then reads **User Token**).
3. **Add a Permission** → tick `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `business_management`. Without `business_management` a Page inside a business portfolio stays hidden and `me/accounts` returns `"data": []`.
4. **Generate Access Token** → Facebook's dialog: **Opt in to current Pages only** → tick the Page → keep every permission on → **Save**.
5. Optional check: query `me/accounts` → **Submit** lists the Page with `CREATE_CONTENT` in its `tasks`. A query of `me` returns the user's own name; that is expected.
6. The user copies the token from the **Access Token** box into `.env`:

```text
FB_USER_TOKEN=<the Access Token box>
```

The token lasts about an hour; run step 5 right away.

### 5. Permanent Page token

```bash
node --env-file="$env" <skill>/scripts/fb.js token --env "$env"
```

| Result | Next |
| --- | --- |
| `ok page` | Done: `FB_PAGE_ID` and `FB_PAGE_TOKEN` written, `FB_USER_TOKEN` deleted |
| Several Pages listed | Ask which; run again with `--page <id>` |
| No Pages | Step 4 again with `business_management` ticked and the Page selected in the dialog |
| Token expired or invalid | Step 4 again, then this step at once |

The Page token never expires. It stops working when the user changes their Facebook password, loses their role on the Page, or removes the app; `verify` then fails and steps 4–5 run again.

### 6. Public posts

Meta's app-modes page says data an app makes in Development mode is seen only by people with a role on the app, while Page posts are public by nature. After the first post, the user opens its link in a logged-out or private window:

| Seen logged out | Next |
| --- | --- |
| Yes | Done; the app stays in Development mode |
| No | **App settings** → **Basic**: add a **Privacy policy URL**, a **User data deletion** URL, a **Category** and an **App icon**; then **Publish** → publish the app. Standard Access stays; no App Review |

### 7. Confirm to the user

Reply with the `verify` result, the Page name and id, and the public-posts state (checked, unchecked, or the app is Live).

## References

- App modes: https://developers.facebook.com/docs/development/build-and-test/app-modes/
- Access levels: https://developers.facebook.com/docs/graph-api/overview/access-levels/
- Long-lived tokens: https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived/
- `pages_manage_posts`: https://developers.facebook.com/docs/permissions/reference/pages_manage_posts/
