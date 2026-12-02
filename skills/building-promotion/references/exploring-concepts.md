# Exploring Concepts

## Overview

**Execution mode.** The explore route: while the direction leaves story, look or motion `open` or `lean`, artist subagents each build a concept trailer from a different seed, and the user works them on the board until naming the pitches to grow into films. Trailers get no review and no comments; only the hard limits are checked. Read by [making-film.md](./making-film.md) → **3. Explore, or go straight to the film**.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md): **Output layout**, **Products and promotions**, **Versions**, **The direction**, **The cast**, **HyperFrames**, **Hard limits**, **Taste notes and the lane log**. The direction comes from [reading-request.md](./reading-request.md); the placeholders from [directing-sound.md](./directing-sound.md) → **Placeholders**; the scan from [reviewing-film.md](./reviewing-film.md) → **The hard-limit scan**.

## Guidelines

### Seeds

A seed fills only the round's open slots, one field per slot, so no two pitches open alike:

| Field | Fills | The pool |
| --- | --- | --- |
| Story type | Story | The devices in hyperframes' `references/story.md` ("a moment in someone's day", "the result first", "type carries the argument", "life before and after", …) |
| Camera style | Motion | The forms in the same file ("one continuous take", "match cuts", "cut on the beat", "an endless zoom", …) |
| Look medium | Look | A medium with its own rules, per hyperframes' `references/spec.md` → "A look built from a medium": paper collage, risograph, x-ray film on a light box, flat colour fields, hand-drawn ink, clay, a 3D studio, product UI on glass, … |
| Energy | Pace, and the placeholder | calm · mid · high |

- A `set` slot drops its field from every seed; a `lean` slot keeps its field inside the lean ("premium" → only premium mediums).
- The pool grows: a word the user gives ("claymation") or a reference becomes a new option, written into the lane log's **Pool additions**.
- With Story, Look and Motion all `set` and a count asked, the seeds are empty: the artists differ only by their own choices.

### 1. Pick the round's seeds

In order:

1. **The direction narrows the pool:** per **Seeds**, set slots out, lean slots narrowed.
2. **What the user turned down for this product is out,** from the lane log's rows for this product tagged as a seed value.
3. **Least-tried first.** Count each option's uses across the lane log, on every product, so the next product never gets the last one's three styles. Rows from before 9.0 count their medium as a look medium and their story shape as a story type.
4. **They differ** on every open field; with more than 3 pitches, every pair on 2 or more. None repeats a seed already in the log for this product. One of them is the bold one: the seed you wouldn't have picked first.
5. **The product carries it:** drop a seed its material can't carry; judgment only breaks ties. Write one line per seed on why, in `pitches/pitches.md` → the round.

An option another product's user turned down drops to the back of step 3 for other products; it's never banned.

### 2. The trailer

| The film's planned length (Format) | Trailer |
| --- | --- |
| 30 s | 10 s |
| 45 s | 15 s |
| 60 s | 20 s |
| 90 s and up | 30 s |

