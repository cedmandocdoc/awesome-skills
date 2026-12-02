# Making Film

## Overview

**Execution mode.** Makes promotion videos the way a motion studio does, at whatever level of steer the user gives, and changes any part of one when asked. The main agent is the director: it reads the request into a direction, explores with concept trailers while story, look or motion is still open, or goes straight to a storyboard when they're all set, and has the artist grow the film in HyperFrames from the direction. Reviews come back as comments tied to slots; only the hard limits are fixed without asking. Every note edits the direction and makes a version; nothing is deleted.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md): **Output layout**, **Products and promotions**, **Versions**, **The direction**, **promotion.md**, **The cast**, **HyperFrames**, **Frame sizes and safe zones**, **Reading standard**, **Hard limits**, **Brand kit**, **Media and paid calls**, **Sound bank**, **Taste notes and the lane log**, **Secrets**, **Discover dependency skill**.

The direction follows [reading-request.md](./reading-request.md); the explore route [exploring-concepts.md](./exploring-concepts.md); the comments [reviewing-film.md](./reviewing-film.md); the track [directing-sound.md](./directing-sound.md); a voiced film also [directing-voice.md](./directing-voice.md).

## Guidelines

### 1. Resolve the request

Resolve the promotions root per [promotion-contract.md](./promotion-contract.md) → **Resolve promotions root**. With no product, or no **Study** yet, run [studying-product.md](./studying-product.md) first, then continue here.

| Request | Step |
| --- | --- |
| A new video, a reference video, or more pitches ("give me 5 more") | 2 |
| Notes on pitches, a combine, a drop, or "none of these" | [exploring-concepts.md](./exploring-concepts.md) → **6. Act on the answer** |
| "Make the film of pitch 2", or of several | 4 |
| Another track or a voice for a film | 6 |
| Notes on a film | 9 |
| A new ratio, the short cut, or a render | 10 |

Read the promotion's files for what exists, and redo only what the change reaches.

### 2. Read the request

