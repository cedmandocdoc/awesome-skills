# Directing Sound

## Overview

The track and the mix, which the director owns: the pitches' placeholders, the Pixabay searches and the track test, licensing, the beat grid, cutting the track to the artist's plan, and the mix. Effects are the artist's, from the **Sound bank** per its brief; the voice lives in [directing-voice.md](./directing-voice.md).

## Guidelines

### Placeholders

A pitch plays on a track already in the **Sound bank** ([promotion-contract.md](./promotion-contract.md)): per pitch, one whose energy matches its seed's, handed over in its brief with its file, BPM, verified downbeat offset, sections and bar-line formula (offset + n × 240 ÷ BPM). The user may keep a pitch's placeholder as its film's track; it's then the pick, checked like any other ([making-film.md](./making-film.md) → **6. The track and the voice (gate 2)**). Otherwise the real track is searched after the pick.

### Searches

Derive 4–6 searches from the film's direction (its Sound and Pace slots) and its pitch's energy and tempo first, then the product's music words (`product.md` → **Product look** → Sound), and hand them over with **The track test**.

| Feel | BPM | Shape for a 30–60 s film | Searches |
| --- | --- | --- | --- |
| Calm premium | 70–100 | A pad intro, the beat on the reveal, a held last chord | `ambient electronica`, `minimal technology`, `minimal piano` |
| Warm | 90–120 | Piano intro; drums lift within 4–8 bars | `inspiring piano corporate`, `inspiring uplifting` |
| Energetic | 120–145 | A light intro of 2–4 bars, a lift on the reveal, a real ending | `upbeat corporate`, `future bass upbeat` |
| Cinematic | Free | A long build, one swell on the reveal | `inspiring cinematic build` (risk: trailer impacts) |
| Playful | 100–120 | A short loop with stop-time moments | `quirky`, `marimba happy` (risk: the explainer cliché) |
| Local flavour | Any | A groove from bar 1 | The genre by name, then `tropical house`, `city pop` |

- A search is `https://pixabay.com/music/search/<query>/`.
- Clean tracks cluster in a few uploaders: once a clean track turns up, search that uploader's catalog before more keywords. The bank's track sidecars name the uploaders of earlier clean picks; start there.
- Read each shortlisted track's page by fetch for its labels before showing it; record them as read, never "checked by the user" on assumption.

### The track test

The user runs it on each candidate, listening on its track page:

| # | Passes when | Fails on |
| --- | --- | --- |
| 1 | A quiet block, then a denser lift within ~20 s | A flat track: the drop has nothing to land on |
| 2 | A real ending in the last ~10 s: a final hit or a held chord | A fade-out |
| 3 | No vocals | Any sung line |
| 4 | The page shows neither "Content ID Registered" nor "AI generated" | "AI generated" → skip it. "Content ID Registered" → usable, but recorded: it may be claimed or muted once posted |

The user downloads the pick while logged in ([promotion-contract.md](./promotion-contract.md) → **Media and paid calls**); Pixabay's bot check blocks automated downloads, so never work around it.

### Licensing

- Pixabay music is free for commercial video with no credit needed; still list it in `assets/music/CREDITS.md`.
- Ship it only inside a film; never share the track, a cut or a music stem by itself.
- Keep the download certificate; its path goes in the track's sidecar.
- The licence bars trademark use: a stock track's ending is never the seller's sonic logo.

### The grid

1. **Map.** Run `npx hyperframes audio <file> --only beats,downbeats,bpm,sections --json`. Read `bpm` with `beats.confidence`; accept half or double the style's tempo. A free-tempo track has no reliable beats: cut it on its `sections`.
2. **Verify at the drop.** Beat tracking often misreads the bar line. Find where the bass or kick enters at the drop, by ear, by the loudness step and by a kick-band phase scan, and nudge the downbeat offset until a bar line sits on that entry. Nudges of −700 to +500 ms are normal.
3. **Fit.** Across the cut's bars, the grid sits within ~30 ms of the track's beats.
4. **Record.** The BPM, the verified downbeat offset and the sections go into the track's sidecar and `promotion.md` → **Music**, and to the artist with the cut.

