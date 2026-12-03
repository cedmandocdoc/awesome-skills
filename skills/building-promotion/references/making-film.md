# Making Film

## Overview

**Execution mode.** Makes promotion videos at whatever level of steer the user gives, and changes any part of one when asked, driving HyperFrames as written. The main agent is the director: it reads the request into a direction, explores with concept trailers while story, look or motion is still open, or goes straight to a storyboard when they're all set, and has the picked concept's artist grow the film in HyperFrames, sound and voice-over included. The user watches each version with the artist's own review note; every note edits the direction and makes a version; only the hard limits are fixed without asking. Nothing is deleted.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md): **Output layout**, **Products and promotions**, **Versions**, **The direction**, **promotion.md**, **The cast**, **HyperFrames**, **Frame sizes and safe zones**, **Reading standard**, **Hard limits**, **Brand kit**, **Media and paid calls**, **Music bank**, **Secrets**, **Discover dependency skill**.

The direction follows [reading-request.md](./reading-request.md); the explore route [exploring-concepts.md](./exploring-concepts.md); the track [picking-track.md](./picking-track.md); a voiced film's voice-over [directing-voice.md](./directing-voice.md), which its artist reads.

## Guidelines

### 1. Resolve the request

Resolve the promotions root per [promotion-contract.md](./promotion-contract.md) → **Resolve promotions root**. With no product, or no **Study** yet, run [studying-product.md](./studying-product.md) first, then continue here.

| Request | Step |
| --- | --- |
| A new video, a reference video, or more pitches ("give me 5 more") | 2 |
| Notes on pitches, a combine, a drop, or "none of these" | [exploring-concepts.md](./exploring-concepts.md) → **6. Act on the answer** |
| "Make the film of pitch 2", or of several | 4 |
| Another track for a film | 4, its track only; then 7 |
| Notes on a film, its voice included | 8 |
| A new ratio, the short cut, or a render | 9 |

Read the promotion's files for what exists, and redo only what the change reaches.

### 2. Read the request

