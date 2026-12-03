# Exploring Concepts

## Overview

**Execution mode.** The explore route: while the direction leaves story, look or motion `open` or `lean`, artist subagents each build a concept trailer from a different seed, and the user works them on the board until naming the pitches to grow into films. Trailers run HyperFrames' `check`, not its review; the director runs the hard-limit scan. Read by [making-film.md](./making-film.md) → **3. Explore, or go straight to the film**.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md): **Output layout**, **Products and promotions**, **Versions**, **The direction**, **The cast**, **HyperFrames**, **Hard limits**. The direction comes from [reading-request.md](./reading-request.md); the placeholders from [picking-track.md](./picking-track.md) → **Placeholders**.

## Guidelines

### Seeds

A seed fills only the round's open slots, one field per slot, so no two pitches open alike:

| Field | Fills | The pool |
| --- | --- | --- |
| Story type | Story | The devices in hyperframes' `references/story.md` ("a moment in someone's day", "the result first", "type carries the argument", "life before and after", …) |
| Camera style | Motion | The forms in the same file ("one continuous take", "match cuts", "cut on the beat", "an endless zoom", …) |
| Look medium | Look | A medium with its own rules, per hyperframes' `references/spec.md` → "A look built from a medium": paper collage, risograph, x-ray film on a light box, flat colour fields, hand-drawn ink, clay, a 3D studio, … |
| Energy | Pace, and the placeholder | calm · mid · high |

- A `set` slot drops its field from every seed; a `lean` slot keeps its field inside the lean ("premium" → only premium mediums).
- A word the user gives ("claymation") or a reference becomes an option for the round.
- A seed never unlocks HyperFrames' BANNED defaults (its `references/spec.md`) or product UI tilted in 3D (its `references/types/launch.md`).
- With Story, Look and Motion all `set` and a count asked, the seeds are empty: the artists differ only by their own choices.

### 1. Draw the round's seeds

1. **The direction narrows the pool,** per **Seeds**: set slots out, lean slots narrowed.
2. **What the user turned down for this product is out,** from the words noted on its pitches in `pitches/pitches.md`.
3. **Draw at random,** one option per open field for each pitch.
4. **They differ** on every open field; with more than 3 pitches, every pair on 2 or more. None repeats a seed already in `pitches.md`. Draw again until they hold.
5. **The product carries it:** draw again for a seed its material can't carry. Write each seed in `pitches/pitches.md` → the round, with one line on any redraw.

### 2. The trailer

- A third of the film's planned length (the Format slot's, else the length its artist plans), 10–30 s, ending on a bar line of its placeholder.
- The whole film in miniature: a beat or two from every part, in the film's order, from its opening to the style of its ending. Never one continuous stretch of the film.
- The real look, motion and product, at the film's pace; only the length is compressed.
- With its treatment (its storyline from `STORYLINES.md`, the film's parts with their lengths, and where each fact lands) and its filled-in direction.
- HyperFrames' `check` with its errors fixed and its warnings weighed; no `snapshot --review` or `REVIEW.md`, since a trailer is excerpts by design. Then the hard-limit scan.

### 3. Brief the artists

Get the run's `<release>` first ([promotion-contract.md](./promotion-contract.md) → **Running the CLI**). For each seed:

1. `hf init <promotions-root>/pitches/p<NN>-<slug> --skip-skills --resolution <the master's>`, and write its `.hyperframes/credit-limit.json` as `{"credits": 0}`.
2. Copy the round's direction in as `direction.md`, with the seed's fields in their open slots (owner `seed`); the round's reference when there is one; when the Look slot is set to a `design.md`, that file at the project's root; and its placeholder's full track into `assets/music/full/`.
3. Copy [`../assets/artist-brief.md`](../assets/artist-brief.md) in as `brief.md` and fill it with the job `trailer`, its seed, its placeholder per [picking-track.md](./picking-track.md) → **Placeholders**, its preview port (3101 for the first, 3102 for the next, and so on) and its version (`v1`). Leave out the film's part.
4. Add the pitch to `pitches.md` as active, then spawn the round's artists per [promotion-contract.md](./promotion-contract.md) → **The cast**.

### 4. Hand-back

Each returns `renders/v1.mp4`, its history entry, `STORYLINES.md`, its filled-in `direction.md`, `making-of.md` and its `CREDITS.md` rows. Pin the entry and record `v1` ([promotion-contract.md](./promotion-contract.md) → **Versions**), then run the hard-limit scan ([promotion-contract.md](./promotion-contract.md) → **Hard limits**). A break goes back to its artist, who fixes it over the same version.

### 5. The board (gate 1)

1. Write `pitches/board.html` from [`../assets/board.html`](../assets/board.html): the active pitches side by side, each with its trailer and a tab per version, its seed, its treatment, the slots its direction sets or leans, and its card; the set-aside pitches below, still playable; the films with their versions. Open it for the user (`open` on macOS), or publish it as a page where the harness can.
2. Ask in one message: notes on any pitch, with a time when you can; a combine by slot ("A's story with B's look"); drop, or ask for more; or name the pitches to grow into films, with each film's track ([making-film.md](./making-film.md) → **4. The track and the voice mode (gate 2)**).

### 6. Act on the answer

Find the part a note lands on from the card's **Whose call** at that time, and act:

| The user says | Do |
| --- | --- |
| A change to one pitch ("pitch 1: change the sound", "the caption at 0:08") | The note edits its `direction.md` ([reading-request.md](./reading-request.md) → **6. Notes edit the direction**); its artist makes the next version; the hard-limit scan |
| A change from an older version ("go back to v1 of pitch 2, but…") | Its artist restores that version, then makes the next one |
| A combine ("A's story with B's look", "pitch 3 with pitch 4's energy") | A new pitch: the direction of the pitch it starts from, with the named slots taken from the other, `set`, owner `you`; built by the artist of the pitch it starts from; its brief names the pitches and versions it combines; it starts at `v1` |
| A drop ("disregard the others") | Set aside in `pitches.md` and on the board; its files stay |
| Words that turn down a seed's option ("too jokey", "no drawings") | Noted on that pitch in `pitches.md`; the option is out of this product's new seeds |
| More pitches, or "none of these" | A new round: the direction kept, edited by their words, new seeds from step 1; the old pitches kept |
| A clip they liked | A reference ([reading-request.md](./reading-request.md) → **2. Read a reference video**) for the slot it speaks to |
| A note on a brand piece | The Brief's inputs, changed only on the user's OK |
| "Make the film of pitch 2" (one or several) | [making-film.md](./making-film.md) → **4. The track and the voice mode (gate 2)** |

Refresh the board after each change, and ask again.

## Examples

### Two rounds

| Round | The direction | Seeds | The user | Next |
| --- | --- | --- | --- | --- |
| Dental, round 1 | All open | A the result first · one continuous take · x-ray film on a light box · calm; B a moment in someone's day · match cuts · paper collage · mid; C type carries the argument · cut on the beat · flat colour fields · high | "C is too jokey"; picks B | "too jokey" noted on C; B → the film |
| Cake shop, round 1 | Look `set` ("the collage style of the dental film"), Sound `set` (Funky) | Look medium dropped, all on Funky: A life before and after · one continuous take · calm; B one object across apps · an endless zoom · mid; C the result first · split screen to one · high | "A's story with C's camera" | A combine, then the film |
