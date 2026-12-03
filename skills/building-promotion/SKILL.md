---
name: building-promotion
id: 6c4545f9-8199-4a1b-bd79-56dc1ec4d9b0
description: >-
  Makes promotion videos for any product (an app, a website, a physical
  product, a service) under promotions/, driven through HyperFrames as written.
  Studies the product from the hard copies the user gives (its code,
  screenshots, a recording, photos, documents, their words) into one study
  sheet: the product, the seller and the ask, the audience in its own words,
  what to show, its real visuals and its look, and optional proof, breadth and
  settings; asks once for what is missing or in conflict, and never fetches or
  makes a resource; and copies them into a product kit, a software product's
  UI as code (copied from its code, or written from its screenshots) with its
  fonts and images, running its code only after the user's go. The request (words, the
  user's own storyboard, a reference video read with HyperFrames' measure, an
  earlier film) is read into a direction of ten slots, each set, lean or open,
  the user's words kept as written, with no defaults of its own. While story,
  look or motion is open, artist subagents (3 by default, or as many as asked)
  each build a concept trailer, the whole film in miniature, from a seed drawn
  at random from HyperFrames' own story types and camera styles, a look medium
  and an energy; the user works them on a pitch board (notes make versions,
  slot-level combines make new pitches, dropped ones are set aside, never
  deleted) until naming the pitches to grow into films, with a Pixabay track
  the user picks. With story, look and motion all set, one artist poses a
  HyperFrames storyboard for approval instead. The concept's artist grows the
  film in HyperFrames, sound included, and directs its ElevenLabs voice-over
  after the user approves its cost; the user watches each version with the
  artist's own review note and gives notes, each editing the direction and
  making a version; only the hard limits are fixed without asking. Renders
  existing promotions again with one script: all of them, one root's, a few,
  or only the unrendered ones. Changes any part of a promotion on request. Use
  only when the user names this skill (`/building-promotion`,
  `$building-promotion`, or "building-promotion"), or references a file under
  a marked promotions root (`@promotions/product.md`).
version: 11.0.1
---

