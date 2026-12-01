# Creating Concept

## Overview

**Authoring mode.** Shapes or reshapes the root's product: what the right product for the audience's job is, and how it looks and moves. Input: an idea (a problem with its audience, a proposal with core features and a hero flow), a mapped system (its operating loop, modules, hand-offs, core record, wedge and hero-flow steps, with the audience's quotes), a brief, or an existing mockup or app to reshape. Writes `concept.md`, `design.md` and the tiles; the screens are left to a mockup or a build.

## Prerequisites

Per [concept-contract.md](./concept-contract.md): **Output layout**, **Forms**, **concept.md**, **design.md**, **Identity rules**, **Tiles**, **Premium bar**, **Generic defaults**.

## Guidelines

### 1. Resolve the product

Per [concept-contract.md](./concept-contract.md) → **Resolve concept root**. A reshape reads the existing concept, mockup or app first, keeps what passes **Premium bar**, and runs the steps its change reaches (a new core view → 4–9; a new look → 7–9; a new flow → 6, 9). The input lacks the audience or the job → ask for both in one message.

### 2. Know the job

Fill **Job** from the input. A mapped system's job, roles and quotes stand as given; else search where the input is thin (how the trade runs the job today, its paper and tools, what goes wrong, in its own words). End on the job's main question.

### 3. Benchmark

Find 3–5 of the best products for this job (category leaders, and one from the audience's market when it has one). From each one's site, demos and screenshots: its core view, and what it does that a list can't. Write **Benchmark** and the bar this product sets for itself.

### 4. Find the core view

1. Name the core object: what the job's main question is about.
2. Take its form from the trade's own artefact (the paper tooth chart, the bake day, the site plan, the route).
3. Draw it as a view that answers the main question in one look: each part shows its state, a selected part shows its detail, and the states the flow changes are visible.
4. Check it against **Premium bar** → Core view and Benchmark. Write **Core view**.

### 5. Map the system

A mapped system: keep its modules, hand-offs and core record; add each module's roles and its rules, named as what they are; add a module only when the benchmark shows the loop needs one, and say so in the reply. Else: 5–9 modules, each with what it holds, does and hands on; the roles that use them; the rules the system runs, named as what they are. Mark the modules the hero flow shows. Write **System map**.

### 6. Pick the hero flow

3–6 screens in the form ([concept-contract.md](./concept-contract.md) → **Forms**), from entry to the business win, passing through the core view at least twice with its state changed. The input names a flow or a mapped system's hero-flow steps → keep its steps and fit each to a screen through the core view. The request asks for glimpses → up to 3 modules the hero flow doesn't pass through, the system's next problems first, each one screen that draws its module's own object (a claims board, a recall calendar), never a bare list, on the same sample world. Write **Hero flow**, **Glimpses** and **Sample world**: local names, places, money and dates, the edge cases included.

### 7. Set the identity

1. **Inventory:** 6–10 real things of the trade's daily work (documents, containers, tools and marks, surfaces, sounds); mark the ones the hero flow touches.
2. **Persona:** 3–5 traits as "X but not Y", fitted to the audience (a clinic calm and trustworthy, a salon warm and stylish, a shop quick and dense); two sliders pinned to an end (classic ↔ modern, playful ↔ serious, calm ↔ loud, homemade ↔ polished); the tone per kind of line for **Voice**.
3. **Signature component:** the core view's component, per [concept-contract.md](./concept-contract.md) → **Identity rules**; 1–2 supports from the inventory.
4. **Supports:**

   | Lever | Choose |
   | --- | --- |
   | Colour | 2–3 colours with roles, set apart from the trade's usual look and from the repository's other products; which may fill a whole frame |
   | Type | A display face with the persona's character; at most one more face, only inside the signature component; free-licence files |
   | Imagery | One kind: credited free-licence photos (one angle, one light, one CSS grade over all; a website leads with the trade's own photos) or drawn SVG objects (one recipe: canvas, stroke, 2–3 inks, ≤ 8 primitives, one perspective); at most one image per screen outside the signature component; one icon family at one stroke |
   | Material | One surface from the inventory (paper, box board, frosting) as a faint, coarse texture baked into a PNG tile, on surfaces only, never under text; or flat |
   | Motion | Standard (a duration and an ease-out, no overshoot) for every change; expressive (a duration and an overshoot curve or a spring's bounce) for the signature moment only, on scale and position, never on colour or opacity |
   | Sound | 2–4 UI sounds from the inventory's sounds, and the music's feel in 3 words |

### 8. Show three directions

1. Write `identity-a.html`, `identity-b.html` and `identity-c.html` per [concept-contract.md](./concept-contract.md) → **Tiles**, with their fonts and images; screenshot each at 1440×900 and look at each image.
2. Fix any **Premium bar** or **Generic defaults** miss, and overflow or unreadable text.
3. Show the tiles with the concept in a few lines: the job's main question, the core view, the system map's modules, the hero flow one line a step. The user picks a tile, mixes, or steers ("warmer", "less paper", "the other chart") by looking; a steer redoes the steps it reaches.

### 9. Record

1. The picked tile becomes `identity.html`; delete the others, and the fonts and images only they used.
2. Write `design.md` per [concept-contract.md](./concept-contract.md) → **design.md** from the picked tile, and finish `concept.md`. Its **Identity** rows for the persona, the signature component and moment, motion, sound (with the music in 3 words) and the poster frame are what a promotion builds its world, tone and music from: fill each one.
3. Update `index.md`: `product`, `intention`, `form`, `direction`.

### 10. Confirm to the user

Reply with:

- The root path and the picked direction in one line
- The core view, the modules, and the hero flow one line a step
- What was assumed and what the user should check (benchmark gaps, local fit)
- Next: a mockup or a build follows `concept.md` → **Hero flow** and `design.md`, with the root's `fonts/` and `images/`
