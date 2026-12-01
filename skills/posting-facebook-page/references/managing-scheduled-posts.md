# Managing Scheduled Posts

## Overview

**Execution mode.** Lists the Page's scheduled posts and Reels, tells whether one has gone out, and cancels the ones the user picks. To change a scheduled post's caption or time, cancel it and post it again through [creating-post.md](./creating-post.md).

## Prerequisites

Per [posting-contract.md](./posting-contract.md) → **Secrets**, **Poster script**.

## Guidelines

### 1. List

```bash
node --env-file="$env" <skill>/scripts/fb.js scheduled
```

Show each row: kind, local time, caption start, id. A Reel shows as a post with `(video <id>)` after it: either id works for `published`.

### 2. Gone out?

`node --env-file="$env" <skill>/scripts/fb.js published <id>` prints JSON: `published` (true once it is live), its `state` (`scheduled`, `published`, `error`, or a Reel's processing state), its `permalink`, the `time` it went or goes out, and any `error`.

### 3. Cancel

1. Match the user's words to the rows; more than one match → ask which.
2. Confirm the posts to cancel by kind, time and caption start; wait for approval.
3. Run `fb.js cancel <id>` for each; a failure → report its error and stop.

### 4. Confirm to the user

Reply with the posts cancelled, and what is still scheduled.
