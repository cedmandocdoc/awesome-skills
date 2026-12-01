# Promotion Contract

## Overview

Shared rules for every `building-promotion` recipe: the promotions root and its layouts, products, pitches and promotions, `product.md`, `promotion.md` for a video and for a still, frame sizes, safe zones and read sizes, honesty rules, disclosure, the brand kit, media and paid calls, the sound bank, the taste notes and the lane log, secrets, and discovery of the dependency skills.

## Guidelines

### Author signature

Static UUID identifying files created by this skill:

```text
d5c5849b-3fed-4204-a7a1-d245dcf86d09
```

Every `<promotions-root>/index.md`, `product.md`, `promotion.md`, `pitches.md` and `brief.md`, the taste notes and the lane log carry this value in frontmatter `author`.

### Output layout

```text
<promotions-root>/                   # default: promotions/; one app per root
  .gitignore                         # from ../assets/promotions.gitignore
  index.md                           # root marker; intention: the app it promotes
  product.md                         # the app's Brief, Study, Message
  pitches/                           # a video's pitches, every one kept for good
    pitches.md                       # the facts, each round's steer and lanes, every pitch's status and versions, the user's words (from ../assets/pitches.md)
    board.html                       # the board: active pitches with their versions, the set-aside ones, the films (from ../assets/board.html)
    p<NN>-<slug>/                    # one pitch, one artist's HyperFrames project: brief.md, making-of.md, stranger.md; renders/v<N>.mp4 per version
  <NN-slug>/                         # one promotion: a video (a copy of a pitch version, grown into the film) or a still
```

Another app gets its own root, wherever the user puts it (`promotions/` in one repo per app by default; `promotions/<app>/` when a repo holds several), never inside another root.

A video's folder:

```text
<NN-slug>/
  promotion.md                       # Spec, Rounds, Music, Voice, Paid calls, Files
  brief.md                           # the artist's brief, its job the film (from ../assets/artist-brief.md)
  making-of.md                       # the artist's card: each moment, its time, and whose call it was
  stranger.md                        # every stranger's watch, by round
  index.html                         # root composition
  <name>.html                        # a further root composition: the ≤ 15 s cut, or another ratio
  compositions/                      # the artist's scenes, the real screens mounted in them
  assets/
    music/<cut>.<ext>, music/CREDITS.md
    vo/<id>.mp3, vo/raw/             # a voiced film: placed lines; takes, alignments, lines.json
    sfx/, sfx/CREDITS.md
    fonts/, images/
  hyperframes.json, package.json, meta.json, AGENTS.md, CLAUDE.md
  renders/                           # ignored: <NN-slug>-<ratio>.mp4 (the latest), <NN-slug>-<ratio>-v<N>.mp4 (each earlier version); <NN-slug>-<name>-<ratio>.mp4 for a further root composition; sheets/
  snapshots/                         # ignored
```

A pitch's folder has the same layout, with no `promotion.md`; its renders are `renders/v<N>.mp4`, one per version.

A still's folder:

```text
<NN-slug>/
  promotion.md                       # Spec, Message plan, Frame sheet, Files
  styles.css                         # the seller's tokens, type and shared pieces
  frames/<NN>-<ratio>.html           # one page per frame and ratio (01-4x5.html), <body data-size="1080x1350">
  render-still.mjs                   # copied from ../scripts/render-still.mjs
  assets/
    screens/                         # the source screens the frames show, with the files they read
    fonts/, images/, images/CREDITS.md
  renders/                           # ignored: <NN>-<ratio>.png and .jpg, thumbs/, sheet-<ratio>.png
```

- A promotion folder is source: every file it reads to render is committed. Only its outputs and caches stay out of git.
- A promotion keeps only what its video plays: the cut, not the full track. Full tracks and effect takes live in the **Sound bank**; voice takes stay in `assets/vo/raw/`.
- Files reused from another promotion (an end composition, a cut, a take) are copied in.

