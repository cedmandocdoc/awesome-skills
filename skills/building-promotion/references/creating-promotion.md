# Creating Promotion

## Overview

**Execution mode.** Makes promotion videos the way a motion studio does, and changes any part of one when the user asks. The main agent is the creative director: it writes the facts every film must land, gathers the material, and gives artist subagents the same brief and a different lane each. A stranger subagent checks every pitch and film cold, and the user sees only what passed. The user works on a board of pitches: notes on each pitch make new versions, combines make new pitches, and dropped pitches are set aside, never deleted, until the user names the pitches to grow into films; each film then gets its track and the user's approval. Only two things hold for every film: the product reads clearly, and the pace lets a viewer follow it. Everything else, including whether to hook and the order of the parts, is the artist's; a wrapper's end composition is the only part with a fixed place.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md): **Output layout**, **Products and promotions**, **Pitch versions**, **promotion.md**, **Frame sizes and safe zones**, **Read sizes**, **Honesty rules**, **Disclosure**, **Brand kit**, **Media and paid calls**, **Sound bank**, **Taste notes and the lane log**, **Secrets**, **Discover dependency skill**.

The lanes follow [choosing-lanes.md](./choosing-lanes.md); the checks live in [checking-promotion.md](./checking-promotion.md); the track follows [directing-sound.md](./directing-sound.md). A voiced film also follows [directing-voice.md](./directing-voice.md).

## Guidelines

### The cast

| Role | Who | Gets | Does | Never |
| --- | --- | --- | --- | --- |
| The user | The client | Finished pitches and films only, on the board | Gives notes per pitch, combines, drops, names the pitches to grow into films, picks each film's track and approves it; may give a steer | Picks techniques, effects or sounds |
| Director | The main agent | `product.md`, the source's files, the taste notes, the lane log, the run's steer | Writes the facts, picks the lanes, writes the briefs, spot-checks, keeps the board and `pitches.md`, cuts the tracks, routes the user's words, keeps the taste notes and the lane log | Writes the film's lines, orders its parts, or tells an artist how to animate |
| Artists | One subagent per pitch, run in parallel | One brief | Builds its pitch alone in its lane, criticises it once, runs its own pre-flight, makes each new version of its pitch; grows it into a film when the user names it | Sees the other pitches, any other film, or this skill |
| Stranger | A fresh subagent for every watch | The frames at phone size and the length | Says what it understood, where it got lost, and the 3 weakest moments | Reads the brief, the facts, the lane or the artist's card |

- Spawn a round's artists in one message, so they run in parallel (Claude Code: `Agent`, effort `xhigh`). Each gets only: "You are a motion artist. Read `<brief path>` and do what it says." Continue an artist by messaging it (Claude Code: `SendMessage` to its id). Spawn a new one, with its brief, its folder, its card and the user's words, only when it's gone.
- A round has 3 pitches unless the user asks for another number. Tell the user the cost when they ask for more than 3: each artist runs to about half a million tokens.
- Subagents can't spawn subagents, so the director is the agent the user talks to.
- Without subagents, the main agent builds each pitch in turn from its brief alone, and tells the user the pitches weren't made apart.
- The skill holds no looks, structures, camera moves or effects: every film's look and sequence come from its artist.
- Nothing is deleted: dropped pitches are set aside, and every version and film render stays.

### 1. Resolve the request

Resolve the promotions root per [promotion-contract.md](./promotion-contract.md) → **Resolve promotions root**. With no product, or no **Study** yet, run [studying-product.md](./studying-product.md) first, then continue here.

| Request | Step |
| --- | --- |
| A new promotion, or more pitches ("give me 5 more") | 2, or 3 when the facts exist |
| Notes on pitches, a combine, a drop, or "none of these" | 6 |
| "Make the film of pitch 2", or of several | 6 → the films |
| Another track or a voice for a film | 7 |
| Words about a film | 10 |
| A new ratio, the short cut, or a render | 11 |

Read the promotion's files for what exists, and redo only what the change reaches. A steer the user gives ("make it premium", "it's for a Reel") is recorded under the round in `pitches/pitches.md`.

### 2. Read the product, and write the facts

