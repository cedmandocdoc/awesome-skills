# Creating Post

## Overview

**Execution mode.** Posts finished content to the Page once: a Reel, photos, or a text or link post, now or scheduled. Uploads straight from disk; renders nothing and changes nothing in the content.

## Prerequisites

Per [posting-contract.md](./posting-contract.md) → **Secrets**, **Poster script**, **Limits**, **Captions**, **AI-content labels**.

## Guidelines

### 1. Resolve the content

The files the user names. A folder → list its renders and ask which. A file that doesn't exist → stop and report; this skill never renders.

| Content | Kind |
| --- | --- |
| One video | `reel`; pick the 9:16 render when there are several ratios |
| One or more images | `photos`; frames in their numbered order |
| Text, or a link to share | `text` |

Check each file against [posting-contract.md](./posting-contract.md) → **Limits**.

### 2. Approve

1. Show the kind, the file paths, the time (now, or the local time), and the caption per [posting-contract.md](./posting-contract.md) → **Captions**.
2. Name the AI-content label per [posting-contract.md](./posting-contract.md) → **AI-content labels** when it applies.
3. Wait for approval. An approved time now less than 10 minutes away → confirm a new time or posting now.

### 3. Post

Pipe the approved caption into the kind's command; a failure → report its error and stop:

```bash
node --env-file="$env" <skill>/scripts/fb.js reel <video> [--ai] --at "<time>" --text - <<'EOF'
<the approved caption>
EOF
```

`photos <image>…` and `text [--link <url>]` take the same `--at` and `--text -`. Omit `--at` to post now.

### 4. Check public posts

When `SKILL.md` → **Setup** → **Public posts** is not done yet, ask the user to open the link in a logged-out or private window, and follow [configuring-facebook-app.md](./configuring-facebook-app.md) → step 6 with the answer.

### 5. Confirm to the user

Reply with the kind, the time, the id and link `fb.js` printed, and any AI label left to turn on by hand.