Templates: [`../assets/index.md`](../assets/index.md), [`../assets/product.md`](../assets/product.md), [`../assets/promotion.md`](../assets/promotion.md) for a video, [`../assets/still-promotion.md`](../assets/still-promotion.md) for a still, a video's [`../assets/pitches.md`](../assets/pitches.md), [`../assets/artist-brief.md`](../assets/artist-brief.md) and [`../assets/board.html`](../assets/board.html), and the machine-wide [`../assets/taste.md`](../assets/taste.md) and [`../assets/lanes.md`](../assets/lanes.md).

### Products and promotions

| Unit | Is | Slug | New one when |
| --- | --- | --- | --- |
| Product | One app, studied from its source with one framing: one per root | The mockup folder's name; for a codebase, the app's name in kebab-case | A different app, in a new root |
| Pitch | One artist's opening of the film in its lane: 20–30 s at the film's pace, ending on a bar line, with a one-line plan for the rest | `p<NN>-slug`: `NN` = the highest pitch number in the root + 1; the slug names its idea (`p02-paper-to-arch`) | A new lane, a combine of pitches, or a rewritten brief |
| Version | One state of a pitch: the user's note on it, made by its artist | `v<N>`: one pinned history entry labelled `v<N>: <the note>` and `renders/v<N>.mp4` (**Pitch versions**) | Every change the user asks of that pitch |
| Promotion | One video grown from one pitch version, or one still (a single image or a carousel): one audience, one message, one idea | `NN-slug`: `NN` = highest in the root + 1; the slug names the idea (`01-logbook-to-payslip`) | A pitch version the user names for a film; a different audience, message or idea |

Any part of a promotion changes whenever the user asks. Nothing is deleted: a pitch the user drops is set aside, still on the board and still playable, and a film's earlier renders stay as its versions.

### Pitch versions

A pitch keeps its versions in its own HyperFrames project history (`npx hyperframes history`), and each version's video beside it:

- **Make one:** the artist starts the change with `npx hyperframes history begin --who <pitch> --label "v<N>: <the user's note>"`, builds, ends it with `npx hyperframes history end`, and renders `renders/v<N>.mp4`. The director pins the entry (`npx hyperframes history pin <id>`) so trimming never drops it, and writes the version, its entry id and the note under the pitch in `pitches.md`. The stranger's fix before the user sees a version renders over that same version.
- **Build from an older one:** `npx hyperframes history restore <its entry id>`, then make the next version from there.
- **Play any of them:** the board plays the `v<N>.mp4` files; `history peek <id>` reads an old version's files without changing anything.
- The history lives in the project's `.hyperframes/` and the videos in `renders/`, both kept out of git: the versions live on the machine that made them, and `pitches.md` is the committed record. Never delete `.hyperframes/`. History is a trial HyperFrames feature: without it, the version videos still play, and the next version is built from the current files.

### Resolve promotions root

Search the repository for `index.md` with frontmatter `doc_type: promotions-index`, `generated_by: building-promotion`, and `author` = **Author signature**.

| Matches | Action |
| --- | --- |
| One | Use it |
| Several | Use the one whose `@`-path or `intention` matches the request; ask when unclear (list each `index.md` path) |
| None, on Study or Set up | `SKILL.md` → **Setup** creates one |
| None, other intents | Stop and report that no promotions root exists |

The root's `product.md` is its product. Resolve a promotion by `@`-path, `NN`, or the user's words against the root's `*/promotion.md`; several matches → ask. Read and write only under the resolved root.

### product.md

About 1,500 words at most: the Brief and the identity's rows as given, the rest short facts and the audience's words, no narration.

| Section | Holds | Written by |
| --- | --- | --- |
| Frontmatter | `source` (the mockup folder or codebase path), `studied` (date) | Study |
| **Brief** | The inputs the user or a wrapper skill fills: Promote, Sold vs shown, Offer, CTA and destination, Objective, Placement, Length, Breadth, Voice, Who it's for, Markets, Language and address, Trust and proof, Never say, Disclosure wording, Brand kit, Preferred lines | Study |
| **Study** | Audiences; features to show; proof; product look | Study |
| **Message** | Per audience: core line, anchor phrase, hooks; for stills, since a video's artists write their own words | Study |

A re-study rewrites these sections; each promotion keeps the **Spec** and the brief it was made from.

### promotion.md

Frontmatter `format` is `video` (the default when absent) or `still`. A video's sections, written as facts; the film itself is told by its `brief.md` and `making-of.md`:

