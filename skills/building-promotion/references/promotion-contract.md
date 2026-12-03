# Promotion Contract

## Overview

Shared rules for every `building-promotion` recipe: the promotions root and its layouts, products, pitches, versions and promotions, the study sheet, `product.md`, the product kit, the direction, `promotion.md`, the cast, HyperFrames, frame sizes and safe zones, the reading standard, the hard limits (with the honesty rules and disclosure), the brand kit, media and paid calls, the music bank, secrets, and discovery of the dependency skills.

## Guidelines

### Author signature

Static UUID identifying files created by this skill:

```text
d5c5849b-3fed-4204-a7a1-d245dcf86d09
```

Every `<promotions-root>/index.md`, `product.md`, `promotion.md`, `pitches.md`, `direction.md` and `brief.md` carries this value in frontmatter `author`.

### Output layout

```text
<promotions-root>/                   # default: promotions/; one product per root
  .gitignore                         # from ../assets/promotions.gitignore
  index.md                           # root marker; intention: the product it promotes; usage_notes: yes | no
  product.md                         # the study sheet's states, the Brief, the Study
  kit/                               # the product kit: the product's real visuals and look (The product kit)
  pitches/                           # a video's rounds and pitches, every one kept for good
    pitches.md                       # the facts, each round, every pitch's status and versions, the films (from ../assets/pitches.md)
    board.html                       # the board: active pitches with their versions, the set-aside ones, the films (from ../assets/board.html)
    r<N>-direction.md                # round N's direction: the request sorted into slots (from ../assets/direction.md)
    p<NN>-<slug>/                    # one pitch, one artist's HyperFrames project: direction.md, brief.md, making-of.md; renders/v<N>.mp4 per version
  <NN-slug>/                         # one promotion: a video grown from a pitch version, or made on the storyboard route
```

Another product gets its own root, wherever the user puts it (`promotions/` in one repo per product by default; `promotions/<product>/` when a repo holds several), never inside another root.

A promotion's folder:

```text
<NN-slug>/
  promotion.md                       # Spec, Versions, Music, Voice, Paid calls, Files
  direction.md                       # the film's direction; every note edits it
  brief.md                           # the artist's brief, its job the film (from ../assets/artist-brief.md)
  making-of.md                       # the artist's card: each moment, its time, and whose call it was
  STORYLINES.md, SPEC.md, REVIEW.md  # HyperFrames' own files, written by the artist; REVIEW.md is the note the user reads
  STORYBOARD.md, boards/             # HyperFrames' storyboard, when one was posed
  index.html                         # root composition
  <name>.html                        # a further root composition: the ≤ 15 s cut, or another ratio
  compositions/                      # the artist's scenes
  assets/
    music/<cut>.<ext>, music/CREDITS.md
    music/full/                      # ignored: the full track the user picked, which the artist cuts
    vo/<id>.mp3, vo/raw/             # a voiced film: the picked takes; every take, its alignment, lines.json
    sfx/, sfx/CREDITS.md
    fonts/, images/, images/CREDITS.md
  hyperframes.json, package.json, meta.json, AGENTS.md, CLAUDE.md
  .hyperframes/                      # ignored: history, and credit-limit.json ({"credits": 0})
  renders/                           # ignored: <NN-slug>-<ratio>.mp4 (the latest), <NN-slug>-<ratio>-v<N>.mp4 (each earlier version); <NN-slug>-<name>-<ratio>.mp4 for a further root composition
  snapshots/                         # ignored
```

A pitch's folder has the same layout, with no `promotion.md`; its renders are `renders/v<N>.mp4`, one per version.

- A promotion folder is source: every file it reads to render is committed. Only its outputs and caches stay out of git.
- A promotion commits only what its video plays: the cut, not the full track, which stays in `assets/music/full/` (ignored) and the **Music bank**; voice takes stay in `assets/vo/raw/`.
- Files reused from another promotion (an end composition, a cut, a take) are copied in.
- No file of this skill is named `spec.md`, `review.md`, `storyboard.md` or `storylines.md`: HyperFrames' upper-case files share the folder, and a case-insensitive disk treats the two names as one file.

