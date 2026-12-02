# Promotion Contract

## Overview

Shared rules for every `building-promotion` recipe: the promotions root and its layouts, products, pitches, versions and promotions, `product.md`, the direction, `promotion.md`, the cast, HyperFrames, frame sizes and safe zones, the reading standard, the hard limits (with the honesty rules and disclosure), the brand kit, media and paid calls, the sound bank, the taste notes and the lane log, secrets, and discovery of the dependency skills.

## Guidelines

### Author signature

Static UUID identifying files created by this skill:

```text
d5c5849b-3fed-4204-a7a1-d245dcf86d09
```

Every `<promotions-root>/index.md`, `product.md`, `promotion.md`, `pitches.md`, `direction.md` and `brief.md`, the taste notes and the lane log carry this value in frontmatter `author`.

### Output layout

```text
<promotions-root>/                   # default: promotions/; one app per root
  .gitignore                         # from ../assets/promotions.gitignore
  index.md                           # root marker; intention: the app it promotes; usage_notes: yes | no
  product.md                         # the app's Brief, Study, Message
  pitches/                           # a video's rounds and pitches, every one kept for good
    pitches.md                       # the facts, each round, every pitch's status and versions, the films (from ../assets/pitches.md)
    board.html                       # the board: active pitches with their versions, the set-aside ones, the films (from ../assets/board.html)
    r<N>-direction.md                # round N's direction: the request sorted into slots (from ../assets/direction.md)
    p<NN>-<slug>/                    # one pitch, one artist's HyperFrames project: direction.md, brief.md, making-of.md; renders/v<N>.mp4 per version
  <NN-slug>/                         # one promotion: a video (grown from a pitch version, or made on the storyboard route) or a still
```

Another app gets its own root, wherever the user puts it (`promotions/` in one repo per app by default; `promotions/<app>/` when a repo holds several), never inside another root.

A video's folder:

```text
<NN-slug>/
  promotion.md                       # Spec, Versions, Music, Voice, Paid calls, Files
  direction.md                       # the film's direction; every note edits it
  brief.md                           # the artist's brief, its job the film (from ../assets/artist-brief.md)
  making-of.md                       # the artist's card: each moment, its time, and whose call it was
  comments.md                        # every round of comments, tied to slots (reviewing-film.md)
  stranger.md                        # every stranger's watch, by version
  STORYLINES.md, SPEC.md, REVIEW.md  # HyperFrames' own files, written by the artist
  STORYBOARD.md, boards/             # HyperFrames' storyboard, when one was posed
  index.html                         # root composition
  <name>.html                        # a further root composition: the ≤ 15 s cut, or another ratio
  compositions/                      # the artist's scenes, the real screens mounted in them
  assets/
    music/<cut>.<ext>, music/CREDITS.md
    vo/<id>.mp3, vo/raw/             # a voiced film: placed lines; takes, alignments, lines.json
    sfx/, sfx/CREDITS.md
    fonts/, images/, images/CREDITS.md
  hyperframes.json, package.json, meta.json, AGENTS.md, CLAUDE.md
  .hyperframes/                      # ignored: history, and credit-limit.json ({"credits": 0})
  renders/                           # ignored: <NN-slug>-<ratio>.mp4 (the latest), <NN-slug>-<ratio>-v<N>.mp4 (each earlier version); <NN-slug>-<name>-<ratio>.mp4 for a further root composition; sheets/
  snapshots/                         # ignored
```

A pitch's folder has the same layout, with no `promotion.md`, `comments.md` or `stranger.md`; its renders are `renders/v<N>.mp4`, one per version.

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
- No file of this skill is named `spec.md`, `review.md`, `storyboard.md` or `storylines.md`: HyperFrames' upper-case files share the folder, and a case-insensitive disk treats the two names as one file.