| Section | Holds |
| --- | --- |
| **Spec** | Audience; the facts and the offer with its reason; the steer; the lane and the idea, and the pitch version it came from; length; ratios; voice mode |
| **Rounds** | Each stranger's watch and the tests it failed, each of the user's calls in their words, with its tag and where it was routed, and each film version's render |
| **Music** | Title, uploader, page URL, labels, BPM, the grid (downbeat offset), the cut recipe |
| **Voice** | A voiced film: the voice, model and settings, and why; per line, its takes and the pick |
| **Paid calls** | The approved cost table; each call, its size, and when it ran |
| **Files** | The renders and each further ratio's root composition; the cover still; a voiced film's caption file and music-and-effects stem |

A still's sections:

| Section | Holds |
| --- | --- |
| **Spec** | Audience, format (single, or carousel and its frame count), structure, concept and angle, preset, focal device, ratios |
| **Message plan** | The jobs ([writing-message.md](./writing-message.md) → **The seven jobs and the trust beat**), in the audience's words, each with its frame or zone |
| **Frame sheet** | Per frame: block, job, read words by role, the picture that proves it, the focal point, the brand touch |
| **Files** | The renders per frame and ratio, in posting order, and the sheet |

### Frame sizes and safe zones

| Cut | Ratio and size | Length | Words that must be read sit in |
| --- | --- | --- | --- |
| Master (the default) | 16:9, 1920×1080 | The Spec's length | x 96–1824, y 54–918: 5 % in from the sides and top, clear of the bottom 15 %, where the player lays its controls, progress bar and captions |
| Master, Reels | 9:16, 1080×1920 | The Spec's length | x 65–1015, y 270–1536: clear of the top 14 % and bottom 20 %, where the platform lays the name, the caption and its controls; from y 960 down, also left of x 950, clear of the right-hand buttons |
| Master, paid Reels | 9:16, 1080×1920 | The Spec's length | x 65–1015, y 270–1248: clear of Meta's paid Reels zones (top 14 %, bottom 35 %, sides 6 %) |
| Feed | 4:5 1080×1350, or 1:1 1080×1080 | 15–30 s | 6 % each side, 5 % top and bottom |
| Short cut | The master's | ≤ 15 s | As the master |
| TikTok | 9:16, 1080×1920 | 15–35 s | Its In-Feed safe-zone template; nothing under the right rail |

- The Brief's **Placement** or the run's steer picks the master: 16:9 unless it names Reels, TikTok or a feed; organic unless it says paid. The skill never picks a platform itself. The zones bound the words the viewer must read, never the picture.
- A further ratio is a crop when every read word and control sits inside the crop; otherwise it gets its own root composition.

| Still | Ratio and size | Words that must be read sit in |
| --- | --- | --- |
| Feed | 4:5, 1080×1350 | 6 % each side, 5 % top and bottom: x 65–1015, y 68–1282 |
| Square | 1:1, 1080×1080 | 6 % each side, 5 % top and bottom |
| Full screen | 9:16, 1080×1920 | x 65–1015, y 270–1536: clear of the top 14 % and bottom 20 %, where full-screen viewers lay their own controls |
| Landscape | 1.91:1, 1200×628 | 5 % on every side |

- The Brief's **Placement** names a still's ratios; the first is the master. A carousel keeps one ratio for every frame.
- A still's further ratio is its own frame page, laid out for that frame from the same pieces; never a stretch.
- These values are a snapshot of the platforms' guides; refresh them when a guide changes.

### Read sizes

The smallest word the viewer must read, by where the film is watched: the Brief's **Placement** or the run's steer; none → a phone.

| Watched on | 16:9 | 9:16, 4:5 or 1:1 |
| --- | --- | --- |
| A phone (the default) | 54 px: the frame plays about 393 pt wide, and 11 pt is the smallest readable text | 30 px |
| A desktop or TV screen | 28 px | 28 px |

A UI value reads when its size on its screen × the film's scale reaches the row's size: on a phone at 16:9, a 14 px label needs about 3.9×, 24 px money about 2.3×.

### Honesty rules

