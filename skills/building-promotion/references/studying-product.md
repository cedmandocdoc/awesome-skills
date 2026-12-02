# Studying Product

## Overview

**Authoring mode.** Studies an app from its source into `product.md`: the Brief (the inputs a wrapper skill or the user fills), the audiences in their own words, the features to show, the proof, the product's look, and a message per audience. A re-study rewrites the same sections.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md) → **Output layout**, **Products and promotions**, **Resolve promotions root**, **product.md**, **Honesty rules**.

## Guidelines

### 1. Resolve the product

Per [promotion-contract.md](./promotion-contract.md) → **Resolve promotions root**. A new app in a root that already has a product → ask for its own root (`SKILL.md` → **Setup**, Root path and intention), never inside this one. A new product: create its `product.md` from [`../assets/product.md`](../assets/product.md), and set the root's `intention` to the app.

### 2. Read the source

| Source | Read |
| --- | --- |
| Mockup folder | Its flow doc (`flow.md`), its design doc, and every screen: the job each flow does and its sample data |
| Codebase | README, routes, landing and onboarding copy, pricing (for the conversation only when the Brief's **Never say** bans a price), the main flows' screens and their fixtures |

The skill never runs the app. A URL, store listing, description, recording or footage is not a source: ask for the mockup folder or codebase. Record the path in frontmatter `source`.

### 3. Write the Brief

Fill each field from the request's framing ("promote that we can build an app like this for you" sells a build, with the app as the sample) or from the wrapper skill that steers this one. Ask once, in one message, for every field still empty.

| Field | Holds |
| --- | --- |
| Promote | What is promoted and how it's framed |
| Sold vs shown | What is sold / what is shown, per [writing-message.md](./writing-message.md) → **Sold vs shown** |
| Offer | The words the promotion says, ≤ 6 words; terms and conditions go to the conversation |
| CTA and destination | The action and where it lands: a message, a site, a store, a sign-up |
| Objective | Awareness, consideration or action; empty → inferred from the CTA |
| Placement | Where it plays, only as the user or a wrapper steers it; the skill never picks a platform. For a video: the master and where it's watched (empty → a 16:9 master watched on a phone), sound-on or muted-first, organic or paid. For a still: its ratios, the master first ([promotion-contract.md](./promotion-contract.md) → **Frame sizes and safe zones**) |
| Length | A video's: hard (a guard the runtime meets) or suggested, in seconds; empty → 45–60 s |
| Breadth | A video's other modules: up to 3 screens of the source, as material the artist may show, and the fact they land ("it runs the whole clinic"); empty → none |
| Voice | A video's default voice: none, key lines or narrated ([directing-voice.md](./directing-voice.md) → **Coverage**); the user is asked for each film at the track gate; empty → none, with every word on screen. Also the seller voice's character, when the seller names one ("premium, engaging English"), which every casting line follows |
| Film look | A video's: a `design.md` (DESIGN.md format, frontmatter colours and typography) that sets every film's Look slot, copied to each film's project root, where HyperFrames keeps its colours and fonts; empty → the Look slot stays open, and the screens keep the product's own look |
| Who it's for | The cue that selects the right viewer ("for the owner of a …"), needed when the trade's own customers might read the film as being for them |
| Markets | Where it runs |
| Language and address | The language of the words on screen and any voice, the UI language, the form of address, who checks the words natively |
| Trust and proof | Real proof (shipped work, named), and what is never claimed |
| Never say | Words, offers and topics kept out of every line, caption and card |
| Disclosure wording | The sample line and the end card's disclosure, per [promotion-contract.md](./promotion-contract.md) → **Disclosure** |
| Brand kit | The seller's mark, colours, type, end-card layout, end composition and sonic cue, per [promotion-contract.md](./promotion-contract.md) → **Brand kit** |
| Preferred lines | A wrapper's or the seller's preferred wording for the sold line, who line, offer, close, and how the brand is said: forms an artist may use or rewrite; empty → none |

### 4. Study the audience

1–2 audiences, each one group that shares one problem:

- **Who exactly:** role, business type, size, location, and their own label for themselves.
- **Pain in their own words.** When the source came from an idea root with checked quotes, copy its best quotes with their sources, and search no further. Otherwise use quotes written or spoken by the audience itself (their posts, comments, reviews, forum threads, or interviews the user supplies), each with its source URL. A figure seen only in a search snippet is marked so. None found → say so; the hooks are then the skill's wording, and the user is told.
- **The old way and its artifact:** the notebook, chat, spreadsheet or paper that becomes the film's problem world.
- **Awareness and reach:** unaware, problem-aware or solution-aware; digital literacy; age band; the language they read; risk class (money, health, legal, records, or none).
- **Objections:** what would stop them acting; the film answers them with its trust beat, never with terms.
- **Who sees vs who decides:** whether the viewer is the buyer, or forwards it to one.

### 5. Features, proof and look

1. **Features to show:** each as one task, input → result, with the screens it uses, the datum carried through, and the pain it answers. Only features the source shows. The source's other modules (a mockup's glimpses) are listed as the glimpses.
2. **Proof:** real proof from the user and the sources only. A mockup has none of its own; its proof comes from the Brief.
3. **Product look,** for the artists' briefs ([making-film.md](./making-film.md) → **2. Read the request**). Read from the design doc (or the codebase's tokens and main screens):
   - its vibe in 3 words, palette (ground, action, accents), type, density and pace, shape, imagery;
   - its signature element: the one thing only this product's screens have.

   A design doc with an **Identity** section also gives the persona, the signature component's states and moment, the material, the motion, the sound and music words, the poster frame and the never list. Copy them as written: they keep the screens faithful, and feed the music search. A product whose look is only a colour and a font on a common layout is marked **generic**, and the user hears so before the pitches: a generic product makes a generic promotion.

### 6. Write the Message

For stills; a video's artists write their own words from the facts. Per audience, per [writing-message.md](./writing-message.md) → **Core line, anchor phrase, value frame** and **Hook lines**:

- the core line, in their words;
- its anchor phrase;
- 3 hooks of different kinds.

### 7. Confirm to the user

Set `studied` to today. Reply with:

- The `product.md` path
- Each audience in one line, its top pain quote (or "no own-words quote found"), and its best hook
- The product look in one line, or "generic"
- What was assumed and what the user should check
- Next: "make a promotion video" reads the request into a direction, then brings 3 concept trailers to pick from, or a storyboard when the user set the story, look and motion; "make a carousel" (or a single image) proposes still concepts
