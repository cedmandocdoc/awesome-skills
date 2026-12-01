# Creating Mockup

## Overview

**Authoring mode.** Writes or amends the root's one mockup, of an app or a website in the root's form: `design.md`, `flow.md`, and the hero flow's screens. Input: any app or website description, such as a proposal with its core features and hero flow.

## Prerequisites

Per [mockup-contract.md](./mockup-contract.md) → **Forms**, **Resolve mockup root**, **Output layout**, **Screen rules**, **flow.md**, **design.md**.

## Guidelines

### 1. Resolve the app

Per [mockup-contract.md](./mockup-contract.md) → **Resolve mockup root**; its form is the root's `form`. A new app or website in a root that already holds one → ask for its own root (`SKILL.md` → **Setup**, Root path and intention), never inside this one. Another form of the same product is another root. An amend runs only the steps it touches (a new look → 3, 6; a new step → 4, 6; a busier screen → 6), then 7–8; ids that `flow.md` names stay unchanged.

### 2. Pick the hero flow

From the input, the one flow that does the main job for its audience, from entry to the done state, in the form's steps ([mockup-contract.md](./mockup-contract.md) → **Forms**):

| Form | Flow |
| --- | --- |
| `phone`, `desktop` | The app's main job in 3–6 screens (calendar → form → booked) |
| `website` | The visitor's path to the site's one job: the home page, then the job's pages (home → booking form → booked) |

The input names a flow → use it; glimpses it names (an app or web app only) become screens too. Otherwise propose the flow in one line per step, and for a website the home page's sections in one line each, and wait for the user's confirmation.

### 3. Set the visual language

| Found | Do |
| --- | --- |
| A `design.md` in the root, or one the user points to (a shaped product's, with its **Identity**) | Follow it; copy one from elsewhere into the root, with the fonts and images it names |
| None | Propose in one message: brand color, type pairing, density, voice (formal or warm, the audience's language); the user confirms or changes; write `design.md` from [`../assets/design.md`](../assets/design.md) without **Identity** |

Fit the audience: a clinic reads calm and trustworthy, a salon warm and stylish, a shop quick and dense; a website leads with the trade's own photos and a display headline.

### 4. Write flow.md

From [`../assets/flow.md`](../assets/flow.md), one row per step, and one **Glimpses** row per glimpse, per [mockup-contract.md](./mockup-contract.md) → **flow.md**.

### 5. Design for the screenshot

Each screen, and each viewport-sized view of a website page, reads in under 2 seconds in a promo video:

- One primary action per screen in the brand color, a large target.
- A clear hierarchy: one heading, the content, the action.
- The done state is the hero moment: a check, the booked slot, a total, in the largest type on screen.
- Real-looking density: a calendar with booked and free slots, a list with 4–6 entries, not one lonely item; on desktop, a table with 8–12 rows beside its navigation.
- Every value the flow changes (a balance, an amount due, a status, a date) shows its before and after on some screen, including what it becomes in the next module (the next visit's amount due), so a promotion never has to invent a state.

A website's home page answers the questions a visitor asks before acting, one section each, in the order they ask:

| Section | Answers |
| --- | --- |
| Hero | What this is, for whom, and the job's action, over the trade's best photo |
| Offer | What it costs: packages or services with their prices |
| Proof | Does it work: a gallery or before-and-after, and reviews from sample customers |
| How it works | What happens after the action, in 3–4 steps |
| Visit | Where and when: hours, area, a static map, how to reach them |
| Action | The job's action again, with what the visitor needs ready |

Drop a section the trade's buyers don't ask about, and add one they do (a FAQ, the team). Each section reads alone as a 1440×900 or 390×844 view: a heading that names it, then its content.

### 6. Write the screens

Copy the `design.md` font files with their licence files into `fonts/`, and the photos and logos into `images/`, with a `credits.md` row for each photo not made in the root. Then, from the form's template ([mockup-contract.md](./mockup-contract.md) → **Forms**), write one file per step per [mockup-contract.md](./mockup-contract.md) → **Screen rules**.

### 7. Check

With Playwright, screenshot each screen and look at each image:

| Form | Command per screen |
| --- | --- |
| `phone` | `npx -y playwright screenshot --viewport-size=390,844 <screen> <tmp>/<NN>.png` |
| `desktop` | `npx -y playwright screenshot --viewport-size=1440,900 <screen> <tmp>/<NN>.png` |
| `website` | `npx -y playwright screenshot --full-page --viewport-size=1440,900 <screen> <tmp>/<NN>-desktop.png`, and again with `--viewport-size=390,844` to `<tmp>/<NN>-phone.png` |

Without Playwright, ask the user to open each screen at the form's sizes. Fix overflow, a horizontal scroll at 390, unreadable text, a missing badge, and every `flow.md` target id missing from its screen.

Then check the licences: a `credits.md` row per photo with the date its licence was read; each font's licence file, with no Reserved Font Name on a subset file; an icon family's licence file in `images/`. With an **Identity** in `design.md`, also check on the screenshots:

| Check | How | Passes when |
| --- | --- | --- |
| Header cover | Mask each screen's header | Each still reads as this product, not "any <trade> app" |
| Fragments | Crop 6 random patches, a quarter of a screen each | Most show the signature component, the material or the type |
| Sibling swap | Only when 2 other mockup roots exist: a fresh subagent, given only the apps' names, matches 8 shuffled crops (4 of this root, 2 each from 2 other roots) to their apps | ≥ 7 of 8 matched |
| Signature | It sits on the screens and in the states **Identity** names, shows real data, and no text sits on texture | All hold |
| Video scale | A screen scaled the way a film shows it (a desktop screen to 1080 px tall in a 1920×1080 frame; a phone screen to 1080 px wide in a 1080×1920 frame), encoded with `ffmpeg -crf 28` | The texture and lines survive; nothing that matters is under 2 px |

A failed check goes back to the screens, or to the design's owner when the design itself fails.

### 8. Confirm to the user

Update `index.md`'s `app`, `form`, `intention` and `screens`. Reply with:

- The root path, its form, and the `flow.md` steps in one line each
- The visual language in one line (color, type, density, voice), or the identity's signature component and its states; and what the checks found
- What was assumed and what the user should check