Templates: [`../assets/index.md`](../assets/index.md), [`../assets/product.md`](../assets/product.md), [`../assets/direction.md`](../assets/direction.md), [`../assets/promotion.md`](../assets/promotion.md), [`../assets/pitches.md`](../assets/pitches.md), [`../assets/artist-brief.md`](../assets/artist-brief.md) and [`../assets/board.html`](../assets/board.html).

### Products and promotions

| Unit | Is | Slug | New one when |
| --- | --- | --- | --- |
| Product | One product, studied with one framing: one per root | The product's name in kebab-case | A different product, in a new root |
| Round | One request's direction and the pitches made from it | `r<N>`: the highest round in `pitches.md` + 1 | A new request, more pitches, or "none of these" |
| Pitch | One artist's concept trailer: the whole film in miniature from its seed, with its treatment and its filled-in direction ([exploring-concepts.md](./exploring-concepts.md) → **2. The trailer**) | `p<NN>-slug`: `NN` = the highest pitch number in the root + 1; the slug names its idea (`p02-paper-to-arch`) | A new seed, a combine, or a new round |
| Version | One state of a pitch or a film: the user's note on it, made by its artist | `v<N>`: one pinned history entry labelled `v<N>: <the note>` and its render (**Versions**) | Every change the user asks of it |
| Promotion | One video grown from one pitch version or made on the storyboard route: one audience, one message, one idea | `NN-slug`: `NN` = highest in the root + 1; the slug names the idea (`01-logbook-to-payslip`) | A pitch version the user names for a film; a round whose direction sets story, look and motion; a different audience, message or idea |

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

### The study sheet

What the study must know before any promotion is made, whatever the product is: an app, a website, a drink, a service. Every product has the same needs; only their values differ.

| Need | Holds | Required | Kept in |
| --- | --- | --- | --- |
| Product | Its name; what it is; what it's for; what it does or offers | yes | **Study** |
| Seller and ask | Who sells it; what is promoted and how it's framed (Promote); what is sold and what is shown (**Sold vs shown**); the offer, in the words the promotion says; the CTA and where it lands | yes | **Brief** |
| Audience | Who exactly, and the cue that tells them it's for them; why they want it, in their own words, each with its source; what they use or do today instead | yes | **Study** |
| What to show | Each moment the product does its job, before → after, step by step, with the visual each step uses | yes | **Study**, `kit/show.md` |
| Visuals | The product's resources for every step, as hard copies (**Resources**) | yes | `kit/` |
| Look | Its palette and type, and the one thing only this product has | yes | **Study**, `kit/design.md` |
| Proof | Real proof (shipped work, consenting customers, measured results), and what is never claimed | no | **Brief**: Trust and proof |
| Breadth | Other parts, modules or variants the film may show, and the fact they land | no | **Brief** |
| Settings | Placement, Length, Voice, Film look, Markets, Language and address, Never say, Disclosure, Brand kit, Preferred lines | no | **Brief** |

Each need is in one of three states: **filled** (with where it came from, or "assumed" when the user said to assume it), **missing**, or **conflict**.

- The user or a wrapper skill may fill any need; the study fills the rest from what it was given.
- Every missing required need and every conflict is asked once, in one message, before anything is written. A missing optional need stays empty, and its slot stays open.
- In a conflict the user's words win, then what the product itself shows (the running product, its screens, its photos), then what's written about it (its code, docs, site copy). Two inputs of one rank that disagree are asked.

#### Resources

The study works only from the hard copies the user or a wrapper gives; it never fetches, generates or substitutes one.