### Cutting

- Plan in bars: one 4/4 bar = 240 ÷ BPM s (120 BPM → 2.0 s); one beat = 60 ÷ BPM s.
- Plan the cut on paper first: source in and out, the bars of each part, the drop bar, the ending, the runtime. A hard length is met within one beat.
- Fit the artist's plan: its quiet parts over quiet bars, its peaks on the drop and the lifts. When the sections fall elsewhere, reorder whole phrases on bar lines; when no edit fits, take the nearest fit, and note it in **Music** and to the artist.
- Write the cut's music moments: each section change, lift, break and return, with its time and what the picture should do on it (a break or a return is a reveal waiting for something new on screen). Send them with the cut; the artist re-checks them after every re-time.
- Cut only on bar lines, at repeating material, in the valley just before the beat; each join gets a 12–50 ms crossfade. For the hook, take the bars just before a lift, so the cut lifts into the drop.
- The music is audible from frame 0, with a 12 ms fade-in. It ends on the track's own ending, reached through the track's own approach bars, or with a 0.8–1.2 s fade, under the end; never a join from another section straight into the final chord, and never a fade mid-phrase under a moving picture. A voiced film ends 1.0–1.5 s after the last spoken word.
- To lengthen, repeat a whole phrase only inside a busy section, where the ear can't catch it; never a quiet intro's phrase. To shorten, remove whole phrases. Better still, re-time the film so its moments land on the track's own sections.
- Check the cut with `npx hyperframes audio <cut> --json`: every section change lands within one beat of its mark, and the ending's downbeat within 2 frames. A held-chord ending reads as beats to the tracker: check its attack with a 10 ms loudness-envelope scan instead.
- Keep only the cut in `assets/music/`; write its recipe in `CREDITS.md`, **Music** and the sidecar's `cuts`.


### Mix

The artist mixes its film to its brief's numbers. A voiced film adds these, which the director works out with media-use's volume lanes, groups, effect chains and carve, and sends with the placed takes:

| Setting | Music-led | Voice-led |
| --- | --- | --- |
| Voice over the bed (LD: voice minus music + effects) | ≈ 8 LU (≈ 10 LU for older or second-language viewers); move it only by ear | ≥ 10 LU; 13–15 LU for older or second-language viewers |
| Duck | Down within 60–100 ms, ending ≥ 20 ms before the onset; up from the last word + 40 ms; merge gaps < 1 beat | Down 0.2 s before the first word; up 0.3 s after the last, over 0.8 s |
| Music alone | Full level wherever no one speaks | +6 dB over the bed level in voice gaps ≥ 2 s |

- **Inputs:** each take and the cut at −16 LUFS integrated, measured as played (a mono take as dual mono), with one linear gain; never single-pass `loudnorm`. Duck depth = the target LD minus the LD measured before ducking.
- **Voice chain:** a `data-fx-chain` on each voice clip or the voiceover group: a high-pass at 90 Hz (male) or 120 Hz (female), the gain to −16 LUFS, an optional 2:1 compression for 2–3 dB of gain reduction. Dry, mono, centred.
- **Master:** a `data-fx-chain` on the root composition: the gain to −14 ± 1 LUFS integrated, then a true-peak limiter last (ceiling from −3 dBTP); true peak ≤ −1 dBTP on the final AAC.
- **Measure** the mixed render with `ffmpeg -i <render> -af ebur128=peak=true -f null -`, and scale every `data-volume` by the gap to −14 LUFS.
- **Phone check:** at 50 % volume at arm's length, the words are clear without reading and the drop is felt; then a mono sum.
- **Stem:** export a music-and-effects stem with no voice.

## Related

- [directing-voice.md](./directing-voice.md): placement and the ending
- [reviewing-film.md](./reviewing-film.md): the comments a film's sound gets

## References

- Pixabay content licence: https://pixabay.com/service/license-summary/