Templates: [`../assets/index.md`](../assets/index.md), [`../assets/product.md`](../assets/product.md), [`../assets/direction.md`](../assets/direction.md), [`../assets/promotion.md`](../assets/promotion.md) for a video, [`../assets/still-promotion.md`](../assets/still-promotion.md) for a still, a video's [`../assets/pitches.md`](../assets/pitches.md), [`../assets/artist-brief.md`](../assets/artist-brief.md) and [`../assets/board.html`](../assets/board.html), and the machine-wide [`../assets/taste.md`](../assets/taste.md) and [`../assets/lanes.md`](../assets/lanes.md).

### Products and promotions

| Unit | Is | Slug | New one when |
| --- | --- | --- | --- |
| Product | One app, studied from its source with one framing: one per root | The mockup folder's name; for a codebase, the app's name in kebab-case | A different app, in a new root |
| Round | One request's direction and the pitches made from it | `r<N>`: the highest round in `pitches.md` + 1 | A new request, more pitches, or "none of these" |
| Pitch | One artist's concept trailer: the whole film in miniature from its seed, with its treatment and its filled-in direction ([exploring-concepts.md](./exploring-concepts.md) → **The trailer**) | `p<NN>-slug`: `NN` = the highest pitch number in the root + 1; the slug names its idea (`p02-paper-to-arch`) | A new seed, a combine, or a new round |
| Version | One state of a pitch or a film: the user's note on it, made by its artist | `v<N>`: one pinned history entry labelled `v<N>: <the note>` and its render (**Versions**) | Every change the user asks of it |
| Promotion | One video grown from one pitch version or made on the storyboard route, or one still (a single image or a carousel): one audience, one message, one idea | `NN-slug`: `NN` = highest in the root + 1; the slug names the idea (`01-logbook-to-payslip`) | A pitch version the user names for a film; a round whose direction sets story, look and motion; a different audience, message or idea |

Any part of a promotion changes whenever the user asks. Nothing is deleted: a pitch the user drops is set aside, still on the board and still playable, and a film's earlier renders stay as its versions.

### Versions

A pitch or a film keeps its versions in its own HyperFrames project history, and each version's video beside it (`hf` per **HyperFrames** → **Running the CLI**):

- **Make one:** the artist starts the change with `hf history begin --who <pitch or film> --label "v<N>: <the user's note>"`, builds, ends it with `hf history end`, and renders. The director pins the entry (`hf history pin <id>`) so trimming never drops it, and records the version, its entry id and the note in `pitches.md` (a pitch) or `promotion.md` → **Versions** (a film). A hard-limit fix renders over the same version.
- **Build from an older one:** `hf history restore <its entry id>`, then make the next version from there.
- **Play any of them:** a pitch's are `renders/v<N>.mp4`; a film's earlier ones are `renders/<NN-slug>-<ratio>-v<N>.mp4`. `hf history peek <id>` reads an old version's files without changing anything.
- The history lives in the project's `.hyperframes/` and the videos in `renders/`, both kept out of git: the versions live on the machine that made them, and `pitches.md` and `promotion.md` are the committed record. Never delete `.hyperframes/`. Without history, the version videos still play, and the next version is built from the current files.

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
| **Brief** | The inputs the user or a wrapper skill fills: Promote, Sold vs shown, Offer, CTA and destination, Objective, Placement, Length, Breadth, Voice, Film look, Who it's for, Markets, Language and address, Trust and proof, Never say, Disclosure wording, Brand kit, Preferred lines | Study |
| **Study** | Audiences; features to show; proof; product look | Study |
| **Message** | Per audience: core line, anchor phrase, hooks; for stills, since a video's artists write their own words | Study |

A re-study rewrites these sections; each promotion keeps the **Spec**, the direction and the brief it was made from.

### The direction

What the user decided, what's still open, and who fills each part: one file per round, per pitch and per film ([`../assets/direction.md`](../assets/direction.md)), written by [reading-request.md](./reading-request.md) and edited by every note after it. The user's words go in as written, never rewritten.