| Product | Required for each step of **What to show** and each **Breadth** item |
| --- | --- |
| Software: an app, a web app, a website | Its UI as code (HTML and CSS, or source the study runs after the user's go) with its fonts and images; or a screenshot of each screen |
| A physical product | Photos or footage, and its packaging's font files when its type is shown |
| A service | Photos or footage of it being done |
| Every product | Its logo file, when it has one |

The readback names every missing resource, step by step, and stops; one still missing after it is a blocker.

#### Sold vs shown

| Sold | Shown | Sold line | CTA asks for |
| --- | --- | --- | --- |
| The product | The product | — | The product |
| A build (a studio) | A product like the one they'd get | "We'll build you one like this." | A build conversation |
| A template | The template with sample data | "Start from this; make it yours." | The template |
| A done-for-you service | What the service makes or runs | "We do <the task>; you get this." | Contact |

When sold ≠ shown, the seller is named once the product is on screen (the who line), never only at the end; any label or line the seller requires is the Brief's **Disclosure**. The shown product's own CTA (a store badge, a buy button) is never the film's.

### product.md

About 1,500 words at most: the given fields as given, the rest short facts and the audience's words, no narration. A re-study rewrites it; each promotion keeps the **Spec**, the direction and the brief it was made from.

| Section | Holds |
| --- | --- |
| Frontmatter | `inputs` (each thing the study was given: a path, the user's words), `studied` (date) |
| **Sheet** | Each need of **The study sheet**, its state, and where it came from |
| **Brief** | The fields the user or a wrapper skill gives: Seller and ask, Proof, Breadth, Settings |
| **Study** | What the study finds: the product, the audiences, what to show, the look |

### The product kit

The product's real visuals and look, gathered by the study ([studying-product.md](./studying-product.md) → **5. Build the kit**). Every recipe after the study reads the product here, never its inputs:

```text
kit/
  show.md                            # what to show: each step, the visual it uses, the detail or data it shows; then the breadth
  design.md                          # the product's look, DESIGN.md format, with its identity rows
  ui/<key>.html                      # a software screen as code: one self-contained page, its fonts and images in fonts/ and images/
  screens/<key>.png                  # each software screen's screenshot, given or rendered from its code: what ui/ is checked against
  images/                            # photos, footage, the logo, the images the product uses; CREDITS.md
  fonts/                             # the product's fonts, with their licences
  capture.json                       # the render plan, when the study rendered screens from code
```

- Every file comes from the resources (**Resources**).
- A software product is shown from `ui/`: its code copied with its fonts, images, styles and themes; or, from screenshots only, written to match them side by side, showing only what they show. A film of it renders at 4K of its ratio.
- Screenshots, photos and footage are never enlarged past their pixels.
- Build the kit again when the product changes.

### The direction

What the user decided, what's still open, and who fills each part: one file per round, per pitch and per film ([`../assets/direction.md`](../assets/direction.md)), written by [reading-request.md](./reading-request.md) and edited by every note after it. The user's words go in as written, never rewritten.

| Slot | The question it answers | Becomes, in HyperFrames |
| --- | --- | --- |
| Message | What must the viewer know at the end? | "The one thing" its story starts from |
| Story · shapes the film | What's the idea, and in what order does it unfold? | The storyline (device, form, beats), or the user's own script or storyboard |
| Words | What exactly is written or said? | Titles and lines, used word for word |
| Product | How is the product shown, and which of its visuals? | The real product, by HyperFrames' rules for it: software by its launch type, an object by its 3D type and media-use |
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
| `open` | Nothing said | Fills it from its seed, else from its own craft: HyperFrames as written |

Each slot also names its **owner**: `you`, `reference`, `brand`, `seed` or `artist`. When two sources fill one slot, the higher wins:

1. **You:** the user's request and every note after it.
2. **Your reference:** a video, a storyboard or an earlier film the user points to.
3. **The brand:** the Brief's wrapper-filled fields ([reading-request.md](./reading-request.md) → **The Brief's slots**).
4. **The seed:** open slots only ([exploring-concepts.md](./exploring-concepts.md) → **Seeds**), and never past HyperFrames' BANNED defaults (its `references/spec.md`) or product UI tilted in 3D (its `references/types/launch.md`).
5. **The artist:** its own craft, which is HyperFrames as written.

building-promotion has no defaults of its own: a slot nobody fills is HyperFrames'. The **Hard limits** sit outside the ladder: nobody overrides them, the user included.

### promotion.md

Its sections, written as facts; the film itself is told by its `direction.md`, `brief.md` and `making-of.md`:

| Section | Holds |
| --- | --- |
| **Spec** | Audience; the facts and the offer with its reason; the route (from a pitch version, or the storyboard route); the seed and the idea; length; ratios; voice mode |
| **Versions** | Each version: its render, its history entry, the user's words that made it and the slots they edited |
| **Music** | Title, uploader, page URL, labels, bank file |
| **Voice** | A voiced film: the voice, model and settings, and why, from the artist's card |
| **Paid calls** | The approved cost table; each call, its size, and when it ran |
| **Files** | The renders and each further ratio's root composition; the cover still; a voiced film's caption file |

### The cast

| Role | Who | Gets | Does | Never |
| --- | --- | --- | --- | --- |
| The user | The client | The direction readback, the board, the storyboard, the voice's lines and cost, each film with its artist's note | Gives any steer, from nothing to a full spec or a reference video; checks the direction; works the board; picks each film's track; approves the voice's cost; approves or notes each film | Needs to know a craft word |
| Director | The main agent | `product.md`, the source's files, the user's words, `pitches/pitches.md` | Reads the request into the direction, draws the seeds, prepares HyperFrames' inputs, writes the briefs, keeps the board and `pitches.md`, finds the track shortlist and its labels, relays the voice's cost, runs the hard-limit scan, turns every note into a direction edit | Builds a film, writes its lines, or changes a slot the user set |
| Artists | One subagent per pitch, run in parallel | One brief | Builds its trailer in HyperFrames; grows it into the film when the user picks it, sound included; writes and directs a voiced film's voice-over; makes each version | Sees the other pitches, talks to the user, opens this skill beyond what its brief names, makes a paid call outside the approved cost table, or changes a set slot |

- Spawn a round's artists in one message, so they run in parallel (Claude Code: `Agent`, effort `xhigh`). Each gets only: "You are a motion artist. Read `<brief path>` and do what it says." Continue an artist by messaging it (Claude Code: `SendMessage` to its id). Spawn a new one, with its brief, its folder, its card and the user's words, only when it's gone.
- A round has 3 pitches unless the user asks for another number. Tell the user the cost when they ask for more than 3: each artist runs to about half a million tokens.
- Subagents can't spawn subagents, so the director is the agent the user talks to.
- Without subagents, the main agent builds each pitch in turn from its brief alone, and tells the user the pitches weren't made apart.

### HyperFrames

The artist makes every film with the hyperframes skill, as written: its story, spec, motion, sound and review rules are the artist's craft. building-promotion uses it only through what it reads and writes, adds no rule of its own on how a film is made, and never edits its files.

**What goes in.** Every steer enters as something HyperFrames already gives way to:

| building-promotion gives | HyperFrames takes it as |
| --- | --- |
| `direction.md`, the user's words as written | The person's request: it follows their script, storyboard or reference, and uses their copy word for word |
| A `design.md` at the project's root, only when Look is set to one | The project's design spec: its colours and fonts are fixed |
| A reference video | "From a reference": its grammar, never its content |
| The product kit: its UI code, screenshots, photos and footage | The person's own material: the real product first |
| The user's track, the full download | The person's own track: it cuts and mixes it by its own sound rules |
| The voice-over's picked takes | The person's own recording: it transcribes and places them, and the voice is the clock |
| "No stops" | Its no-stops mode: it builds its own pick and names the other storylines |
| A seed | A limit on its storylines, in its own devices and forms |

**What comes back:** `STORYLINES.md` (the treatment on the board), `SPEC.md`, `STORYBOARD.md` and `boards/` (the storyboard route), `REVIEW.md` (HyperFrames' delivery note, which the user reads with each film version), the history (versions), and the renders.

#### Running the CLI

- `<hyperframes>` is the found hyperframes skill's folder (**Discover dependency skill**). `hf <command>` means `node "<hyperframes>/scripts/plugin-cli.mjs" --cli-version <release> <command>`, run in the project's folder; never `npx hyperframes` in a project, and never a project's own scripts or pins.
- `<release>`: once per run, before any artist starts, the director runs `node "<hyperframes>/scripts/plugin-cli.mjs" --cli-version latest --version` and uses the version it prints in every brief. The one call also fills npm's cache, so artists starting together don't race in it.
- A new project: `hf init <dir> --skip-skills --resolution <the master's>`, then the director writes `<dir>/.hyperframes/credit-limit.json` as `{"credits": 0}`, so HyperFrames refuses every paid call by itself.

#### The artist's run mode

- "The person" in HyperFrames is the director: the artist never asks the user anything.
- No stops: HyperFrames' own no-stops mode, except a film's plan, which waits for the voice's cost go, and the storyboard route's storyboard ([making-film.md](./making-film.md) → **6. The plan, the voice's cost and the storyboard**).
- Free tools only: media-use's local tools, asked for by name (`--local-only`); never HeyGen, its signed-in catalog and search included; no paid HyperFrames feature (cloud render, reverse, templates). Renders run locally. The one paid call is a voiced film's ElevenLabs takes, inside the cost table the user approved.
- Usage notes follow the root marker's `usage_notes`: `no` → never run `events` or `feedback`.

#### The director's part

- Relays a stale-skills notice or a `_meta.updateNotice` to the user once per conversation, with `npx hyperframes skills update` for them to run, and carries on with what's installed. It never installs or updates HyperFrames' skills itself.
- Starts the Studio preview (`hf preview --port <port>`) when the user should see one, and passes on HyperFrames' desktop-app and preview offers once, for the film the user picks.

### Frame sizes and safe zones

| Cut | Ratio and size |
| --- | --- |
| Master (the default) | 16:9, 1920×1080 |
| Master, Reels or TikTok | 9:16, 1080×1920 |
| Feed | 4:5 1080×1350, or 1:1 1080×1080 |
| Short cut | The master's, ≤ 15 s |

- The direction's Format (from the user's words or the Brief's **Placement**) picks the master: 16:9 unless it names Reels, TikTok or a feed. The skill never picks a platform itself.
- Words that must be read sit in HyperFrames' safe zones: its 80 % title-safe box, and at 9:16 the zone its `check` warns on (`--safe-zone reels`, `tiktok` or `shorts` for one platform). The zones bound the read words, never the picture.
- A further ratio is a crop when every read word and control sits inside the crop; otherwise it gets its own root composition.

### Reading standard

A video's words follow HyperFrames' own standard: text meant to be read is at least 2.6 % of the frame's short side (28 px at 1080), held 0.5 s + 0.3 s a word, the last line at least 2 s. A value on the product the film asks the viewer to read (on a screen, a label, a pack) counts as text. `check` warns on `line_unread` and `text_below_floor`, and the `snapshot --review` phone sheet shows whether each line reads at 360 px. A Pace or Words slot the user set may break it; the artist keeps the slot and names the break in `REVIEW.md` → **For the client**.

### Hard limits

Every render keeps them. The director scans each render, pitches included, before the user sees it; a break goes back to the artist with its time and is fixed over the same version. The brand's `set` slots (the Words slot's Never say, the disclosure, the end composition) are scanned with them, since only the user changes them.

| # | Limit | Holds when | The scan |
| --- | --- | --- | --- |
| 1 | Licences | Every track, effect, font, image, block and generated output is cleared for commercial use, with a row in its `CREDITS.md` | Every file under `assets/music/`, `assets/sfx/`, `assets/images/` and `assets/fonts/`, and every registry block, has its row |
| 2 | Paid calls | None runs without the user's approved cost table (**Media and paid calls**) | `promotion.md` → **Paid calls** matches the approved table; `.hyperframes/credit-limit.json` still reads `{"credits": 0}` |
| 3 | Flashes | ≤ 3 in any one second | `hf measure events <render>` lists no more than 3 in any one second |
| 4 | Truth | The **Honesty rules** hold; a **Disclosure** the Brief sets shows as it says | The card's **Words on screen** and the render's frames against the rules, the source and the Brief's Never say |
| 5 | Other people's property | No brand's logo, screens, packaging or sounds besides the product's and the seller's own (a chat or notification is a generic UI inside a drawn phone); no real person's face, voice or name without consent | The frames and the credits |
| 6 | Privacy | No real person's private data: anything typed or shown about a person is made up | The frames |
| 7 | No fake people | No AI voice, AI or stock person passes as a real customer or a real person, or uses or praises the product; a real member of the seller's team may speak to camera | The frames and the voice |

#### Honesty rules

HyperFrames' own rules hold: the real product (its `references/types/launch.md`: real UI, never a mockup passed off as it), and every claim and number traced to the source (its `references/story.md` §1). These add what a seller needs, for any product:

- The product shows only what it is and has. A state its own rules and values produce may show (a shortfall carried to the next bill); a feature, flavour, size or rule it lacks may not. A simplified view hides parts of the real one; it never writes new copy onto the product or recolours it.
- A slow or AI step shows its working state before its result, even when the film compresses time. An AI output on screen is the product's own sample output.
- A line on the product itself that promises an outcome ("No missed orders on rush days.") is blurred or left out unless **Proof** backs it; plain descriptions stay.
- Claims, numbers, customers and reviews come only from **Proof**. A testimonial is a consenting customer's quote, with any material connection disclosed and its result typical or stated as not typical.
- The voice may say seller and offer facts the picture can't show: who sells it, what's free, what happens next. It never says a product fact the picture doesn't show, a number shown on the product as a claim, or a speed, outcome or saving.
- Urgency and scarcity come only from a real date or limit. A named rival appears only with a reproducible comparison in **Proof**, its conditions shown, and the user's approval.

Every line, caption, label and card (back-translated literally when not in English) is scanned for:

| Risk | Watch for | Rule |
| --- | --- | --- |
| Speed | "instantly", "in seconds", "fast" | Only when the speed plays at real speed on screen, or is in **Proof**; never voiced |
| Absolute or guarantee | "never miss", "guaranteed", "no mistakes" | Only from **Proof** |
| Savings or outcome | "save", "earn more", "worth it" | Only from **Proof**; never voiced |
| Free and price-like numbers | "free", "$0", "0 fees" | Say in words what is free, never "forever"; a price only when the price is the offer |
| Ease | "just", "only one" | Only when the product shows it; ≤ 1 a film |
| Completion | "done", "already" | A state, never beside a time word ("done in seconds") |
| Scarcity and urgency | "limited slots", "today only" | Only a real date or limit |
| Reply speed or person | "we reply right away" | Only what the Brief says the seller does |

Then the Brief's **Never say**.

#### Disclosure

building-promotion adds no disclosure of its own. When the Brief's **Disclosure** sets one (a label on the product, a line, a word beside a result), it is a brand slot: every render shows it exactly where and how the Brief says, an artist never moves or drops it, and the scan checks it. Without one, none shows.

### Brand kit

The seller's constants, from the Brief's **Brand kit**, the same in every promotion. In a video they fill brand-owned slots ([reading-request.md](./reading-request.md) → **The Brief's slots**):

| Element | Use |
| --- | --- |
| Mark | On the end card, and wherever the promotion names the seller; never a logo card that blocks the opening |
| Colours | The seller's words and the end card; never on the product itself |
| Type | The seller's words: the sold line, the who line, the Brief's disclosure and the end card. Other words may take any face the film needs |
| Sonic cue | An in-house sound with the mark; never a stock track's ending, since the Pixabay licence bars trademark use |
| Voice | The seller's voice, when the Brief names one, in every voiced film |
| End composition | A wrapper's ready-made outro or end card: the film's last seconds, and the Ending slot, set by the brand. The artist changes only what the wrapper allows (such as its timing, size or position) and keeps the rest |

### Media and paid calls

| Ingredient | Source |
| --- | --- |
| The product | The product kit (**The product kit**): its UI code, photos and footage, used by HyperFrames' rules |
| Music | A Pixabay track the user picks and downloads while logged in, so the licence sits on their account; the agent never downloads it ([picking-track.md](./picking-track.md)). Or none |
| Voice | ElevenLabs through text-to-speech, directed by the film's artist ([directing-voice.md](./directing-voice.md)); paid |
| Sound effects, mixing | HyperFrames' own, through media-use's local tools: its bundled effects and Openverse (CC0, or CC BY with credit), its volume lanes, ducking and loudness |
| Images | Built in HTML, CSS or SVG; the user's or the seller's own files; fetched by the artist from a free source whose licence allows commercial use (Pexels, Unsplash, Pixabay, Openverse CC0 or CC BY with credit); or made on this machine by media-use's local FLUX, when installed. Each gets a row in `assets/images/CREDITS.md`: file, source, licence, URL. No person in one uses or praises the product |
| Fonts | Files in `assets/fonts/` with their licences (Google Fonts under the OFL, the product's, the seller's); never a system font |
| Registry blocks | hyperframes-registry; check each block's own licence |

- Never HeyGen (catalog music, voices, avatars, image search, generation): free-plan output is for personal, non-commercial use (https://www.heygen.com/terms), and its paid calls bill HyperFrames credits.
- Before any paid call, the user sees a cost table (what, model, text, size, credits: TTS about 1 a character; https://elevenlabs.io/pricing) and gives the go. Its approval covers every call it lists; a call outside it gets its own table. Never retry a paid call without asking.
- Set `model_id` on every ElevenLabs call; the endpoints default to older models.
- A 402 (`insufficient_credits`) → keep what arrived, stop, and report.

### Music bank

Every track the user downloads, kept for every repository on this machine and never committed:

```text
~/.awesome-skills/building-promotion/media/music/
  <uploader>_<title-slug>_<sha8>.<ext>, .json     # one full track; <sha8> = first 8 hex of its SHA-256
```

| Sidecar field | Holds |
| --- | --- |
| `title`, `uploader`, `page_url` | The track page |
| `labels` | As read on the track page: Content ID Registered, AI generated |
| `licence` | The download certificate's path |
| `bpm`, `energy` | `hf audio <file> --only bpm --json`; calm, mid or high, for the placeholders |

- **Intake:** each track goes in as it arrives, with its sidecar. Nothing in the bank is edited.
- **Into a promotion:** the full track is copied into the project's `assets/music/full/`; the artist cuts it into `assets/music/`, with a row in `assets/music/CREDITS.md`: file, source, licence, URL.

### Secrets

Secrets live in the main worktree's `.env`, so every worktree reads one file:

```bash
env="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/.env"
```

- Never open or print it, and never take a key pasted in chat.
- Load it (`set -a; . "$env"; set +a`) before following an ElevenLabs skill; never run their `onboard init`.

### Discover dependency skill

Locate `hyperframes`, `hyperframes-registry`, `media-use`, `text-to-speech` and `setup-api-key` (third-party; match by `name`):

1. Explicit pointers — `AGENTS.md`, the user request, `@`-mentioned skills.
2. Project roots — glob `<root>/<skill-name>/SKILL.md` (`.agents/skills/`, `.cursor/skills/`, `.claude/skills/`, `.codex/skills/`, `.github/skills/`, and the other agent skill directories).
3. User-level roots — same layout under `~/` (for example `~/.cursor/skills/`, `~/.agents/skills/`). Prefer a project copy over a user copy of the same `name`.
4. Custom roots named in `AGENTS.md` or by the user.
5. Read each candidate `SKILL.md` frontmatter; accept a unique `name`.

Found → open its `SKILL.md` and follow it by intent.
