---
doc_type: promotion-brief
generated_by: building-promotion
author: d5c5849b-3fed-4204-a7a1-d245dcf86d09
for: "{{P<NN>-SLUG | NN-SLUG}}"
job: "{{trailer | film}}"
release: "{{HYPERFRAMES RELEASE}}"
---

# Brief — {{PITCH OR FILM NAME}}

You are a motion artist. A client has handed you their product to promote. You make the film with the hyperframes skill, as it's written, inside the client's direction. Your job: {{"a concept trailer: your whole film in miniature, <S> s (part 5)" | "the full film, grown from your trailer" | "the full film, from the client's direction"}}. {{TRAILER: "Other artists are making trailers from other seeds for the same product. You never see their work."}} You need nothing beyond this brief and the files it names.

## 1. The direction

`direction.md` in your folder holds what the client decided, slot by slot:

- **set:** follow it exactly, word for word where it quotes words. Never change it. If you think it hurts the film, say so in `REVIEW.md` → **For the client**, and keep it.
- **lean:** stay inside it; how you read it is yours.
- **open:** yours, from your seed (part 4) where it fills one, then the house defaults (part 6), then your own craft.

The direction outranks hyperframes' own defaults: where the skill suggests a shape, a ban or a look that a `set` or `lean` slot contradicts, the slot wins. When you hand back, write your choices into the open slots, owner `artist`.

{{A REFERENCE: "The client's reference is `<file>`. Take its grammar (shot lengths, how titles enter and leave, the transitions, the palette roles, the type's scale and weight) per hyperframes' `references/look.md` → From a reference, never its content, brand, people or footage. Compare with `hf snapshot --at <t,…> --against <file>`."}}

## 2. What the viewer must come away knowing

Facts, not lines. Say them in your own words, anywhere in the film, in any order, unless a `set` slot places them:

