---
name: posting-facebook-page
id: e4a5c274-368e-403f-b137-3d07719d15da
description: >-
  Posts finished content to a Facebook Page through the Meta Graph API with the
  Page's own permanent token, no Buffer or media host in between: a Reel,
  photos, or a text or link post, published now or scheduled up to 29 days
  ahead, each caption, time and file approved by the user; lists the Page's
  scheduled posts, tells whether one has gone out, and cancels them. Use only
  when the user names this skill
  (`/posting-facebook-page`, `$posting-facebook-page`, or
  "posting-facebook-page").
version: 1.2.0
---

# Posting Facebook Page

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Node.js 22+ | user | required | All | `node --version` reports 22 or later | https://nodejs.org |
| `.env` ignored | auto | required | All | Root `.gitignore` lists `.env` | Add `.env` to root `.gitignore` (create when missing) |
| Meta app | user | required | All | `fb.js verify` reports `ok app` | [configuring-facebook-app.md](references/configuring-facebook-app.md) → steps 1–3 |
| User token | user | required | All | `fb.js verify` reports `ok page`, or `.env` has `FB_USER_TOKEN` | [configuring-facebook-app.md](references/configuring-facebook-app.md) → step 4 |
| Permanent Page token | auto | required | All | `fb.js verify` reports `ok page` | [configuring-facebook-app.md](references/configuring-facebook-app.md) → step 5 |
| Public posts | user | optional | Post | The user has seen a post from this app while logged out, or the app is Live | [configuring-facebook-app.md](references/configuring-facebook-app.md) → step 6 |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [posting-contract.md](references/posting-contract.md).
3. **Recipe** — match one **Recipes** row; open every doc in its Read column.

- Posts and deletes nothing before the user approves it, and changes nothing in the content it posts.

## Recipes

| Intent | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up posting-facebook-page", "Connect the Facebook Page", "Is posting-facebook-page ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Post | "/posting-facebook-page post `promotions/01-one-photo/renders/01-one-photo-9x16.mp4` as a Reel Friday 7 pm", "post these 5 frames as a carousel now" | [creating-post.md](references/creating-post.md) |
| Scheduled | "What's scheduled on the Page?", "Cancel Friday's Reel", "Did Friday's Reel go out?" | [managing-scheduled-posts.md](references/managing-scheduled-posts.md) |
