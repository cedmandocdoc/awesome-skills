# Posting Contract

## Overview

Shared rules for every `posting-facebook-page` recipe: secrets, the poster script, the Page's limits, captions, and AI-content labels. The skill keeps no files of its own; the Page and its token live in `.env`.

## Guidelines

### Secrets

Secrets live in the main worktree's `.env`, so every worktree reads one file:

```bash
env="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/.env"
```

| Key | Holds | Written by |
| --- | --- | --- |
| `FB_APP_ID`, `FB_APP_SECRET` | The Meta app's ID and secret | The user, per [configuring-facebook-app.md](./configuring-facebook-app.md) → step 3 |
| `FB_USER_TOKEN` | A short-lived user token; deleted once swapped | The user, per [configuring-facebook-app.md](./configuring-facebook-app.md) → step 4 |
| `FB_PAGE_ID`, `FB_PAGE_TOKEN` | The Page and its permanent Page token | `fb.js token` |

- Never open or print `.env`, and never take a token or secret pasted in chat; ask the user to put it in `.env`.
- Load it with `node --env-file="$env"` on every [`../scripts/fb.js`](../scripts/fb.js) call.

### Poster script

[`../scripts/fb.js`](../scripts/fb.js) runs in place with Node alone; `<skill>` is this skill's folder. Every command runs from the repository root:

```bash
node --env-file="$env" <skill>/scripts/fb.js <command>
```

| Command | Does |
| --- | --- |
| `verify` | Checks the app keys and the Page token: `ok app`, `ok page` (permanent, can post) |
| `token --env "$env" [--page <id>]` | Swaps `FB_USER_TOKEN` for the permanent Page token, writes `FB_PAGE_ID` and `FB_PAGE_TOKEN`, and deletes `FB_USER_TOKEN` |
| `reel <video> [--ai] [--at "YYYY-MM-DD HH:MM"] --text -` | Uploads the video from disk and publishes it as a Reel, or schedules it; waits for processing; prints the Reel id and link |
| `photos <image>… [--at …] --text -` | Uploads the images and makes one post of them (one image or a carousel); prints the post id and link |
| `text [--link <url>] [--at …] --text -` | Makes a text or link post; prints the post id and link |
| `status <id>` | Prints a Reel's processing and publishing state |
| `published <id>` | Prints, as JSON, whether a post or Reel has gone out: `published`, its `state`, `permalink`, `time`, any `error`, and a Reel's `video_id`. Takes a post id (`<page>_<post>`, also a scheduled Reel's) or a video id (what `reel` prints) |
| `scheduled [--json]` | Lists the scheduled posts and Reels: kind, time, id, caption start, and the video id behind a Reel. Facebook lists a scheduled Reel as a post (a post id, its caption as the message); its video id is the post's attachment. `--json` prints them as `[{ kind, id, time, at, text, video_id }]` with the whole caption (`time` UNIX, `at` ISO) |
| `cancel <id>` | Deletes a scheduled post or Reel |

`--text -` reads the caption from stdin. `--at` is local time; without it the post goes out now.

### Limits

| Item | Limit |
| --- | --- |
| Schedule time | 10 minutes to 29 days from now |
| Reels | 30 per Page per 24 hours; Pages only, never profiles or groups |
| Reel video | `.mp4`, 9:16 (1080×1920 recommended, at least 540×960), 3–90 s, 24–60 fps, H.264 or H.265, AAC audio 48 kHz |
| Images | `.jpg`, `.png`, `.gif`, `.bmp`, `.tiff`, each at most 10 MB |

A file outside these limits → tell the user which limit it breaks; this skill never re-renders.

### Captions

- A caption opens with the content's hook. Its CTA names the destination the content itself asks for.
- It fits Facebook's norms: short first line, few hashtags.
- Captions live only in the chat; they are never saved to a file.

### AI-content labels

When the content's voice, music, images or effects are AI-generated:

| Kind | Label |
| --- | --- |
| `reel` | Pass `--ai`; it sets the Reel's AI label |
| `photos`, `text` | The user turns on the post's AI label on Facebook after it goes out |

## References

- Pages API posts: https://developers.facebook.com/docs/pages-api/posts/
- Page photos: https://developers.facebook.com/docs/graph-api/reference/page/photos/
- Page scheduled posts: https://developers.facebook.com/docs/graph-api/reference/page/scheduled_posts/
- Reels publishing: https://developers.facebook.com/docs/video-api/guides/reels-publishing