| Slot | The question it answers | Becomes, in HyperFrames |
| --- | --- | --- |
| Message | What must the viewer know at the end? | "The one thing" its story starts from |
| Story · shapes the film | What's the idea, and in what order does it unfold? | The storyline (device, form, beats), or the user's own script or storyboard |
| Words | What exactly is written or said? | Titles and lines, used word for word |
| Product | How is the app shown, and which screens? | The real screens: the whole workspace, then the action |
| Look · shapes the film | Colours, type and images around the product | A `design.md` at the project's root, or `SPEC.md`'s LOOK line |
| Motion · shapes the film | How do things move and change? | `SPEC.md`'s MOTION line |
| Pace | How long does each thing stay, and what's the rhythm? | `SPEC.md`'s TIME line and its holds |
| Sound | Music, effects and voice | The track and voice files |
| Format | Length, shape, and where it's watched | `SPEC.md`'s OUTPUT line and length |
| Ending | How it closes, and what it asks | The end card, or the wrapper's end composition |

| State | Means | The artist |
| --- | --- | --- |
| `set` | A decision ("one word per cut, on the beat") | Follows it exactly; never changes it |
| `lean` | A direction ("premium", "something like this clip") | Stays inside it; every pitch varies within it |
| `open` | Nothing said | Fills it from its seed, the house defaults, or its own craft |

Each slot also names its **owner**: `you`, `reference`, `brand`, `house`, `seed` or `artist`. When two sources fill one slot, the higher wins:

1. **You:** the user's request and every note after it.
2. **Your reference:** a video, a storyboard or an earlier film the user points to.
3. **The brand:** the Brief's wrapper-filled fields ([reading-request.md](./reading-request.md) → **The Brief's slots**).
4. **House defaults:** open slots only, below.
5. **The seed:** open slots only ([exploring-concepts.md](./exploring-concepts.md) → **Seeds**).
6. **The artist:** its own craft, HyperFrames' defaults included.

The **Hard limits** sit outside the ladder: nobody overrides them, the user included.

House defaults, for open slots only:

| Slot | Default |
| --- | --- |
| Format | A 16:9 1920×1080 master, watched on a phone; 45–60 s |
| Product | Every **Clarity lesson** in the taste notes |
| Sound | A music bed; no voice |
| Ending | The artist's own end |

### promotion.md

Frontmatter `format` is `video` (the default when absent) or `still`. A video's sections, written as facts; the film itself is told by its `direction.md`, `brief.md` and `making-of.md`:

| Section | Holds |
| --- | --- |
| **Spec** | Audience; the facts and the offer with its reason; the route (from a pitch version, or the storyboard route); the seed and the idea; length; ratios; voice mode |
| **Versions** | Each version: its render, its history entry, the user's words that made it with their tag and the slots they edited, and its comments' round |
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

### The cast

| Role | Who | Gets | Does | Never |
| --- | --- | --- | --- | --- |
| The user | The client | The direction readback, the board, the storyboard, each film with its comments | Gives any steer, from nothing to a full spec or a reference video; checks the direction; works the board; approves the storyboard; picks each film's track and voice; approves or notes each film | Needs to know a craft word |
| Director | The main agent | `product.md`, the source's files, the taste notes, the lane log, the user's words | Reads the request into the direction, picks the seeds, prepares HyperFrames' inputs, writes the briefs, keeps the board and `pitches.md`, cuts the tracks, casts the voice, runs the stranger, writes the comments, turns every note into a direction edit, keeps the taste notes and the lane log | Builds a film, writes its lines, or changes a slot the user set |
| Artists | One subagent per pitch, run in parallel | One brief | Builds its trailer in HyperFrames; grows it into the film when the user picks it; makes each version | Sees the other pitches, talks to the user, opens this skill, or changes a set slot |
| Stranger | A fresh subagent for every watch of a film | The frames at phone size and the length | Says what it understood, where it got lost, and the 3 weakest moments | Reads the brief, the direction, the facts or the artist's card; watches a pitch |

