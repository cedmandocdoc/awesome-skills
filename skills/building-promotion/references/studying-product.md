# Studying Product

## Overview

**Authoring mode.** Studies any product (an app, a website, a physical product, a service) into `product.md` and the product kit, from whatever the user gives: its code, a URL, its name, screenshots, a recording, photos, documents, their own words. It fills **The study sheet**, asks once for what's missing or in conflict, and gathers the product's real visuals with HyperFrames' own capture, or by walking the product when HyperFrames' capture can't reach it. A re-study starts from the sheet in `product.md`.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md) → **Output layout**, **Products and promotions**, **Resolve promotions root**, **The study sheet**, **product.md**, **The product kit**, **HyperFrames** → **Running the CLI**, **Honesty rules**.

## Guidelines

### 1. Resolve the product

Per [promotion-contract.md](./promotion-contract.md) → **Resolve promotions root**. A new product in a root that already has one → ask for its own root (`SKILL.md` → **Setup**, Root path and intention), never inside this one. A new product: create its `product.md` from [`../assets/product.md`](../assets/product.md), and set the root's `intention` to the product.

### 2. Take in the inputs

List everything the user or a wrapper gave in frontmatter `inputs`, and read each for the needs it can fill:

| Input | Can fill |
| --- | --- |
| The user's words, a wrapper's brief | Any need |
| Code | Product, What to show, Look, Visuals (when it runs), its sample data |
| A URL | Product, Visuals, Look, and its own published facts for Proof |
| A product's name alone | Its official site, found by web search, then read as a URL |
| Screenshots, a recording, photos, footage | Visuals, What to show, Look |
| Documents: a brief, a deck, a design doc, packaging or menu copy | Product, Seller and ask, What to show, Look |

A request's framing fills Seller and ask: "promote that we can build one like this for you" sells a build, with the product as what is shown.

### 3. Fill the sheet

Fill each need of **The study sheet** from the best input, by its conflict rule, and record its state and source in **Sheet**:

1. **Product:** its name, what it is, what it's for, what it does or offers.
2. **Seller and ask:** the seller; Promote; Sold vs shown ([promotion-contract.md](./promotion-contract.md) → **Sold vs shown**); the offer in the words the promotion says, its terms left to the conversation; the CTA and where it lands (a message, a site, a store, a shop).
3. **Audience,** 1–2 groups that each want the product for one reason:
   - who exactly, their own label, and the cue that tells them it's for them ("for clinic owners"), which matters when the product's own customers might read the film as being for them;
   - why they want it, in their own words: quotes written or spoken by the audience itself (posts, comments, reviews, forums, interviews the user supplies), each with its source URL; an idea root's checked quotes are copied, with no further search; a figure seen only in a search snippet is marked so; none found → said so;
   - what they use or do today instead, and what it costs them.
4. **What to show:** each moment the product does its job, before → after, step by step, each step with the visual it needs. Only what the product really does or has.
5. **Proof, Breadth, Settings:** as given. Proof is real only and never searched for beyond the product's own published facts. Settings, each empty when not given:

   | Setting | Holds |
   | --- | --- |
   | Placement | The master and where it's watched, sound-on or muted-first, organic or paid; only as the user or a wrapper says it, since the skill never picks a platform |
   | Length | Hard (a guard the runtime meets) or suggested, in seconds |
   | Voice | None, key lines or narrated ([directing-voice.md](./directing-voice.md) → **Coverage**), and the seller's voice when it names one, which every casting line follows |
   | Film look | A `design.md` (DESIGN.md format) that sets every film's Look slot |
   | Markets | Where it runs |
   | Language and address | The language of the words and any voice, the product's own language, the form of address, who checks the words natively |
   | Never say | Words, offers and topics kept out of every line, caption and card |
   | Disclosure | A disclosure the seller requires: its words, and where and how it shows ([promotion-contract.md](./promotion-contract.md) → **Disclosure**) |
   | Brand kit | The seller's mark, colours, type, end card, end composition and sonic cue ([promotion-contract.md](./promotion-contract.md) → **Brand kit**) |
   | Preferred lines | The seller's preferred wording for the sold line, who line, offer and close, and how its name is said: forms an artist may use or rewrite |

### 4. Read back the sheet

Once, before anything is written, in one message: each need with its state and where it came from, the visual planned for each step and where it will come from (**5. Gather the visuals**), every missing required need and every conflict as a question, and the go to run any code (its command, folder and URL). "Assume it" fills a need as assumed, except Visuals, which are never assumed or drawn. Stop until the user answers.

### 5. Gather the visuals

One visual for each step of **What to show** and each **Breadth** item, the product's own, into `kit/` ([promotion-contract.md](./promotion-contract.md) → **The product kit**):

| Given | How | Into |
| --- | --- | --- |
| A public page | `hf capture <url> -o kit/captures/<name> --json --skip-vision`, run in the root, per HyperFrames (its hyperframes-cli `references/init-and-scaffold.md` → **capture**, and hyperframes' `references/film.md` → **From a website**). A non-zero exit, `ok: false` or a `BLOCKED.md` is a hard stop: take nothing from it, retry once into a new folder, then ask for screenshots | `captures/` |
| A state behind clicks, a size other than 1920 wide, code that runs, or a local address, which HyperFrames' capture can't open | Walk it with [`../scripts/capture-screens.mjs`](../scripts/capture-screens.mjs) (its plan in `kit/capture.json`, format at the script's head): code runs only after the user's go on the command, which a static folder doesn't need; sample data only, never a real account or customer data; a page behind a sign-in only with an account the user gives | `screens/` |
| Screenshots, photos | Copied as given | `screens/`, `images/` |
| A recording, footage | Copied; a frame of each step pulled with ffmpeg | `images/`, `screens/` |
| The logo | The maker's own file, from the inputs or its site, else media-use's logo resolve; never redrawn | `images/` |
| The fonts | The product's own files (a capture keeps its `@font-face` rules in `extracted/page.html`), else the nearest free match, marked assumed | `fonts/` |

Then:

1. Look at every visual. Redo what shows a spinner, an error, an empty state, a cookie banner or the wrong data; a step no visual can show is asked for, as in the readback.
2. Write `kit/show.md`: each moment of **What to show**, its steps in order, each step's visual and the detail or data it shows; then the breadth.
3. Write `kit/design.md` (DESIGN.md format: frontmatter colours and typography, then identity rows): the product's own design doc where it has one; else from a capture's `extracted/design-styles.json` and tokens, by HyperFrames' brand-token rules (its `references/film.md` → **From a website**); else read from the visuals.
4. Record each visual's source in `images/CREDITS.md`: the file, where it came from, and its licence, or "the user's own".

### 6. Read the look

For the artists' briefs ([making-film.md](./making-film.md) → **2. Read the request**), from `kit/design.md` and the visuals: its vibe in 3 words, palette, type, and its signature element, the one thing only this product has. A design doc's **Identity** (persona, signature states and moment, material, motion, sound, poster frame, never list) is copied as written. A product whose look is only a colour and a font on a common layout is marked **generic**, and the user hears so before the pitches: a generic product makes a generic promotion.

### 7. Write and confirm

Write `product.md` (**Sheet**, **Brief**, **Study**) and the kit, set `studied` to today, and reply with:

- The `product.md` path, and the kit: what was gathered, how, and anything still missing
- Each audience in one line, with its top quote (or "no own-words quote found")
- The look in one line, or "generic"
- What was assumed, and what the user should check
- Next: "make a promotion video" reads the request into a direction, then brings 3 concept trailers to pick from, or a storyboard when the user set the story, look and motion