- Scenes rebuild the app from its source; the skill never runs it. They show only states, controls, strings and values the source defines, never an unreleased feature as available.
- A state derived from the source's own rules and values may show (a shortfall carried to the next bill). A rule or feature the source lacks may not.
- Never a speed the app lacks. An AI or slow step shows its working state before its result, even when the beat grid compresses time.
- A mockup line that promises an outcome ("No missed orders on rush days.") is blurred or left out; plain feature rows stay.
- An AI output or transcript on screen is the source's own sample data.
- A simplified screen hides the rest of the real screen; it never writes new UI copy or recolours the product.
- Claims, numbers, customers and reviews come only from **Study** → **Proof**. A testimonial is a consenting customer's quote, with any material connection disclosed and its result typical or stated as not typical.
- No stock, illustrated or AI person uses or praises the product. A real member of the seller's team may speak to camera; an AI voice never claims to be a real person.
- The voice may say seller and offer facts the picture can't show: who builds it, what's free, what happens next. It never says a product fact the picture doesn't show, a sample UI number as a claim, or a speed, outcome or saving.
- Urgency and scarcity come only from a real date or limit.
- A named rival appears only with a reproducible benchmark in **Proof**, its test conditions shown, and the user's approval.
- A chat or notification is a generic UI inside a drawn phone, never a platform's own UI or sound.
- Everything in the Brief's **Never say** stays out of every line, caption, label and card.

### Disclosure

A mockup source, or a promotion where sold ≠ shown, carries:

| Where | What |
| --- | --- |
| Every frame that shows the app | A small "Sample" chip inside the app's own header. A crop that cuts the chip out carries the disclosure line, small, in a corner of the read band instead |
| The app's first appearance | The Brief's disclosure line ("Sample app · built by <Seller>") for ≥ 2 s |
| Every AI result | "Illustrative" |
| End card | The disclosure line again |

On a still, the app's first appearance is the first frame that shows it, and the end card is a carousel's last frame; a single carries the disclosure line once. A still that shows no app carries no disclosure line; a subline or the CTA names the seller ([writing-copy.md](./writing-copy.md) → **The words-only read**).

Frames rebuilt from a codebase, where sold = shown, carry none.

### Brand kit

The seller's constants, from the Brief's **Brand kit**, the same in every promotion:

| Element | Use |
| --- | --- |
| Mark | On the end card, and wherever the promotion names the seller; never a logo card that blocks the opening |
| Colours | The seller's words and the end card; never inside the product's UI |
| Type | The seller's words: the sold line, the who line, the disclosure line and the end card. Other words may take any face the promotion's idea needs |
| Sonic cue | An in-house sound with the mark; never a stock track's ending, since the Pixabay licence bars trademark use |
| Voice | The seller's voice, when the Brief names one, in every voiced film |
| End composition | A wrapper's ready-made outro or end card: the film's last seconds, and the only part with a fixed place. The artist changes only what the wrapper allows (such as its timing, size or position) and keeps the rest. With none, the artist ends the film as it sees fit |

### Media and paid calls

| Ingredient | Source |
| --- | --- |
| App screens | Rebuilt in the scenes from the source: a mockup's screen HTML and sample data, or a codebase's components and fixtures |
| Voice | ElevenLabs through text-to-speech; paid |
| Music | A Pixabay track the user picks and downloads while logged in, so the licence sits on their account; the agent never downloads it. Or none |
| Sound effects | Free libraries (Kenney and Freesound CC0, Pixabay sound effects, Freesound CC-BY with credit; never CC-BY-NC), the **Sound bank**, a tone made in-house (synthesized; credited as made in-house), ElevenLabs sound effects through sound-effects (paid, optional), or none |
| Mixing | media-use: volume lanes, ducking, carve, effect chains, loudness; never its music, effect or voice sourcing |
| Fonts | Files in `assets/fonts/` with their licences; never a system font |
| Images | Built in HTML, CSS or SVG; the seller's brand files; or a photo under a licence that allows commercial use, credited in `assets/images/CREDITS.md`, with no person in it using or praising the product |
| Still renders | `render-still.mjs`, on the local Playwright Chromium; no paid call |
| Registry blocks | hyperframes-registry; check each block's own licence |