- Spawn a round's artists in one message, so they run in parallel (Claude Code: `Agent`, effort `xhigh`). Each gets only: "You are a motion artist. Read `<brief path>` and do what it says." Continue an artist by messaging it (Claude Code: `SendMessage` to its id). Spawn a new one, with its brief, its folder, its card and the user's words, only when it's gone.
- A round has 3 pitches unless the user asks for another number. Tell the user the cost when they ask for more than 3: each artist runs to about half a million tokens.
- Subagents can't spawn subagents, so the director is the agent the user talks to, and runs the stranger.
- Without subagents, the main agent builds each pitch in turn from its brief alone, watches as the stranger itself before reading the facts, and tells the user the pitches weren't made apart and the watch wasn't independent.

### HyperFrames

The artist makes every film with the hyperframes skill, as written. building-promotion uses it only through what it reads and writes, and never edits its files.

**What goes in.** Every steer enters as something HyperFrames already gives way to:

| building-promotion gives | HyperFrames takes it as |
| --- | --- |
| `direction.md`, the user's words as written | The person's request: it follows their script, storyboard or reference, and uses their copy word for word |
| A `design.md` at the project's root, only when Look is set to one | The project's design spec: its colours and fonts are fixed |
| A reference video | "From a reference": its grammar, never its content |
| The source's screens, mounted | The person's screenshots: real UI first |
| The user's track | The person's own track, used as given |
| The voice takes | The narration: the voice is the clock |
| "No stops" | Its no-stops mode: it builds its own pick and names the other storylines |
| A seed | A limit on its storylines, in its own devices and forms |

