---
name: building-promotion
id: 6c4545f9-8199-4a1b-bd79-56dc1ec4d9b0
description: >-
  Makes promotions for an app or a website from its source (a mockup or a
  codebase) under promotions/, as videos or stills: studies it into audiences,
  pains in their own words, its look, and the facts to land. A video is made
  like a motion studio: the agent, as creative director, writes the facts every
  film must land and gives artist subagents (3 by default) the same brief
  and a different lane each (medium, energy, story shape, tone), picked from a lane
  log so products don't repeat styles; each artist invents its own film in
  HyperFrames with the real screens, its story, order, words and look its own;
  only two things hold for every film: the product reads clearly, and the pace
  lets a viewer follow it, checked by the artist's own pre-flight and a
  stranger subagent watching cold at phone size. The user works on a pitch
  board (3 pitches by default, or as many as asked): notes on a pitch make its
  next version, kept in its HyperFrames history with its own render; combines
  make new pitches; dropped pitches are set aside, never deleted; until the user
  names the pitches to grow into films, each with its own track (or its kept
  placeholder), checks and approval. Each reason is tagged and steers the
  lanes and the taste notes. A wrapper's end composition is the
  only part with a fixed place; where a film is posted comes only from the
  user's steer. A still (a single image or a carousel): 3 concepts built on
  layout structures from its own catalog, each dressed by a still preset; a
  frame sheet the user approves; HTML frames built after a one-frame style
  test, measured, and rendered to PNG and JPEG. Renders existing promotions
  again with one script: all of them, one root's, a few, or only the unrendered
  ones. Changes any part of a promotion on request. Use only when the user
  names this skill (`/building-promotion`, `$building-promotion`, or
  "building-promotion"), or references a file under a marked promotions root
  (`@promotions/product.md`).
version: 8.1.0
---