1. Read `product.md` (**Brief**, **Study**), the source's `flow.md` and `design.md`, the taste notes, the lane log, and `pitches/pitches.md` when it exists. Look at every screen: screenshot each for your own reading (Playwright, into the scratchpad), since the HTML doesn't show how it looks.
2. Write the round's direction per [reading-request.md](./reading-request.md), and show it back when the user gave any steer.
3. Write the facts in `pitches/pitches.md` → **Facts** (from [`../assets/pitches.md`](../assets/pitches.md) when it's missing), from the Brief and **Study**: who it's for in their own label; what it is, for a system the whole job it runs; who builds it and what's sold ([writing-message.md](./writing-message.md) → **Sold vs shown**); what to do; the offer with what is free and why, and any place the Brief keeps it from. Facts only: never lines, an order or a hook.
4. Gather the material for the brief ([`../assets/artist-brief.md`](../assets/artist-brief.md) → **3. The material**):
   - their own words, each with an English gloss when the quotes' language differs from the film's;
   - the old way;
   - the source's files, with `flow.md` as what the product can do, never as steps to walk;
   - the signature moment, and the other modules with their one telling value each;
   - the product's look;
   - the seller's brand, its preferred lines as forms the artist may use, the end composition when the **Brand kit** names one, and the disclosure.

   Never hand over the Study's **Message** hooks: an artist uses what it's handed, and artists handed one hook open alike.

### 3. Explore, or go straight to the film

| The round's route ([reading-request.md](./reading-request.md) → **4. Pick the route**) | Next |
| --- | --- |
| Explore | [exploring-concepts.md](./exploring-concepts.md), until the user names the pitches to grow into films; that answer also picks each film's track and voice (6) |
| Storyboard | 4, with one artist |

### 4. The film's project

- **From a pitch version:** copy the pitch's folder to `<promotions-root>/<NN-slug>` ([promotion-contract.md](./promotion-contract.md) → **Products and promotions**), so the pitch stays on the board; restore the named version there when it isn't the latest; mark the pitch "→ film NN" in `pitches.md`. Its `direction.md` comes with it, and its artist grows the film.
- **On the storyboard route:** get the run's `<release>` ([promotion-contract.md](./promotion-contract.md) → **Running the CLI**), run `hf init <promotions-root>/<NN-slug> --skip-skills --resolution <the master's>`, write its `.hyperframes/credit-limit.json` as `{"credits": 0}`, and copy in the round's direction as `direction.md`, its reference when there is one, and the Look slot's `design.md` at the project's root when it sets one. A new artist makes it.
- Either way: write `promotion.md` from [`../assets/promotion.md`](../assets/promotion.md) with its **Spec**, and fill `brief.md` from [`../assets/artist-brief.md`](../assets/artist-brief.md) with the job `film` and its part **10. The film**. Each film then runs steps 5–11 on its own, the films in parallel.

### 5. The plan, and the storyboard

1. Send the brief to the film's artist (spawned per [promotion-contract.md](./promotion-contract.md) → **The cast** on the storyboard route). It replies with its plan: the parts in order with their lengths, where its peaks land, where each fact lands, and, for a voiced film, its lines word for word with their intended reads.
2. **On the storyboard route,** the artist poses HyperFrames' storyboard (hyperframes' `references/storyboard.md`: a still of every shot in the real composition, `STORYBOARD.md` and `boards/storyboard.html`) and stops. Start the Studio preview (`hf preview --port <the film's port>`) and send the user its link: its Storyboard tab shows every shot. Ask for the track and the voice in the same message (6).
   - A note on a frame edits the direction ([reading-request.md](./reading-request.md) → **6. Notes edit the direction**), and only that frame is posed again.
   - The line the Storyboard tab's Approve button copies, pasted back, or the user's own go, is the go.

### 6. The track and the voice (gate 2)

Asked once per film: in the answer that picks the pitch, or with the storyboard. A track or voice the Sound slot already sets skips the question. The voice is none, key lines or narrated ([directing-voice.md](./directing-voice.md) → **Coverage**), the Brief's **Voice** as the default.

1. The user keeps the pitch's placeholder ("this track is fine"): it's the pick. Read its labels from its sidecar, or by fetching its page when they aren't there, remind the user of its download certificate when the sidecar lacks it, and go to 3.
2. Else, derive 4–6 Pixabay searches that match the film per [directing-sound.md](./directing-sound.md) → **Searches**, read each shortlisted track page's labels by fetch, and show the shortlist with [directing-sound.md](./directing-sound.md) → **The track test**. The user downloads the pick into a folder they name, and it goes into the **Sound bank**.
3. Map and verify its grid ([directing-sound.md](./directing-sound.md) → **The grid**); a placeholder's grid is already in its sidecar.
4. Cut the track to the plan into `assets/music/` ([directing-sound.md](./directing-sound.md) → **Cutting**), write **Music**, and send the cut with its grid and its music moments.
5. A voiced film, before the artist builds:
   1. Check the plan's lines per [directing-voice.md](./directing-voice.md) → **Writing for the ear**, against the **Honesty rules**, and their intended reads per **Read, arc, emphasis**.
   2. Pick the voice per [directing-voice.md](./directing-voice.md) → **Picking the voice**, and show the user the cost table ([promotion-contract.md](./promotion-contract.md) → **Media and paid calls**).
   3. On their go, render the takes per [directing-voice.md](./directing-voice.md) → **Takes**, with `$env` loaded per [promotion-contract.md](./promotion-contract.md) → **Secrets**; a rejected key (401) → setup-api-key.
   4. Place the takes per [directing-voice.md](./directing-voice.md) → **Placement**, and send the artist the placed takes and the duck depth ([directing-sound.md](./directing-sound.md) → **Mix**).

### 7. The build

The artist turns the direction into `SPEC.md`, with every `set` slot word for word, builds the film, runs HyperFrames' `check` and `snapshot --review`, and writes `REVIEW.md`. It fixes what it owns; a problem it sees in a `set` slot goes under `REVIEW.md` → **For the client**, and the slot stays as set. It renders `renders/<NN-slug>-<ratio>.mp4` inside a history turn and updates its card. Pin the entry and record the version in `promotion.md` → **Versions**.

### 8. Comments

Per [reviewing-film.md](./reviewing-film.md): the hard-limit scan first (a break goes back to the artist and is fixed over the same version), then the comments into `comments.md`. No fix rounds follow: the user decides.

### 9. The user approves (gate 3)

1. Show the render with its comments, each tied to its slot, and the stranger's take-away in one line. Ask: approve it, or give notes in plain words, with a time. Pass on HyperFrames' preview and desktop-app offer once ([promotion-contract.md](./promotion-contract.md) → **The director's part**).
2. Each note edits the film's `direction.md` ([reading-request.md](./reading-request.md) → **6. Notes edit the direction**) and is tagged per [exploring-concepts.md](./exploring-concepts.md) → **Feedback tags**. Before the artist renders the next version, rename the current render to `<NN-slug>-<ratio>-v<N>.mp4`, so every version stays playable, and list it on the board's films. The next version gets the hard-limit scan and a new round of comments before the user sees it.
3. Approval is the go to hand over.

### 10. Render and hand over

1. The master is the artist's delivery render, `renders/<NN-slug>-<ratio>.mp4`, rendered again when the source changed after it.
2. Make a further ratio, or the ≤ 15 s cut, only when the user asks for it. The artist lays it out as its own root composition, and its read words stay inside its frame.
3. Hand over the frame-0 cover with the master (`hf snapshot --at 0`). A voiced film also gets a caption file (`.srt`) and a music-and-effects stem with no voice.
4. Offer [reviewing-film.md](./reviewing-film.md) → **Real viewers**.

### 11. Taste notes and the lane log

After each gate, per [promotion-contract.md](./promotion-contract.md) → **Taste notes and the lane log**:
- every reason the user gave, in their words, under its section of the taste notes: a clarity lesson, a style reaction, or brand and sound;
- one lane-log row per pitch when it's picked for a film, set aside, or combined, with the tagged words; a new pool option the user named.

### 12. Confirm to the user

List the renders under **Files**, then reply with:

- The board, and each film's folder and renders
- Each film's comments still open, and the stranger's last take-away
- The HyperFrames release used, and any update notice for the user to act on
- The paid calls made, and the bank files reused
- Each track's labels: a track that is Content ID Registered may be claimed or muted once posted
- The taste notes and lane-log rows added
- Next: a posting skill can post a render, when the user wants it posted