- Never HeyGen services (catalog music, TTS, avatars, image search): free-plan output is for personal, non-commercial use (https://www.heygen.com/terms).
- Before any paid call, show a cost table (what, model, text or prompt, size, credits: TTS about 1 a character, effects about 200 a generation; https://elevenlabs.io/pricing) and wait for the user's go. Its approval covers every call it lists; a call outside it gets its own table. Never retry a paid call without asking.
- Set `model_id` on every ElevenLabs call; the endpoints default to older models.
- A 402 (`insufficient_credits`) → keep what arrived, stop, and report.

### Sound bank

Every downloaded track and every effect take, kept for every repository on this machine and never committed:

```text
~/.awesome-skills/building-promotion/media/
  sfx/<kind>_<material>_<sha8>.<ext>, .json        # one take; <sha8> = first 8 hex of its SHA-256
  music/<uploader>_<title-slug>_<sha8>.<ext>, .json  # one full track the user downloaded
```

| Sidecar | Fields |
| --- | --- |
| Effect | `kind` (`tap`, `tick`, `pop`, `ping`, `notify`, `stamp`, `foley`, `processing`, `tone`); `material`; `source` (library and page URL, the ElevenLabs request, or "made in-house" with its recipe); `licence`; `analysis` from `npx hyperframes audio <file> --json` (onset, `moments.peak`, tail end, LUFS, true peak); `made_for` |
| Track | `title`, `uploader`, `page_url`, `labels` as read on the track page (Content ID Registered, AI generated); `licence` (the certificate's path); `bpm`; `downbeat_offset` verified at the drop; `sections` (intro, lift, drop, ending, in seconds); `cuts` (promotion and recipe) |

- **Intake:** each file goes in as it arrives, with its sidecar. Nothing in the bank is edited; a take the user calls flawed is deleted.
- **Into a promotion:** an effect is copied under its bank name into `assets/sfx/`; a track is cut into `assets/music/`. Each folder's `CREDITS.md` gets one row per file: file, source, licence, URL.

### Taste notes and the lane log

Kept beside the **Sound bank**, for every repository on this machine, and never committed:

```text
~/.awesome-skills/building-promotion/
  taste.md                           # the user's reasons from every gate (from ../assets/taste.md)
  lanes.md                           # the lane log (from ../assets/lanes.md)
```

- **Taste notes.** Only the director writes them ([creating-promotion.md](./creating-promotion.md) → **12. Taste notes and the lane log**). Each entry is the user's own words, never paraphrased into a rule they didn't say, then one line on what it means, under one section:
  - **Clarity lessons** go into part 4 of every brief;
  - **Style reactions** never filter an idea or reach a brief; they steer the lanes only through the lane log's tags;
  - **Brand and sound** go to the wrapper's inputs or to [directing-sound.md](./directing-sound.md).
- **The lane log.** Every lane tried, on every product, with the user's reaction and its tags ([choosing-lanes.md](./choosing-lanes.md) → **The lane log**); read before every round's lanes.

### Secrets

Secrets live in the main worktree's `.env`, so every worktree reads one file:

```bash
env="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/.env"
```

- Never open or print it, and never take a key pasted in chat.
- Load it (`set -a; . "$env"; set +a`) before following an ElevenLabs skill; never run their `onboard init`.

### Discover dependency skill

Locate `hyperframes`, `hyperframes-registry`, `media-use`, `text-to-speech`, `setup-api-key` and `sound-effects` (third-party; match by `name`):

1. Explicit pointers — `AGENTS.md`, the user request, `@`-mentioned skills.
2. Project roots — glob `<root>/<skill-name>/SKILL.md` (`.agents/skills/`, `.cursor/skills/`, `.claude/skills/`, `.codex/skills/`, `.github/skills/`, and the other agent skill directories).
3. User-level roots — same layout under `~/` (for example `~/.cursor/skills/`, `~/.agents/skills/`). Prefer a project copy over a user copy of the same `name`.
4. Custom roots named in `AGENTS.md` or by the user.
5. Read each candidate `SKILL.md` frontmatter; accept a unique `name`.

Found → open its `SKILL.md` and follow it by intent.