# Building Promotion

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Root path and intention | ask | required | Set up, Study | [promotion-contract.md](references/promotion-contract.md) → **Resolve promotions root** finds a root for the request's app | Ask for the folder (default `promotions/`) and the app it promotes (one short phrase); missing or empty → use it, else ask for another path; recorded as the root's location and its `intention` |
| Root marker | static | required | Set up, Study | `<promotions-root>/index.md` carries [promotion-contract.md](references/promotion-contract.md) → **Author signature** | Write `index.md` from [`assets/index.md`](assets/index.md) with `intention` |
| Git ignores | auto | required | Set up, Study, Make or change a video, Make or change a still | `<promotions-root>/.gitignore`, or a `.gitignore` in a folder above it inside the repository, holds every rule in [`assets/promotions.gitignore`](assets/promotions.gitignore) | Add the missing rules to `<promotions-root>/.gitignore` (create when missing) |
| Web search and fetch | user | required | Study | The harness offers web search and page fetch tools | Run in a harness with web access, such as Claude Code |
| Subagents | user | optional | Make or change a video, Make or change a still | The harness offers a subagent tool | Run in a harness with subagents, such as Claude Code; without one, the main agent builds each pitch in turn and watches it as the stranger itself, or runs S1 from the frame sheet's words alone |
| Node.js 22+ | user | required | Make or change a video, Make or change a still, Render | `node --version` reports 22 or later | https://nodejs.org |
| ffmpeg | user | required | Make or change a video, Render | `ffmpeg -version` succeeds | https://ffmpeg.org/download.html |
| [hyperframes](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes), [hyperframes-registry](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-registry), [media-use](https://github.com/heygen-com/hyperframes/tree/main/skills/media-use) | user | required | Make or change a video | Each found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill** | `npx hyperframes skills update` |
| [text-to-speech](https://github.com/elevenlabs/skills/tree/main/text-to-speech), [setup-api-key](https://github.com/elevenlabs/skills/tree/main/setup-api-key) | user | optional | Make or change a video | Each found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill** | `npx skills add elevenlabs/skills --skill text-to-speech --skill setup-api-key`; needed for a voiced promotion |
| [sound-effects](https://github.com/elevenlabs/skills/tree/main/sound-effects) | user | optional | Make or change a video | Found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill** | `npx skills add elevenlabs/skills --skill sound-effects` |
| `.env` ignored | auto | required | Make or change a video | Root `.gitignore` lists `.env` | Add `.env` to root `.gitignore` (create when missing) |
| ElevenLabs API key | user | optional | Make or change a video | `set -a; . "$env"; set +a; npx -y @elevenlabs/cli@latest onboard check` reports the key works, `$env` per [promotion-contract.md](references/promotion-contract.md) → **Secrets** | Starter plan or higher, for its commercial licence (https://elevenlabs.io/pricing). Create a key at https://elevenlabs.io/app/settings/api-keys and paste it after `ELEVENLABS_API_KEY=` in the main worktree's `.env` yourself, never in chat; a rejected key → setup-api-key, keeping the key in that `.env`; needed for a voiced promotion |
| Playwright | user | required | Make or change a still, Render | `node <skill>/scripts/render-still.mjs --doctor`, run from the repository, reports `ok`, `<skill>` being this skill's folder | `npm i -D playwright` (or `@playwright/test`) in the repository, then `npx playwright install chromium` |
| Render script | auto | optional | Render | The root `package.json`'s `scripts` hold one that runs `<skill>/scripts/render-promotions.mjs`; or the repository has no root `package.json`; or this skill's folder is outside the repository | Add `"promo:render": "node <skill>/scripts/render-promotions.mjs"` to them (`promotions:render` when `promo:render` is taken), `<skill>` being this skill's folder relative to the repository root, so the user renders with `npm run promo:render -- [<target>…] [--missing]` |
| Sound bank | auto | required | Make or change a video | `~/.awesome-skills/building-promotion/media/` holds `sfx/` and `music/` | `mkdir -p ~/.awesome-skills/building-promotion/media/{sfx,music}`; layout per [promotion-contract.md](references/promotion-contract.md) → **Sound bank** |
| Taste notes | static | required | Make or change a video | `~/.awesome-skills/building-promotion/taste.md` exists, with the sections **Clarity lessons**, **Style reactions** and **Brand and sound** | Write it from [`assets/taste.md`](assets/taste.md), without its example entries; an older file without those sections → sort each entry into one, keeping the user's words; per [promotion-contract.md](references/promotion-contract.md) → **Taste notes and the lane log** |
| Lane log | static | required | Make or change a video | `~/.awesome-skills/building-promotion/lanes.md` exists | Write it from [`assets/lanes.md`](assets/lanes.md), without its example rows; per [promotion-contract.md](references/promotion-contract.md) → **Taste notes and the lane log** |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [promotion-contract.md](references/promotion-contract.md).
3. **Recipe** — match one **Recipes** row; open every doc in its Read column.

- Makes no paid call before the user approves its cost table, and never retries one without asking.

## Recipes

| Intent | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-promotion", "Is building-promotion ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Study | "/building-promotion study `mockups/clinic-booking/`, promoting that we can build it for you", "/building-promotion study the app in this repo", "re-study the audience" | [studying-product.md](references/studying-product.md) |
| Make or change a video | "Make a promotion video for it", "pitch me 3 films, make it premium", "give me 10 pitches", "pitch 1: change the sound", "combine 3 and 4, drop the rest", "go back to v1 of pitch 2", "make films of pitches 1 and 2", "keep this track", "at 0:12 I got lost", "make it 30 s", "it's for a Reel", "render the 9:16 cut", a reference to a video's `@promotions/01-logbook-to-payslip/promotion.md` | [creating-promotion.md](references/creating-promotion.md), [choosing-lanes.md](references/choosing-lanes.md), [checking-promotion.md](references/checking-promotion.md), [directing-sound.md](references/directing-sound.md) |
| Make or change a still | "Make a carousel for it", "a single 4:5 image", "three still concepts", "change frame 2's headline", "add the 9:16 cut", a reference to a still's `promotion.md` | [creating-still.md](references/creating-still.md), [choosing-layout.md](references/choosing-layout.md), [writing-copy.md](references/writing-copy.md), [directing-still.md](references/directing-still.md), [checking-still.md](references/checking-still.md) |
| Render | "Render all the promotions", "render the ones not rendered yet", "render crew-payroll's promotions", "re-render 01-one-photo", "render just the videos" | [rendering-promotions.md](references/rendering-promotions.md) |