**What comes back:** `STORYLINES.md` (the treatment on the board), `SPEC.md`, `STORYBOARD.md` and `boards/` (the storyboard route), `check --json` warnings and the `snapshot --review` sheets (comments), `REVIEW.md` (the artist's own notes), the history (versions), and the renders.

#### Running the CLI

- `<hyperframes>` is the found hyperframes skill's folder (**Discover dependency skill**). `hf <command>` means `node "<hyperframes>/scripts/plugin-cli.mjs" --cli-version <release> <command>`, run in the project's folder; never `npx hyperframes` in a project, and never a project's own scripts or pins.
- `<release>`: once per run, before any artist starts, the director runs `node "<hyperframes>/scripts/plugin-cli.mjs" --cli-version latest --version` and uses the version it prints in every brief. The one call also fills npm's cache, so artists starting together don't race in it.
- A new project: `hf init <dir> --skip-skills --resolution <the master's>`, then the director writes `<dir>/.hyperframes/credit-limit.json` as `{"credits": 0}`, so HyperFrames refuses every paid call by itself.

#### The artist's run mode

- "The person" in HyperFrames is the director: the artist never asks the user anything.
- No stops: HyperFrames' own no-stops mode. The storyboard route is the one exception ([making-film.md](./making-film.md) → **5. The plan, and the storyboard**).
- Free tools only: media-use's local tools, asked for by name (`--local-only`); never HeyGen, its signed-in catalog and search included; no paid HyperFrames feature (cloud render, reverse, templates). Renders run locally.
- Usage notes follow the root marker's `usage_notes`: `no` → never run `events` or `feedback`.

#### The director's part

- Relays a stale-skills notice or a `_meta.updateNotice` to the user once per conversation, with `npx hyperframes skills update` for them to run, and carries on with what's installed. It never installs or updates HyperFrames' skills itself.
- Starts the Studio preview (`hf preview --port <port>`) when the user should see one, and passes on HyperFrames' desktop-app and preview offers once, for the film the user picks.

### Frame sizes and safe zones

| Cut | Ratio and size | Length | Words that must be read sit in |
| --- | --- | --- | --- |
| Master (the default) | 16:9, 1920×1080 | The direction's Format | x 96–1824, y 54–918: 5 % in from the sides and top, clear of the bottom 15 %, where the player lays its controls, progress bar and captions |
| Master, Reels | 9:16, 1080×1920 | The direction's Format | x 65–1015, y 270–1536: clear of the top 14 % and bottom 20 %, where the platform lays the name, the caption and its controls; from y 960 down, also left of x 950, clear of the right-hand buttons |
| Master, paid Reels | 9:16, 1080×1920 | The direction's Format | x 65–1015, y 270–1248: clear of Meta's paid Reels zones (top 14 %, bottom 35 %, sides 6 %) |
| Feed | 4:5 1080×1350, or 1:1 1080×1080 | 15–30 s | 6 % each side, 5 % top and bottom |
| Short cut | The master's | ≤ 15 s | As the master |
| TikTok | 9:16, 1080×1920 | 15–35 s | Its In-Feed safe-zone template; nothing under the right rail |

- The direction's Format (from the user's words or the Brief's **Placement**) picks the master: 16:9 unless it names Reels, TikTok or a feed; organic unless it says paid. The skill never picks a platform itself. The zones bound the words the viewer must read, never the picture.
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

### Reading standard

A video's words follow HyperFrames' own standard: text meant to be read is at least 2.6 % of the frame's short side (28 px at 1080), held 0.5 s + 0.3 s a word, the last line at least 2 s. A UI value the film asks the viewer to read counts as text. `check` warns on `line_unread` and `text_below_floor`, and the `snapshot --review` phone sheet shows whether each line reads at 360 px. A Pace or Words slot the user set may break it; the warning then reaches the user as a comment.

### Hard limits

Every render keeps them ([reviewing-film.md](./reviewing-film.md) → **The hard-limit scan**); a break is fixed before the user sees the render.

| # | Limit | Holds when |
| --- | --- | --- |
| 1 | Licences | Every track, effect, font, image, block and generated output is cleared for commercial use, with a row in its `CREDITS.md` |
| 2 | Paid calls | None runs without the user's approved cost table (**Media and paid calls**) |
| 3 | Flashes | ≤ 3 in any one second |
| 4 | Truth | The **Honesty rules** hold; a mockup source, or sold ≠ shown, carries the **Disclosure** |
| 5 | Other people's property | No other brand's logo, screens or sounds; no real person's face, voice or name without consent |
| 6 | Privacy | Sample data uses made-up people |
| 7 | No fake people | An AI voice, or an AI or stock person, never passes as a real customer or a real person |

#### Honesty rules

- Scenes rebuild the app from its source; the skill never runs it. They show only states, controls, strings and values the source defines, never an unreleased feature as available.
- A state derived from the source's own rules and values may show (a shortfall carried to the next bill). A rule or feature the source lacks may not.
- Never a speed the app lacks. An AI or slow step shows its working state before its result, even when the beat grid compresses time.
- A mockup line that promises an outcome ("No missed orders on rush days.") is blurred or left out; plain feature rows stay.
- An AI output or transcript on screen is the source's own sample data.
- A simplified screen hides the rest of the real screen; it never writes new UI copy or recolours the product.
- Claims, numbers, customers and reviews come only from **Study** → **Proof**. A testimonial is a consenting customer's quote, with any material connection disclosed and its result typical or stated as not typical.
- No stock, illustrated or AI person uses or praises the product. A real member of the seller's team may speak to camera.
- The voice may say seller and offer facts the picture can't show: who builds it, what's free, what happens next. It never says a product fact the picture doesn't show, a sample UI number as a claim, or a speed, outcome or saving.
- Urgency and scarcity come only from a real date or limit.
- A named rival appears only with a reproducible benchmark in **Proof**, its test conditions shown, and the user's approval.
- A chat or notification is a generic UI inside a drawn phone, never a platform's own UI or sound.

#### Disclosure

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

The seller's constants, from the Brief's **Brand kit**, the same in every promotion. In a video they fill brand-owned slots ([reading-request.md](./reading-request.md) → **The Brief's slots**):

| Element | Use |
| --- | --- |
| Mark | On the end card, and wherever the promotion names the seller; never a logo card that blocks the opening |
| Colours | The seller's words and the end card; never inside the product's UI |
| Type | The seller's words: the sold line, the who line, the disclosure line and the end card. Other words may take any face the film needs |
| Sonic cue | An in-house sound with the mark; never a stock track's ending, since the Pixabay licence bars trademark use |
| Voice | The seller's voice, when the Brief names one, in every voiced film |
| End composition | A wrapper's ready-made outro or end card: the film's last seconds, and the Ending slot, set by the brand. The artist changes only what the wrapper allows (such as its timing, size or position) and keeps the rest |

### Media and paid calls

| Ingredient | Source |
| --- | --- |
| App screens | Rebuilt in the scenes from the source: a mockup's screen HTML and sample data, or a codebase's components and fixtures |
| Voice | ElevenLabs through text-to-speech; paid |
| Music | A Pixabay track the user picks and downloads while logged in, so the licence sits on their account; the agent never downloads it. Or none |
| Sound effects | Free libraries (Kenney and Freesound CC0, Pixabay sound effects, Freesound CC-BY with credit; never CC-BY-NC), the **Sound bank**, a tone made in-house (synthesized; credited as made in-house), ElevenLabs sound effects through sound-effects (paid, optional), or none |
| Images | Built in HTML, CSS or SVG; the user's or the seller's own files; fetched by the artist from a free source whose licence allows commercial use (Pexels, Unsplash, Pixabay, Openverse CC0 or CC BY with credit); or made on this machine by media-use's local FLUX, when installed. Each gets a row in `assets/images/CREDITS.md`: file, source, licence, URL. No person in one uses or praises the product |
| Fonts | Files in `assets/fonts/` with their licences (Google Fonts under the OFL, the product's, the seller's); never a system font |
| Mixing | media-use's local tools: volume lanes, ducking, carve, effect chains, loudness |
| Still renders | `render-still.mjs`, on the local Playwright Chromium; no paid call |
| Registry blocks | hyperframes-registry; check each block's own licence |

- Never HeyGen (catalog music, voices, avatars, image search, generation): free-plan output is for personal, non-commercial use (https://www.heygen.com/terms), and its paid calls bill HyperFrames credits.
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
| Effect | `kind` (`tap`, `tick`, `pop`, `ping`, `notify`, `stamp`, `foley`, `processing`, `tone`); `material`; `source` (library and page URL, the ElevenLabs request, or "made in-house" with its recipe); `licence`; `analysis` from `hf audio <file> --json` (onset, `moments.peak`, tail end, LUFS, true peak); `made_for` |
| Track | `title`, `uploader`, `page_url`, `labels` as read on the track page (Content ID Registered, AI generated); `licence` (the certificate's path); `bpm`; `downbeat_offset` verified at the drop; `sections` (intro, lift, drop, ending, in seconds); `cuts` (promotion and recipe) |

- **Intake:** each file goes in as it arrives, with its sidecar. Nothing in the bank is edited; a take the user calls flawed is deleted.
- **Into a promotion:** an effect is copied under its bank name into `assets/sfx/`; a track is cut into `assets/music/`. Each folder's `CREDITS.md` gets one row per file: file, source, licence, URL.

### Taste notes and the lane log

Kept beside the **Sound bank**, for every repository on this machine, and never committed:

```text
~/.awesome-skills/building-promotion/
  taste.md                           # the user's reasons from every gate (from ../assets/taste.md)
  lanes.md                           # the lane log: every seed tried (from ../assets/lanes.md)
```

- **Taste notes.** Only the director writes them ([making-film.md](./making-film.md) → **11. Taste notes and the lane log**). Each entry is the user's own words, never paraphrased into a rule they didn't say, then one line on what it means, under one section:
  - **Clarity lessons** are a house default for the Product slot, in every brief;
  - **Style reactions** never filter an idea or reach a brief; they steer the seeds only through the lane log's tags;
  - **Brand and sound** go to the Brief's inputs or to [directing-sound.md](./directing-sound.md).
- **The lane log.** Every seed tried, on every product, with the user's reaction and its tags ([exploring-concepts.md](./exploring-concepts.md) → **The lane log**); read before every round's seeds.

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