# Building Promotion

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Root path and intention | ask | required | Set up, Study | [promotion-contract.md](references/promotion-contract.md) → **Resolve promotions root** finds a root for the request's product | Ask for the folder (default `promotions/`) and the product it promotes (one short phrase); missing or empty → use it, else ask for another path; recorded as the root's location and its `intention` |
| Root marker | static | required | Set up, Study | `<promotions-root>/index.md` carries [promotion-contract.md](references/promotion-contract.md) → **Author signature** | Write `index.md` from [`assets/index.md`](assets/index.md) with `intention` |
| Usage notes | ask | required | Set up, Make or change a video | `<promotions-root>/index.md` has `usage_notes` | Ask once whether HyperFrames may send its usage notes (linked to the user's HyperFrames account when signed in); default no; recorded as `usage_notes` in the root marker |
| Git ignores | auto | required | Set up, Study, Make or change a video | `<promotions-root>/.gitignore`, or a `.gitignore` in a folder above it inside the repository, holds every rule in [`assets/promotions.gitignore`](assets/promotions.gitignore) | Add the missing rules to `<promotions-root>/.gitignore` (create when missing) |
| Web search and fetch | user | required | Make or change a video | The harness offers web search and page fetch tools | Run in a harness with web access, such as Claude Code |
| Subagents | user | optional | Make or change a video | The harness offers a subagent tool | Run in a harness with subagents, such as Claude Code; without one, the main agent builds each pitch in turn |
| Node.js 22.19+ | user | required | Study, Make or change a video, Render | `node --version` reports 22.19 or later | https://nodejs.org |
| ffmpeg | user | required | Make or change a video, Render | `ffmpeg -version` succeeds | https://ffmpeg.org/download.html |
| [hyperframes](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes), [hyperframes-registry](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-registry), [media-use](https://github.com/heygen-com/hyperframes/tree/main/skills/media-use) | user | required | Study, Make or change a video | Each found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill**, and `<hyperframes>/scripts/plugin-cli.mjs` exists | `npx hyperframes skills update`, which the user runs; it installs them user-level by design; never copy them into a project, where a project copy wins discovery and the command never updates it |
| HyperFrames up to date | user | optional | Make or change a video | `node <hyperframes>/scripts/plugin-cli.mjs skills check` reports the skills up to date | Tell the user to run `npx hyperframes skills update`; the run carries on with what's installed |
| [text-to-speech](https://github.com/elevenlabs/skills/tree/main/text-to-speech), [setup-api-key](https://github.com/elevenlabs/skills/tree/main/setup-api-key) | user | optional | Make or change a video | Each found per [promotion-contract.md](references/promotion-contract.md) → **Discover dependency skill** | `npx skills add elevenlabs/skills --skill text-to-speech --skill setup-api-key`; needed for a voiced promotion |
| `.env` ignored | auto | required | Make or change a video | Root `.gitignore` lists `.env` | Add `.env` to root `.gitignore` (create when missing) |
| ElevenLabs API key | user | optional | Make or change a video | `set -a; . "$env"; set +a; npx -y @elevenlabs/cli@latest onboard check` reports the key works, `$env` per [promotion-contract.md](references/promotion-contract.md) → **Secrets** | Starter plan or higher, for its commercial licence (https://elevenlabs.io/pricing). Create a key at https://elevenlabs.io/app/settings/api-keys and paste it after `ELEVENLABS_API_KEY=` in the main worktree's `.env` yourself, never in chat; a rejected key → setup-api-key, keeping the key in that `.env`; needed for a voiced promotion |
| Playwright | user | optional | Study, when it renders screens from code | `node <skill>/scripts/capture-screens.mjs --doctor`, run from the repository, reports `ok`, `<skill>` being this skill's folder | `npm i -D playwright` (or `@playwright/test`) in the repository, then `npx playwright install chromium`; without it, the study asks for screenshots instead |
| Render script | auto | optional | Render | The root `package.json`'s `scripts` hold one that runs `<skill>/scripts/render-promotions.mjs`; or the repository has no root `package.json`; or this skill's folder is outside the repository | Add `"promo:render": "node <skill>/scripts/render-promotions.mjs"` to them (`promotions:render` when `promo:render` is taken), `<skill>` being this skill's folder relative to the repository root, so the user renders with `npm run promo:render -- [<target>…] [--missing]` |
| Music bank | auto | required | Make or change a video | `~/.awesome-skills/building-promotion/media/music/` exists | `mkdir -p ~/.awesome-skills/building-promotion/media/music`; layout per [promotion-contract.md](references/promotion-contract.md) → **Music bank** |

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
| Study | "/building-promotion study `apps/clinic-booking/`", "study Coke Zero from these photos: `~/Downloads/coke/`", "study the app in this repo", "study `mockups/clinic-booking/`, promoting that we can build one like it for you", "re-study the audience", "build the kit again" | [studying-product.md](references/studying-product.md) |
| Make or change a video | "Make a promotion video for it", "pitch me 3 films, make it premium", "give me 10 pitches", "make it like this video: `~/Downloads/ad.mp4`", "all three in the v8 collage style, on Funky; vary the story", "here's my spec: …", "storyboard first", "pitch 1: change the sound", "A's story with B's look", "drop the rest", "go back to v1 of pitch 2", "make films of pitches 1 and 2", "keep this track", "at 0:12 it's too fast", "make it 30 s", "it's for a Reel", "render the 9:16 cut", a reference to a video's `@promotions/01-logbook-to-payslip/promotion.md` or `direction.md` | [making-film.md](references/making-film.md), [reading-request.md](references/reading-request.md), [exploring-concepts.md](references/exploring-concepts.md), [picking-track.md](references/picking-track.md), [directing-voice.md](references/directing-voice.md) |
| Render | "Render all the promotions", "render the ones not rendered yet", "render crew-payroll's promotions", "re-render 01-one-photo" | [rendering-promotions.md](references/rendering-promotions.md) |