- A third of the planned length, at most 30 s and at least 10 s, ending on a bar line of its placeholder.
- The whole film in miniature: a beat or two from every part, in the film's order, from its opening to the style of its ending. Never one continuous stretch of the film.
- The real look, motion and screens, at the film's pace; only the length is compressed.
- With its treatment (its storyline from `STORYLINES.md`, the film's parts with their lengths, and where each fact lands) and its filled-in direction.
- No review, no stranger and no comments: the hard-limit scan only.

### 3. Brief the artists

Get the run's `<release>` first ([promotion-contract.md](./promotion-contract.md) → **Running the CLI**). For each seed:

1. `hf init <promotions-root>/pitches/p<NN>-<slug> --skip-skills --resolution <the master's>`, and write its `.hyperframes/credit-limit.json` as `{"credits": 0}`.
2. Copy the round's direction in as `direction.md`, with the seed's fields in their open slots (owner `seed`); the round's reference when there is one; and, when the Look slot is set to a `design.md`, that file at the project's root.
3. Copy [`../assets/artist-brief.md`](../assets/artist-brief.md) in as `brief.md` and fill it with the job `trailer`, its seed, its placeholder per [directing-sound.md](./directing-sound.md) → **Placeholders**, its preview port (3101 for the first, 3102 for the next, and so on) and its version (`v1`). Leave out the film's part.
4. Add the pitch to `pitches.md` as active, then spawn the round's artists per [promotion-contract.md](./promotion-contract.md) → **The cast**.

### 4. Hand-back

Each returns `renders/v1.mp4`, its history entry, `STORYLINES.md`, its filled-in `direction.md`, `making-of.md` and its `CREDITS.md` rows. Pin the entry and record `v1` ([promotion-contract.md](./promotion-contract.md) → **Versions**), then run the hard-limit scan. A break goes back to its artist, who fixes it over the same version.

### 5. The board (gate 1)

1. Write `pitches/board.html` from [`../assets/board.html`](../assets/board.html): the active pitches side by side, each with its trailer and a tab per version, its seed, its treatment, the slots its direction sets or leans, and its card; the set-aside pitches below, still playable; the films with their versions. Open it for the user (`open` on macOS), or publish it as a page where the harness can.
2. Ask in one message: notes on any pitch, with a time when you can; a combine by slot ("A's story with B's look"); drop, or ask for more; or name the pitches to grow into films, with each film's track and voice ([making-film.md](./making-film.md) → **6. The track and the voice (gate 2)**).

### 6. Act on the answer

Tag each reason per **Feedback tags**, find the part it lands on from the card's **Whose call** at that time, and act:

| The user says | Do |
| --- | --- |
| A change to one pitch ("pitch 1: change the sound", "the caption at 0:08") | The note edits its `direction.md` ([reading-request.md](./reading-request.md) → **6. Notes edit the direction**); its artist makes the next version; the hard-limit scan |
| A change from an older version ("go back to v1 of pitch 2, but…") | Its artist restores that version, then makes the next one |
| A combine ("A's story with B's look", "pitch 3 with pitch 4's energy") | A new pitch: the direction of the pitch it starts from, with the named slots taken from the other, `set`, owner `you`; built by the artist of the pitch it starts from; its brief names the pitches and versions it combines; it starts at `v1` |
| A drop ("disregard the others") | Set aside in `pitches.md` and on the board; its files stay |
| More pitches, or "none of these" | A new round: the direction kept, edited by their words, new seeds from step 1; the old pitches kept |
| A clip they liked | A reference ([reading-request.md](./reading-request.md) → **2. Read a reference video**) for the slot it speaks to |
| A note on a brand piece | The Brief's inputs, changed only on the user's OK |
| "Make the film of pitch 2" (one or several) | [making-film.md](./making-film.md) → **4. The film's project** |

Refresh the board after each change, and ask again. Every reason goes into the taste notes and the lane log ([making-film.md](./making-film.md) → **11. Taste notes and the lane log**).

### Feedback tags

| The user says | Tag | Next |
| --- | --- | --- |
| "Pitch 1: change the sound", "at 0:12 I got lost in the cut" | execution | That pitch's next version |
| "I can't read the balance", "too fast here" | clarity | A clarity lesson in the taste notes, a house default from now on; the seeds stay |
| "Too flashy", "too cold", "I don't like the drawings" | a seed value: the field and option it hits | That option is out for this product's new seeds; for other products it drops in priority |
| "Pitch 3 with pitch 4's energy", "A's story with B's look" | a mix | A new pitch from the merged direction |
| "Drop the others" | set aside | The pitches stay on the board; their seeds are logged as set aside, not turned down |
| "None of these", "give me 5 more" | all seeds, or more | A new round |
| A clip they liked | a reference | A slot's reference, and a pool option |

A reason that names a brand piece (the outro, the offer, the badge) goes to the Brief's inputs, never to a seed.

### The lane log

`~/.awesome-skills/building-promotion/lanes.md`, from [`../assets/lanes.md`](../assets/lanes.md), kept for every repository and never committed. Add one row per pitch when it's picked for a film, set aside or combined: the date, the product, the pitch, its seed's four fields (— for a field its round set), the slots the user set, the result, and the user's words with their tags.

## Examples

### Two rounds

| Round | The direction | Seeds | The user | Logged |
| --- | --- | --- | --- | --- |
| Dental, log empty | All open | A the result first · one continuous take · x-ray film on a light box · calm; B a moment in someone's day · match cuts · paper collage · mid; C type carries the argument · cut on the beat · flat colour fields · high | "C is too jokey"; picks B | C's story type down for dental |
| Cake shop | Look `set` ("the collage style of the dental film"), Sound `set` (Funky) | Look medium dropped, all on Funky: A life before and after · one continuous take · calm; B one object across apps · an endless zoom · mid; C the result first · split screen to one · high | "A's story with C's camera" | A mix, then the film |
