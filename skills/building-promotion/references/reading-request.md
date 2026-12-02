# Reading Request

## Overview

**Authoring mode.** Turns a video request into its direction: the user's words, a storyboard, a reference video or an earlier film, and the Brief, sorted into the ten slots of [promotion-contract.md](./promotion-contract.md) → **The direction**, each set, lean or open, with its owner. It also picks the round's route, shows the direction back, and turns every later note into a direction edit. Read by [making-film.md](./making-film.md) → **2. Read the request**.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md): **The direction**, **Output layout**, **Brand kit**, **HyperFrames**, **Taste notes and the lane log**.

## Guidelines

### 1. Gather

- The request: every message of this round, word for word, into the direction's **Request**.
- The Brief in `product.md`, for the brand's slots (**The Brief's slots**).
- The taste notes' **Clarity lessons**, for the Product slot's house default.
- A reference: a video file (**2. Read a reference video**), a storyboard the user wrote or drew (the Story slot, `set`), or an earlier promotion (its `direction.md` as the starting point, its slots keeping their owners).
- A link instead of a file: ask for the file. A video the user doesn't have the right to use is still read for its grammar only.

### 2. Read a reference video

HyperFrames' own `measure` reads it, free and on this machine (`hf` per [promotion-contract.md](./promotion-contract.md) → **Running the CLI**, run in a scratch folder):

| Command | Reads |
| --- | --- |
| `hf measure probe <video>` | Size, frame rate, length, sound |
| `hf measure cuts <video>` | Every hard cut and each shot's length; wipes and morphs show as long shots |
| `hf measure events <video> --map` | When things appear, change and hold; the music's BPM, beats and hits |
| `hf measure frames <video>` | Sheets and strips around each change: look at them as pictures |
| `hf measure curve`, `look`, `ink` | One move's ease, the colour mood, the size of drawn text, when a slot needs them |

1. Write what it found into the slots it speaks to (Look, Motion, Pace, Sound, Format, often Story), owner `reference`, each finding marked measured or guessed ("Pace: one word a cut, about 0.5 s, on a 118.6 BPM beat (measured)").
2. State: `lean` for "something like this"; `set` for "copy this", which still takes the grammar (shot lengths, transitions, type, palette roles), never its content, brand, people or footage.
3. Copy the file into `pitches/` as `r<N>-reference.<ext>`; every artist of the round gets it, for HyperFrames' "From a reference".
4. A frame-for-frame rebuild (reverse-any-video) is out: a paid HyperFrames feature, and only for videos the user has the right to use. Say so in one line when asked.

### 3. Sort into slots

| The user's words | State |
| --- | --- |
| A decision: exact, measurable, or "always", "exactly", "copy" ("one word per cut", "45 s", "end on the logo") | `set` |
| A direction: an adjective, a feel, "something like", "maybe" ("premium", "not flashy") | `lean` |
| Nothing for the slot | `open` |

- Quote the words as written; one phrase that speaks to two slots is quoted in both.
- Unsure between `set` and `lean` → `lean`, and the readback asks.
- A count ("give me 5", "3 anyway") is the round's count in `pitches.md`, never a slot.
- Fill the slots in **The Brief's slots**, then the house defaults in open slots ([promotion-contract.md](./promotion-contract.md) → **The direction**); the user's words win over both.

### The Brief's slots

A Brief field fills its slot as `set`, owner `brand` when a wrapper filled it and `you` when the user did:

| Brief field | Slot |
| --- | --- |
| Promote, Sold vs shown, Offer, CTA and destination | Message (and the facts) |
| Never say | Words: kept out of every line, caption and card |
| Preferred lines | Words, as `lean`: forms the artist may use or rewrite |
| Disclosure wording | Product: the Sample chip and line ([promotion-contract.md](./promotion-contract.md) → **Disclosure**) |
| Breadth | Product: the other modules as material |
| Film look | Look: its `design.md` |
| Placement, Length | Format |
| Voice | Sound: the default voice mode and the seller voice's character |
| Brand kit → End composition | Ending |

### 4. Pick the route

| The direction | Route |
| --- | --- |
| Story, Look or Motion is `open` or `lean` | Explore: the round's count of pitches, 3 by default ([exploring-concepts.md](./exploring-concepts.md)) |
| Story, Look and Motion all `set`, no count asked | Storyboard: one artist, straight to the film ([making-film.md](./making-film.md) → **4. The film's project**) |
| All three `set`, and a count asked | Explore with that count and no seeds: any difference comes from the artists |

Write the direction to `pitches/r<N>-direction.md` from [`../assets/direction.md`](../assets/direction.md), and the round (its direction file, route and count) in `pitches/pitches.md`.

### 5. Show it back

When the user gave any steer (anything beyond the Brief), show the direction in one short message and wait for a go or corrections:

- each `set` and `lean` slot in one line: its state, owner, and the words;
- a reference's findings, measured or guessed;
- the route and the count;
- "Everything else is open."

With no steer, go straight on.

### 6. Notes edit the direction

Every later note lands in a slot of the pitch's or film's `direction.md` (and the round's, when it speaks to every pitch): the user's words as written, owner `you`, with its state and the date. The note's version then follows from that file ([exploring-concepts.md](./exploring-concepts.md) → **6. Act on the answer**, [making-film.md](./making-film.md) → **9. The user approves (gate 3)**). A note on a brand slot changes the Brief only on the user's OK.

## Examples

### A readback

```text
Here's what I took from your request:
- Motion · set · you: "blur on every move; the last card morphs into the app icon"
- Pace · lean · reference: one word a cut, about 0.5 s, on a 118.6 BPM beat (measured); slow holds on the features (guessed)
- Look · lean · you: "premium, not flashy"
- Format · set · you: "30 s, 16:9"
- Ending · set · brand: the end composition
Route: 3 trailers, 10 s each, differing in story and look within "premium". Everything else is open.
```