1. Read `product.md` (**Brief**, **Study**), the source's `flow.md` and `design.md`, the taste notes, the lane log, and `pitches/pitches.md` when it exists. Look at every screen: screenshot each for your own reading (Playwright, into the scratchpad), since the HTML doesn't show how it looks.
2. Write the facts in `pitches/pitches.md` → **Facts** (from [`../assets/pitches.md`](../assets/pitches.md) when it's missing), from the Brief and **Study**: who it's for in their own label; what it is, for a system the whole job it runs; who builds it and what's sold ([writing-message.md](./writing-message.md) → **Sold vs shown**); what to do; the offer with what is free and why, and any place the Brief keeps it from. Facts only: never lines, an order or a hook.
3. Gather the material for part 2 of the brief ([`../assets/artist-brief.md`](../assets/artist-brief.md)):
   - their own words, each with an English gloss when the quotes' language differs from the film's;
   - the old way;
   - the source's files, with `flow.md` as what the product can do, never as steps to walk;
   - the signature moment, and the other modules with their one telling value each;
   - the product's look;
   - the seller's brand, its preferred lines as forms the artist may use, the end composition when the **Brand kit** names one, the disclosure and **Never say**.

   Never hand over the Study's **Message** hooks: an artist uses what it's handed, and artists handed one hook open alike.

### 3. Pick the round's lanes

Per [choosing-lanes.md](./choosing-lanes.md) → **Picking a round's lanes**, from the run's steer, the lane log and `pitches.md`. Write them under `pitches/pitches.md` → **Round N**, each with its line on why, and add each pitch to **Pitches** as active.

### 4. Brief the artists

1. For each lane, run `npx hyperframes init <promotions-root>/pitches/p<NN>-<slug> --resolution <the master's>`, then copy [`../assets/artist-brief.md`](../assets/artist-brief.md) into it as `brief.md` and fill it in:
   - the job: a pitch, the first 20–30 s of the film at its real pace, ending on a bar line, with a one-line plan for the rest;
   - parts 1, 2, 4, 5 and 7 the same for every pitch; part 4 carries **The four tests** from [checking-promotion.md](./checking-promotion.md), with every link written out (the read size and read band for this film, the honesty scan's risks), since the artist never opens the skill, and every **Clarity lesson** from the taste notes;
   - part 3 its own lane;
   - part 6 the same but for its folder, its preview port (3101 for the first, 3102 for the next, and so on), its version (`v1`) and its music: a placeholder whose energy matches its lane, per [directing-sound.md](./directing-sound.md) → **Placeholders**, with its bar-line formula.

   Leave out part 8.
2. Spawn the artists per **The cast**.
3. Each returns `renders/v1.mp4`, its frame sheets, its history entry, and `making-of.md` with its plan, read log and pre-flight. Pin the entry and record `v1` under the pitch in `pitches.md` ([promotion-contract.md](./promotion-contract.md) → **Pitch versions**).

### 5. The checks, then one fix

For each version as it returns, per [checking-promotion.md](./checking-promotion.md):

1. The spot-check. A miss goes back to its artist first.
2. The stranger's watch; its report goes into the pitch's `stranger.md`, under the version.
3. A version that fails a test goes back to its artist to fix once, with the failing items and the 3 weakest moments; it may run a few seconds longer when its reads need it, ending on a bar line. The fix renders over the same version. It gets no second stranger; look at its phone-width frame sheets before the board.

### 6. The board (gate 1)

1. Write `pitches/board.html` from [`../assets/board.html`](../assets/board.html): the active pitches side by side, each with its lane in one line, its idea, the stranger's take-away, its plan, its card and a tab per version; the set-aside pitches below, still playable; the films with their versions. Open it for the user (`open` on macOS), or publish it as a page where the harness can.
2. Ask in one message: notes on any pitch, with a time when you can; combine, drop, or ask for more; or name the pitches to grow into films.
3. Tag each reason per [choosing-lanes.md](./choosing-lanes.md) → **Feedback tags**, use the card's **Whose call** at that time to find the part it lands on, and act:

   | The user says | Do |
   | --- | --- |
   | A change to one pitch ("pitch 1: change the sound", "the caption at 0:08") | Its artist makes the next version ([promotion-contract.md](./promotion-contract.md) → **Pitch versions**), then step 5 for it |
   | A change from an older version ("go back to v1 of pitch 2, but…") | Its artist restores that version, then makes the next one |
   | A combine ("pitch 3 with pitch 4's energy") | A new pitch with a merged lane, for one artist (the artist of the pitch it starts from, when one does); its brief names the pitches and versions it combines; it starts at `v1` |
   | A drop ("disregard the others") | Set aside in `pitches.md` and on the board; its files stay |
   | More pitches, or "none of these" | A new round from step 3, the old pitches kept |
   | A clip they liked | Break down what they liked into a lane or a pool option; never a copy of the clip |
   | A note on a brand piece | The Brief's inputs, changed only on the user's OK |
   | "Make the film of pitch 2" (one or several) | The films, below |

4. Refresh the board after each change, and ask again. Every reason goes into the taste notes and the lane log (step 12).
5. **The films.** For each pitch version the user names: copy the pitch's folder to `<promotions-root>/<NN-slug>` ([promotion-contract.md](./promotion-contract.md) → **Products and promotions**), so the pitch stays on the board; restore the named version there when it isn't the latest; mark the pitch "→ film NN" in `pitches.md`; and write `promotion.md` from [`../assets/promotion.md`](../assets/promotion.md) with its **Spec**. Each film then runs steps 7–11 on its own, the films in parallel.

### 7. The track and the voice (gate 2)

Send part 8 to the film's artist for its plan (step 8.1) at the same time, since the plan doesn't need the track.

In the same message as the track, ask the film's voice: none, key lines or narrated ([directing-voice.md](./directing-voice.md) → **Coverage**), the Brief's **Voice** as the default. A voice comes before the picture: a voiced film runs step 8.3 before the artist builds.

1. The user keeps the pitch's placeholder ("this track is fine"): it's the pick. Read its labels from its sidecar, or by fetching its page when they aren't there, remind the user of its download certificate when the sidecar lacks it, and go to 3.
2. Else, derive 4–6 Pixabay searches that match the pitch per [directing-sound.md](./directing-sound.md) → **Searches**, read each shortlisted track page's labels by fetch, and show the shortlist with [directing-sound.md](./directing-sound.md) → **The track test**. The user downloads the pick into a folder they name, and it goes into the **Sound bank**.
3. Map and verify its grid ([directing-sound.md](./directing-sound.md) → **The grid**); a placeholder's grid is already in its sidecar.

### 8. The full film

1. Set the brief's job to the film, add part 8, and send it to the film's artist. Part 8 carries:
   - the length: the Brief's range, else 45–60 s;
   - the master ratio;
   - the user's words about its pitch.

   The artist replies with its plan.
2. Cut the track to the plan into `assets/music/` ([directing-sound.md](./directing-sound.md) → **Cutting**), write **Music**, and send the cut with its grid and its music moments.
3. A voiced film (the Brief's **Voice**, or the user asks for one):
   1. Check the plan's lines per [directing-voice.md](./directing-voice.md) → **Writing for the ear**, and against **Faithful**, and their intended reads per **Read, arc, emphasis**.
   2. Pick the voice per [directing-voice.md](./directing-voice.md) → **Picking the voice**, and show the user the cost table ([promotion-contract.md](./promotion-contract.md) → **Media and paid calls**).
   3. On their go, render the takes per [directing-voice.md](./directing-voice.md) → **Takes**, with `$env` loaded per [promotion-contract.md](./promotion-contract.md) → **Secrets**; a rejected key (401) → setup-api-key.
   4. Place the takes per [directing-voice.md](./directing-voice.md) → **Placement**, and send the artist the placed takes and the duck depth ([directing-sound.md](./directing-sound.md) → **Mix**).
4. The artist builds the film, criticises it once, runs its pre-flight, and updates its card.

### 9. The checks on the film, up to 2 rounds

Run the spot-check and the stranger's watch (round 1), and send the craft notes and failing tests to the artist. When a test still fails, run round 2 with a new stranger. After round 2, the film goes to the user with every test that still fails named.

### 10. The user approves (gate 3)

1. Show the render, with the stranger's last take-away in one line and any brand notes from the watch. Ask: approve it, or say in plain words what's unclear, with a time.
2. Tag and route each reason as in 6.3. Before the artist renders the changed film, rename the current render to `<NN-slug>-<ratio>-v<N>.mp4`, so every version stays playable, and list it on the board's films. The changed film gets one stranger's watch before the user sees it again.
3. Approval is the go to hand over.

### 11. Render and hand over

1. The master is the artist's delivery render, `renders/<NN-slug>-<ratio>.mp4`, rendered again when the source changed after it.
2. Make a further ratio, or the ≤ 15 s cut, only when the user asks for it. The artist lays it out as its own root composition, and its read words stay inside its frame.
3. Hand over the frame-0 cover with the master (`npx hyperframes snapshot --at 0`). A voiced film also gets a caption file (`.srt`) and a music-and-effects stem with no voice.
4. Offer [checking-promotion.md](./checking-promotion.md) → **Real viewers**.

### 12. Taste notes and the lane log

After each gate, per [promotion-contract.md](./promotion-contract.md) → **Taste notes and the lane log**:
- every reason the user gave, in their words, under its section of the taste notes: a clarity lesson, a style reaction, or brand and sound;
- one lane-log row per pitch when it's picked for a film, set aside, or combined, with the tagged words; a new pool option the user named.

### 13. Confirm to the user

List the renders under **Files**, then reply with:

- The board, and each film's folder and renders
- The stranger's last take-away per film, and any test still failing
- The paid calls made, and the bank files reused
- Each track's labels: a track that is Content ID Registered may be claimed or muted once posted
- The taste notes and lane-log rows added
- Next: a posting skill can post a render, when the user wants it posted
