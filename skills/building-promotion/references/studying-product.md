# Studying Product

## Overview

**Authoring mode.** Studies any product (an app, a website, a physical product, a service) into `product.md` and the product kit, from the hard copies the user gives: its code, screenshots, a recording, photos, documents, their own words. It fills **The study sheet**, asks once for what's missing or in conflict, and copies the product's resources into the kit. A re-study starts from the sheet in `product.md`.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md) → **Output layout**, **Products and promotions**, **Resolve promotions root**, **The study sheet**, **Resources**, **product.md**, **The product kit**, **HyperFrames** → **Running the CLI**, **Honesty rules**.

## Guidelines

### 1. Resolve the product

Per [promotion-contract.md](./promotion-contract.md) → **Resolve promotions root**. A new product in a root that already has one → ask for its own root (`SKILL.md` → **Setup**, Root path and intention), never inside this one. A new product: create its `product.md` from [`../assets/product.md`](../assets/product.md), and set the root's `intention` to the product.

### 2. Take in the inputs

List everything the user or a wrapper gave in frontmatter `inputs`, and read each for the needs it can fill:

| Input | Can fill |
| --- | --- |
| The user's words, a wrapper's brief | Any need |
| Code | Product, What to show, Look, Visuals (its UI copied; its screens rendered after the user's go), its sample data |
| Screenshots, a recording, photos, footage | Visuals, What to show, Look |
| Documents: a brief, a deck, a design doc, packaging or menu copy | Product, Seller and ask, What to show, Look |

A request's framing fills Seller and ask: "promote that we can build one like this for you" sells a build, with the product as what is shown.

### 3. Fill the sheet

Fill each need of **The study sheet** from the best input, by its conflict rule, and record its state and source in **Sheet**:

1. **Product:** its name, what it is, what it's for, what it does or offers.
2. **Seller and ask:** the seller; Promote; Sold vs shown ([promotion-contract.md](./promotion-contract.md) → **Sold vs shown**); the offer in the words the promotion says, its terms left to the conversation; the CTA and where it lands (a message, a site, a store, a shop).
3. **Audience,** 1–2 groups that each want the product for one reason:
   - who exactly, their own label, and the cue that tells them it's for them ("for clinic owners"), which matters when the product's own customers might read the film as being for them;
   - why they want it, in their own words: quotes written or spoken by the audience itself, from the inputs (an idea root's checked quotes, posts, reviews or interviews the user supplies), each with its source; none given → said so;
   - what they use or do today instead, and what it costs them.
4. **What to show:** each moment the product does its job, before → after, step by step, each step with the visual it needs. Only what the product really does or has.
5. **Proof, Breadth, Settings:** as given. Proof is real only, from the inputs. Settings, each empty when not given:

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

Once, before anything is written, in one message: each need with its state and where it came from, the resource for each step and how it goes into the kit (**5. Build the kit**), every missing resource ([promotion-contract.md](./promotion-contract.md) → **Resources**), missing required need and conflict as a question, and the go to run any code (its command, folder and URL). "Assume it" fills a need as assumed, except Visuals, which are never assumed or drawn. Stop until the user answers.

### 5. Build the kit

Into `kit/` ([promotion-contract.md](./promotion-contract.md) → **The product kit**), from the resources only:

| Given | Into |
| --- | --- |
| UI code that is static HTML and CSS | Copied as it is into `ui/`, with its fonts, images, styles and themes; its screenshots rendered with [`../scripts/capture-screens.mjs`](../scripts/capture-screens.mjs) (its plan in `kit/capture.json`, format at the script's head) |
| UI source that has to run | Run after the user's go, sample data only, each screen walked with the same script into `screens/` and copied into `ui/` from its `.html` |
| Screenshots only | Copied into `screens/`; each screen written into `ui/` to match its screenshot side by side: only what it shows, in the product's own fonts and images |
| Photos, a recording, footage | Copied into `images/`; a frame of each step pulled with ffmpeg into `screens/` |
| The logo, the fonts | The product's own files, into `images/` and `fonts/` |

Then:

1. Check each `ui/` page against its screenshot: same labels, values, colours, type and layout. Redo what differs, or what shows a spinner, an error, an empty state or the wrong data.
2. Write `kit/show.md`: each moment of **What to show**, its steps in order, each step's `ui/` page or visual and the detail or data it shows; then the breadth.
3. Write `kit/design.md` (DESIGN.md format: frontmatter colours and typography, then identity rows): the product's own design doc where it has one; else from its code's styles; else read from the visuals.
4. Record each file's source in `images/CREDITS.md`: the file, the resource it came from, and its licence, or "the user's own".

### 6. Read the look

For the artists' briefs ([making-film.md](./making-film.md) → **2. Read the request**), from `kit/design.md` and the visuals: its vibe in 3 words, palette, type, and its signature element, the one thing only this product has. A design doc's **Identity** (persona, signature states and moment, material, motion, sound, poster frame, never list) is copied as written. A product whose look is only a colour and a font on a common layout is marked **generic**, and the user hears so before the pitches: a generic product makes a generic promotion.

### 7. Write and confirm

Write `product.md` (**Sheet**, **Brief**, **Study**) and the kit, set `studied` to today, and reply with:

- The `product.md` path, and the kit: what was gathered, how, and anything still missing
- Each audience in one line, with its top quote (or "no own-words quote found")
- The look in one line, or "generic"
- What was assumed, and what the user should check
- Next: "make a promotion video" reads the request into a direction, then brings 3 concept trailers to pick from, or a storyboard when the user set the story, look and motion
