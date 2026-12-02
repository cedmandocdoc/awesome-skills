---
name: building-promotion
id: 6c4545f9-8199-4a1b-bd79-56dc1ec4d9b0
description: >-
  Makes promotions for an app or a website from its source (a mockup or a
  codebase) under promotions/, as videos or stills: studies it into audiences,
  pains in their own words, its look, and the facts to land. A video takes any
  level of steer: the request (words, the user's own storyboard, a reference
  video read with HyperFrames' measure, an earlier film) is read into a
  direction of ten slots, each set, lean or open, the user's words kept as
  written. While story, look or motion is open, artist subagents (3 by default,
  or as many as asked) each build a concept trailer, the whole film in
  miniature, from a different seed picked from a lane log so products don't
  repeat styles; the user works them on a pitch board (notes make versions,
  slot-level combines make new pitches, dropped ones are set aside, never
  deleted) until naming the pitches to grow into films. With story, look and
  motion all set, one artist poses a HyperFrames storyboard for approval
  instead. The concept's artist grows the film from the direction in
  HyperFrames, used only through what it reads and writes; HyperFrames' check,
  the artist's notes and a stranger subagent's cold watch come back as comments
  tied to slots, only the hard limits are fixed without asking, and every note
  edits the direction and makes a version. A still (a single image or a
  carousel): 3 concepts built on layout structures from its own catalog, each
  dressed by a still preset; a frame sheet the user approves; HTML frames built
  after a one-frame style test, measured, and rendered to PNG and JPEG. Renders
  existing promotions again with one script: all of them, one root's, a few, or
  only the unrendered ones. Changes any part of a promotion on request. Use
  only when the user names this skill (`/building-promotion`,
  `$building-promotion`, or "building-promotion"), or references a file under
  a marked promotions root (`@promotions/product.md`).
version: 9.0.0
---

# Building Promotion

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Root path and intention | ask | required | Set up, Study | [promotion-contract.md](references/promotion-contract.md) → **Resolve promotions root** finds a root for the request's app | Ask for the folder (default `promotions/`) and the app it promotes (one short phrase); missing or empty → use it, else ask for another path; recorded as the root's location and its `intention` |
| Root marker | static | required | Set up, Study | `<promotions-root>/index.md` carries [promotion-contract.md](references/promotion-contract.md) → **Author signature** | Write `index.md` from [`assets/index.md`](assets/index.md) with `intention` |
| Usage notes | ask | required | Set up, Make or change a video | `<promotions-root>/index.md` has `usage_notes` | Ask once whether HyperFrames may send its usage notes (linked to the user's HyperFrames account when signed in); default no; recorded as `usage_notes` in the root marker |
| Git ignores | auto | required | Set up, Study, Make or change a video, Make or change a still | `<promotions-root>/.gitignore`, or a `.gitignore` in a folder above it inside the repository, holds every rule in [`assets/promotions.gitignore`](assets/promotions.gitignore) | Add the missing rules to `<promotions-root>/.gitignore` (create when missing) |
| Web search and fetch | user | required | Study | The harness offers web search and page fetch tools | Run in a harness with web access, such as Claude Code |
| Subagents | user | optional | Make or change a video, Make or change a still | The harness offers a subagent tool | Run in a harness with subagents, such as Claude Code; without one, the main agent builds each pitch in turn and watches as the stranger itself, or runs S1 from the frame sheet's words alone |
| Node.js 22.19+ | user | required | Make or change a video, Make or change a still, Render | `node --version` reports 22.19 or later | https://nodejs.org |
| ffmpeg | user | required | Make or change a video, Render | `ffmpeg -version` succeeds | https://ffmpeg.org/download.html |
| [hyperframes](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes), [hyperframes-registry](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-registry), [media-use](https://github.com/heygen-com/hyperframes/tree/main/skills/media-use) | user | required | Make or change a video | Each found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill**, and `<hyperframes>/scripts/plugin-cli.mjs` exists | `npx hyperframes skills update`, which the user runs |
| HyperFrames up to date | user | optional | Make or change a video | `node <hyperframes>/scripts/plugin-cli.mjs skills check` reports the skills up to date | Tell the user to run `npx hyperframes skills update`; the run carries on with what's installed |
| [text-to-speech](https://github.com/elevenlabs/skills/tree/main/text-to-speech), [setup-api-key](https://github.com/elevenlabs/skills/tree/main/setup-api-key) | user | optional | Make or change a video | Each found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill** | `npx skills add elevenlabs/skills --skill text-to-speech --skill setup-api-key`; needed for a voiced promotion |
| [sound-effects](https://github.com/elevenlabs/skills/tree/main/sound-effects) | user | optional | Make or change a video | Found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill** | `npx skills add elevenlabs/skills --skill sound-effects` |
| `.env` ignored | auto | required | Make or change a video | Root `.gitignore` lists `.env` | Add `.env` to root `.gitignore` (create when missing) |
| ElevenLabs API key | user | optional | Make or change a video | `set -a; . "$env"; set +a; npx -y @elevenlabs/cli@latest onboard check` reports the key works, `$env` per [promotion-contract.md](references/promotion-contract.md) → **Secrets** | Starter plan or higher, for its commercial licence (https://elevenlabs.io/pricing). Create a key at https://elevenlabs.io/app/settings/api-keys and paste it after `ELEVENLABS_API_KEY=` in the main worktree's `.env` yourself, never in chat; a rejected key → setup-api-key, keeping the key in that `.env`; needed for a voiced promotion |
| Playwright | user | required | Make or change a still, Render | `node <skill>/scripts/render-still.mjs --doctor`, run from the repository, reports `ok`, `<skill>` being this skill's folder | `npm i -D playwright` (or `@playwright/test`) in the repository, then `npx playwright install chromium` |
| Render script | auto | optional | Render | The root `package.json`'s `scripts` hold one that runs `<skill>/scripts/render-promotions.mjs`; or the repository has no root `package.json`; or this skill's folder is outside the repository | Add `"promo:render": "node <skill>/scripts/render-promotions.mjs"` to them (`promotions:render` when `promo:render` is taken), `<skill>` being this skill's folder relative to the repository root, so the user renders with `npm run promo:render -- [<target>…] [--missing]` |
| Sound bank | auto | required | Make or change a video | `~/.awesome-skills/building-promotion/media/` holds `sfx/` and `music/` | `mkdir -p ~/.awesome-skills/building-promotion/media/{sfx,music}`; layout per [promotion-contract.md](references/promotion-contract.md) → **Sound bank** |
| Taste notes | static | required | Make or change a video | `~/.awesome-skills/building-promotion/taste.md` exists, with the sections **Clarity lessons**, **Style reactions** and **Brand and sound** | Write it from [`assets/taste.md`](assets/taste.md), without its example entries; an older file without those sections → sort each entry into one, keeping the user's words; per [promotion-contract.md](references/promotion-contract.md) → **Taste notes and the lane log** |
| Lane log | static | required | Make or change a video | `~/.awesome-skills/building-promotion/lanes.md` has a **Seeds** table | Write it from [`assets/lanes.md`](assets/lanes.md), without its example rows; an older log keeps its rows, under **Lanes before 9.0** above the new tables; per [promotion-contract.md](references/promotion-contract.md) → **Taste notes and the lane log** |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [promotion-contract.md](references/promotion-contract.md).
3. **Recipe** — match one **Recipes** row; open every doc in its Read column.

- Makes no paid call before the user approves its cost table, and never retries one without asking.
- Uses the HyperFrames skills only through what they read and write; never edits, installs or updates them.

## Recipes

| Intent | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-promotion", "Is building-promotion ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Study | "/building-promotion study `mockups/clinic-booking/`, promoting that we can build it for you", "/building-promotion study the app in this repo", "re-study the audience" | [studying-product.md](references/studying-product.md) |
| Make or change a video | "Make a promotion video for it", "pitch me 3 films, make it premium", "give me 10 pitches", "make it like this video: `~/Downloads/ad.mp4`", "all three in the v8 collage style, on Funky; vary the story", "here's my spec: …", "storyboard first", "pitch 1: change the sound", "A's story with B's look", "drop the rest", "go back to v1 of pitch 2", "make films of pitches 1 and 2", "keep this track", "at 0:12 I got lost", "make it 30 s", "it's for a Reel", "render the 9:16 cut", a reference to a video's `@promotions/01-logbook-to-payslip/promotion.md` or `direction.md` | [making-film.md](references/making-film.md), [reading-request.md](references/reading-request.md), [exploring-concepts.md](references/exploring-concepts.md), [reviewing-film.md](references/reviewing-film.md), [directing-sound.md](references/directing-sound.md) |
| Make or change a still | "Make a carousel for it", "a single 4:5 image", "three still concepts", "change frame 2's headline", "add the 9:16 cut", a reference to a still's `promotion.md` | [creating-still.md](references/creating-still.md), [choosing-layout.md](references/choosing-layout.md), [writing-copy.md](references/writing-copy.md), [directing-still.md](references/directing-still.md), [checking-still.md](references/checking-still.md) |
| Render | "Render all the promotions", "render the ones not rendered yet", "render crew-payroll's promotions", "re-render 01-one-photo", "render just the videos" | [rendering-promotions.md](references/rendering-promotions.md) |