1. Read `product.md` (**Brief**, **Study**), the product kit's `kit/show.md` and `kit/design.md`, and `pitches/pitches.md` when it exists. Look at every visual in the kit.
2. Write the round's direction per [reading-request.md](./reading-request.md), and show it back when the user gave any steer.
3. Write the facts in `pitches/pitches.md` → **Facts** (from [`../assets/pitches.md`](../assets/pitches.md) when it's missing), from the Brief and **Study**: who it's for in their own label; what it is and what it's for; who sells it and what's sold ([promotion-contract.md](./promotion-contract.md) → **Sold vs shown**); what to do; the offer as the Brief words it, and any place the Brief keeps it from. Facts only: never lines, an order or a hook.
4. Gather the material for the brief ([`../assets/artist-brief.md`](../assets/artist-brief.md) → **3. The material**):
   - their own words, each with an English gloss when the quotes' language differs from the film's;
   - what they do today;
   - the product kit, with `show.md` as what the product can do, never as steps to walk;
   - the signature moment, and the breadth with one telling detail each;
   - the product's look;
   - the seller's brand, its preferred lines as forms the artist may use, the end composition when the **Brand kit** names one, and the Brief's disclosure when it sets one.


### 3. Explore, or go straight to the film

| The round's route ([reading-request.md](./reading-request.md) → **4. Pick the route**) | Next |
| --- | --- |
| Explore | [exploring-concepts.md](./exploring-concepts.md), until the user names the pitches to grow into films; that answer also picks each film's track (4) |
| Storyboard | 4, with one artist; the track is asked with the storyboard (6) |

### 4. The track and the voice mode (gate 2)

Asked once per film, in the answer that names the pitch (or with the storyboard on that route). A track or voice the Sound slot already sets skips its question.

1. **The track:** the pitch's placeholder ("this track is fine"), or a Pixabay track the user picks from a shortlist per [picking-track.md](./picking-track.md). It goes into the **Music bank**, and its full file into the film's `assets/music/full/`.
2. **The voice mode,** when neither the Sound slot nor the Brief's **Voice** says: none, key lines or narrated ([directing-voice.md](./directing-voice.md) → **Coverage**).

### 5. The film's project

- **From a pitch version:** copy the pitch's folder to `<promotions-root>/<NN-slug>` ([promotion-contract.md](./promotion-contract.md) → **Products and promotions**), so the pitch stays on the board; restore the named version there when it isn't the latest; mark the pitch "→ film NN" in `pitches.md`. Its `direction.md` comes with it, and its artist grows the film.
- **On the storyboard route:** get the run's `<release>` ([promotion-contract.md](./promotion-contract.md) → **Running the CLI**), run `hf init <promotions-root>/<NN-slug> --skip-skills --resolution <the master's>`, write its `.hyperframes/credit-limit.json` as `{"credits": 0}`, and copy in the round's direction as `direction.md`, its reference when there is one, and the Look slot's `design.md` at the project's root when it sets one. A new artist makes it.
- Either way: write `promotion.md` from [`../assets/promotion.md`](../assets/promotion.md) with its **Spec** and **Music**, and fill `brief.md` from [`../assets/artist-brief.md`](../assets/artist-brief.md) with the job `film` and its part **10. The film**. Each film then runs steps 6–10 on its own, the films in parallel.

### 6. The plan, the voice's cost and the storyboard

1. Send the brief to the film's artist (spawned per [promotion-contract.md](./promotion-contract.md) → **The cast** on the storyboard route). It replies with its plan: the parts in order with their lengths, where its peaks land and where each fact lands; for a voiced film, also its lines word for word with their reads, the voice it picked, and the cost table ([directing-voice.md](./directing-voice.md) → **The cost table**).
2. Scan a voiced film's lines against the Brief's Never say and the **Honesty rules**; a break goes back to the artist.
3. **On the storyboard route,** the artist poses HyperFrames' storyboard (hyperframes' `references/storyboard.md`: a still of every shot in the real composition, `STORYBOARD.md` and `boards/storyboard.html`) and stops. Start the Studio preview (`hf preview --port <the film's port>`) and send the user its link: its Storyboard tab shows every shot. A note on a frame edits the direction ([reading-request.md](./reading-request.md) → **6. Notes edit the direction**), and only that frame is posed again. The line the Storyboard tab's Approve button copies, pasted back, or the user's own go, is the go.
4. Show the user a voiced film's lines and its cost table (with the storyboard on that route), and wait for the go (gate 3). Record the table in `promotion.md` → **Paid calls**, and send the go to the artist.

### 7. The build

The artist renders the voice-over's takes inside the approved table (a rejected key, 401 → setup-api-key), cuts the track, and builds the film with HyperFrames as written: `SPEC.md` with every `set` slot word for word, `check`, `snapshot --review`, and `REVIEW.md`. It fixes what it owns; a problem it sees in a `set` slot goes under `REVIEW.md` → **For the client**, and the slot stays as set. It renders `renders/<NN-slug>-<ratio>.mp4` inside a history turn and updates its card. Pin the entry and record the version in `promotion.md` → **Versions**, and the voice in **Voice**.

### 8. The user watches (gate 4)

1. Run the hard-limit scan ([promotion-contract.md](./promotion-contract.md) → **Hard limits**); a break goes back to the artist and is fixed over the same version.
2. Show the render with the short form of its `REVIEW.md`: what the artist made, the warnings it kept and why, what it's unsure of, and **For the client**. Ask: approve it, or give notes in plain words, with a time. Pass on HyperFrames' preview and desktop-app offer once ([promotion-contract.md](./promotion-contract.md) → **The director's part**).
3. Each note edits the film's `direction.md` ([reading-request.md](./reading-request.md) → **6. Notes edit the direction**). Before the artist renders the next version, rename the current render to `<NN-slug>-<ratio>-v<N>.mp4`, so every version stays playable, and list it on the board's films. A note that changes or re-reads a voiced line comes back with its own cost table first (6.4).
4. Approval is the go to hand over.

### 9. Render and hand over

1. The master is the artist's delivery render, `renders/<NN-slug>-<ratio>.mp4`, rendered again when the source changed after it.
2. Make a further ratio, or the ≤ 15 s cut, only when the user asks for it. The artist lays it out as its own root composition, and its read words stay inside its frame.
3. Hand over the frame-0 cover with the master (`hf snapshot --at 0`). A voiced film also gets a caption file (`.srt`) of its lines.

### 10. Confirm to the user

List the renders under **Files**, then reply with:

- The board, and each film's folder and renders
- The HyperFrames release used, and any update notice for the user to act on
- The paid calls made
- Each track's labels: a track that is Content ID Registered may be claimed or muted once posted
- Next: a posting skill can post a render, when the user wants it posted