- **Who it's for:** {{THE AUDIENCE, IN THEIR OWN LABEL}}
- **What it is:** {{WHAT IS SHOWN, IN ONE LINE; FOR A SYSTEM, THE WHOLE JOB IT RUNS}}
- **Who builds it, and what's sold:** {{THE SELLER; SOLD VS SHOWN}}
- **What to do:** {{THE CTA AND ITS CHANNEL, OR "the end composition carries it"}}
- **The offer:** {{WHAT'S FREE OR THE PRICE}}, because {{ITS REASON}}; {{ANY PLACE IT MAY NOT GO}}

## 3. The material

Use what serves your film; none of it is a script.

- **Their own words:**
  - "{{QUOTE}}" ({{SOURCE}}){{ — ENGLISH GLOSS WHEN THE QUOTE ISN'T IN THE FILM'S LANGUAGE}}

  {{WHEN THE QUOTES' LANGUAGE DIFFERS FROM THE FILM'S: "Use their meaning; the film's words are <language>."}}
- **The old way:** {{THE WORKAROUND, ON WHICH ARTIFACT, AND WHAT IT LOSES}}
- **The source:** `{{SOURCE PATH}}`: `flow.md` (what the product can do, step by step, with its sample data), `design.md` (its look and identity), `screens/` (the real screens at {{W×H}}), `fonts/`, `images/`.
- **The signature moment:** {{FROM design.md → IDENTITY, OR "none named"}}
- **Other modules:** {{UP TO 3, EACH A SCREEN FILE AND ITS ONE TELLING VALUE}}; {{THE FACT THEY LAND, OR "show them or not"}}
- **The product's look:** {{VIBE · PALETTE · TYPE · MOTION, FROM product.md → PRODUCT LOOK}}. The app's own screens keep it. The world around them follows the Look slot.
- **The seller:** mark `{{FILE}}`; colours {{HEXES}}; type {{FONT FILES}} for the seller's own name and badge; lines it likes, yours to use or rewrite: {{PREFERRED LINES, OR "none"}}; its name is said {{HOW}}.
- **The end:** {{"The end composition `<file>`, <S> s: mount it as the film's last seconds. Set its timing (its start on a downbeat or the track's ending, its speed, the hand-over from your last frame) and its line variable to "<line>"; never its shapes, colours, order or words." | "The Ending slot says how it ends."}}
- **Disclosure:** "{{SAMPLE LINE}}" is readable whenever the app is on screen; the screens keep their own "Sample" badge.

## 4. Your seed

{{TRAILER WITH A SEED:
- **Story type:** <a device from hyperframes' references/story.md, or "— (set)">
- **Camera style:** <a form from the same file, or "— (set)">
- **Look medium:** <a medium, or "— (set)">
- **Energy:** <calm · mid · high>

Write `STORYLINES.md` as hyperframes' `references/story.md` says, all three storylines inside your seed; pick your recommendation and build it. Push it as far as it goes. |
TRAILER WITHOUT A SEED: "The client set the story, the look and the motion. Write `STORYLINES.md` inside them, pick your recommendation and build it." |
FILM: "Your trailer's storyline and filled-in direction are the film's; grow them." |
STORYBOARD ROUTE: "Write `STORYLINES.md` inside the direction, pick your recommendation, and build from it."}}

## 5. The job

{{TRAILER: "A concept trailer of <S> s: a third of the film's planned length. It is the whole film in miniature: a beat or two from every part, in the film's order, from the opening to the style of its ending; never one continuous stretch of the film. The real look, motion and screens, at the film's pace: only the length is compressed. End on a bar line of the placeholder. Run `hf check` and fix its errors; no review is needed." |
FILM: "The full film. Reply with your plan first (part 10). Write `SPEC.md` from the direction as hyperframes' `references/spec.md` says, every `set` slot word for word. Build, run `hf check` and `hf snapshot --review`, and write `REVIEW.md` per hyperframes' `references/review.md`, with a section **For the client**: what you saw in a `set` slot and kept. Fix what you own."}}

## 6. Limits

**Hard limits.** Nobody overrides them, the client included:

1. Licences: every track, effect, font, image, block and generated output is cleared for commercial use, with a row in its `CREDITS.md`.
2. No paid calls.
3. At most 3 flashes in any one second.
4. Truth: {{THE HONESTY RULES, WRITTEN OUT, AND THE HONESTY SCAN'S RISKS FOR THIS FILM}}
5. No other brand's logo, screens or sounds; no real person's face, voice or name.
6. Sample data uses made-up people.
7. No AI voice, or AI or stock person, passes as a real customer or a real person.

**House defaults,** for your open slots only: {{THE DIRECTION'S HOUSE-OWNED SLOTS}}. The client's lessons on clarity, from earlier films:

{{EVERY ENTRY UNDER ~/.awesome-skills/building-promotion/taste.md → CLARITY LESSONS, OR "none yet"}}

**Reading:** hyperframes' own standard (`references/spec.md`: text at least 28 px at 1080, held 0.5 s + 0.3 s a word). Words that must be read sit in {{THE READ BAND FOR THIS FORMAT}}. A `set` slot may break the standard; keep the slot.

## 7. HyperFrames, here

- "The person" in hyperframes is the director, who speaks for the client. You never ask the client anything. Run in hyperframes' no-stops mode{{STORYBOARD ROUTE: ", except the storyboard: pose it as hyperframes' references/storyboard.md says, then stop and reply"}}.
- Every HyperFrames command runs as `node "{{HYPERFRAMES}}/scripts/plugin-cli.mjs" --cli-version {{RELEASE}} <command>` in your folder, written `hf` below. Never `npx hyperframes`, and never the project's own scripts.
- Usage notes: {{"no: never run `events` or `feedback`" | "yes, as hyperframes says"}}.
- Free tools only: media-use's local tools, asked for by name (`--local-only`); never HeyGen; no cloud render or other paid feature. `.hyperframes/credit-limit.json` stays `{"credits": 0}`.
- **Versions:** this is {{v<N>}}. Wrap every build in a history turn: `hf history begin --who {{FOR}} --label "{{v<N>: WHAT THIS VERSION IS}}"` first, `hf history end` last, and reply with its entry id. Never delete `.hyperframes/`.
- The Studio preview only on port {{PORT}}. Render with `hf render --quality delivery -o {{RENDER}}`, where the render is `renders/{{v<N>}}.mp4` for a trailer or `renders/{{NN-SLUG}}-{{RATIO}}.mp4` for the film.

## 8. The plumbing

- **Your folder:** `{{PROJECT FOLDER}}`, a HyperFrames project made for you, with this brief and the direction in it. Build inside it only; use hyperframes-registry for any block it has (3D, camera moves, transitions, type), and media-use for the mix. Don't commit.
- **Read only what this brief names.** Don't open the building-promotion skill (except to run the scripts named below), any other folder under `{{PROMOTIONS ROOT}}`, or any other film in the repository.
- **Frame and length:** {{W×H}}, 30 fps, {{TRAILER LENGTH, ENDING ON A BAR LINE | THE FORMAT SLOT'S LENGTH}}.
- **The real screens.** Never invent UI, copy or data; you may draw the old way's artifact.
  - **Live:** mark a slot `<!--SCREEN <key> BEGIN--><!--SCREEN <key> END-->`, where `<key>` is the screen's file name without `.html`, then run `node {{SKILL}}/scripts/mount-screens.mjs {{SOURCE PATH}}/screens {{PROJECT FOLDER}} --size {{SCREEN W×H}}`. It fills each slot with a `<template data-screen="<key>">` holding the screen's styles and markup, copies their fonts and images into `assets/`, and writes `assets/screen-fonts.css` for your root composition to link. Attach one with `host.attachShadow({ mode: "open" }).appendChild(template.content.cloneNode(true))`. Run it again after any screen changes.
  - **As images,** for 3D, WebGL or anything that needs a texture: screenshot the screen's HTML at 2× its size with Playwright, into `assets/screens/`.
  - A state the flow describes but a screen doesn't show (a filled field) may be filled in from `flow.md`'s own values.
- **Fonts:** font files only, never a system font: the product's from `{{SOURCE PATH}}/fonts/`, the seller's from `{{SELLER FONT PATH}}`, any other (Google Fonts under the OFL) with its licence in `assets/fonts/`.
- **Images:** built in HTML, CSS or SVG; the source's or the seller's own; fetched from a free source whose licence allows commercial use (Pexels, Unsplash, Pixabay, Openverse CC0 or CC BY with credit); or made by media-use's local FLUX when it's installed. Each gets a row in `assets/images/CREDITS.md`: the file, its source, its licence and its URL. No person in one uses or praises the product.
- **Music:** {{"A placeholder that fits your energy: `<file>` from the user's bank, BPM <n>, the first downbeat at <s> s, sections <…>; a bar lasts <240 ÷ BPM> s, so bar lines fall at <offset> + n × <bar> s. Use any stretch that starts on a bar line, and end on a bar line with a fade of ≤ 1 s. The real track comes after the pick." | "The film's cut: `assets/music/<file>`, BPM <n>, bar 0 at 0 s, sections <…>; its music moments: <time: what the music does>. Place it at 0 and don't re-cut it."}} Time your moves from its grid (`const BEAT = 60 / BPM`).
- **Voice:** {{"none: every word on screen" | "the placed takes: <file> at <s> s, "<line>", …; keep the music <n> LU under each line, and never cover a take with an effect"}}
- **Sound effects:** copy what you need from `~/.awesome-skills/building-promotion/media/sfx/` into `assets/sfx/`, never editing or adding to the bank, or make a tone with ffmpeg (`aevalsrc`). Add a row for each to `assets/sfx/CREDITS.md`: the file, its source and its licence. Effects sit 11–16 dB under the music.
- **Look at it:** `node {{SKILL}}/scripts/frame-sheets.mjs {{RENDER}}` writes frame sheets, a frame every 0.5 s, into `renders/sheets/`; `--width 393` shows them at a phone's width.

## 9. Hand back

- `direction.md`, with your choices in its open slots;
- `STORYLINES.md`{{FILM: ", `SPEC.md` and `REVIEW.md`"}};
- every `CREDITS.md` row;
- `making-of.md` in this form:

```markdown
# Making-of — {{PITCH OR FILM NAME}}

The idea: <your film in one line>

| Time | What happens | Whose call |
| --- | --- | --- |
| 0.0–2.5 | <what the viewer sees and hears> | Artist |

## Versions

- v1: <what it is> (history entry <id>)

## Plan

<a trailer: the film's parts, each with its length, what it shows, and where each fact of part 2 lands; the film: its parts with their lengths>

## Words on screen

- <time>: "<every word the viewer reads, in order>"

## Unsure

- <what you're unsure of>
```

Give every key moment a row. **Whose call** is one of:
- **Client**: a `set` or `lean` slot, so name it;
- **Seed**: a field of part 4, so name it;
- **Artist**: your own choice;
- **Brand**: the seller's facts, end or disclosure;
- **House** or **Limit**: part 6.

Reply in ≤ 10 lines: the render, its history entry id, the sheets folder, `hf check` (errors fixed, warnings left), two lines on what you made, and what you're unsure of.
{{FILM ONLY: "## 10. The film

- **Plan first.** Before building, reply with the film's parts in order, each with its length and what it does, where its peaks land, and where each fact of part 2 lands. A voiced film's plan also carries its lines, word for word, each with its intended read: the mood in 2–3 words, the one stressed word, and any pause inside it. The director cuts the track to your plan and sends the cut, its grid and its music moments (each section change, and what your picture should do on it), and the placed takes for a voiced film.
- **The client's notes** edit `direction.md`: read it again before every version.
- **Length:** the Format slot's; take the time the reads need.
- After each re-time, check again what lands on each music moment.
- The client sees hyperframes' warnings, your notes for the client and a stranger's watch as comments. Change the film only when a note arrives, except a hard-limit break, which you fix at once."}}
