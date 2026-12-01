# Directing Voice

## Overview

A voiced film's voice-over, made from the picked artist's plan and before the film is built, so the film is cut to it ([creating-promotion.md](./creating-promotion.md) → **8. The full film**). It covers the voice mode, writing for the ear, picking the voice, language and address, the read, pronunciation, pace, the ElevenLabs settings, takes, placement on the grid, and the ending. What the voice says follows [writing-message.md](./writing-message.md); the mix, [directing-sound.md](./directing-sound.md) → **Mix**.

## Guidelines

### Coverage

The voice mode is asked of the user for every film at the track gate ([creating-promotion.md](./creating-promotion.md) → **7. The track and the voice (gate 2)**), with the Brief's **Voice** as the default, and is recorded in **Spec**. None is a full option: every word is on screen.

| Mode | What it is | Fits | Avoid when |
| --- | --- | --- | --- |
| None | Music, words on screen and UI sounds | Every film by default; muted-first placements | — |
| Key lines | 1–6 lines: the sold line alone, bookends (hook, sold line, close), or phrases between the music's moments | Music-led films | A high-involvement buy: the problem and what each proof means go unsaid |
| Narrated | The voice names the problem and says what each proof moment means, in outcome words, about 1 line per 4–5 s, with music-only breaths after a line that framed what to watch | High-involvement buys; sound-on placements | A muted-first placement without captions |
| Speech on camera | A real person speaks: the founder, a consenting customer | When the Brief names that person | No such person; never an AI voice in their place |

- Voice the hook only when it is an address or a question; a type hook stays type and music.
- The voice never covers the film's signature moment: its first bar stays music-only.

### Writing for the ear


- One idea per breath group: ≤ 13 syllables a group, ≤ 2 groups a line; end on the stressed word.
- A future build verb for a service ("We'll build you…"); a state line that can't be heard as a command ("Booked.", not "Book now.").
- The UI's own verb, never a stronger one ("notified", not "knows").
- Names, numbers and URLs are written on screen while spoken.
- **Budget:** plan English at 2.5 words a second (another language at its syllable rate, **Pace**). Read every line aloud against its slot before any take. A line over its slot loses words; never plan a slower read or a stretch. Once the takes exist, each line's measured length replaces the plan.
- **Gaps:** narrated films keep music-only breaths of 1–2 s after a line that framed what to watch. The drop, the film's signature moment and the ending hit stay voice-free.
- **Lines that keep their size:** the who line ≤ 10 syllables, never the disclosure line read aloud in full; the close ≤ 12 syllables, the button's verb + the next step, never across the ending hit (a short slot takes "Message us.").

### Picking the voice

The agent picks the voice; there is no casting test unless the user asks for one. When the Brief's **Brand kit** names a seller voice, every promotion uses it.

1. **Casting line,** in **Voice**: language and accent, register (a peer to the owner for pain and payoff lines, the seller's "we" for the sold line and close), age impression near the middle of the audience's band, and warmth ↔ authority. The Brief's **Voice** sets the seller voice's character when it names one ("premium, engaging English"); the rest of its tone comes from the product's persona (`product.md` → **Product look**): a calm, precise product gets a warm, grounded, unhurried read; a loud one a brighter read.
2. **Shortlist (free):** `GET https://api.elevenlabs.io/v1/shared-voices?language=<code>`, filtered by `accent`, `gender`, `age`, `use_cases`, `category` and `min_notice_period_days=30` as the line needs. Keep voices whose `verified_languages` lists the target with the model you'll use; prefer `high_quality` and no credit multiplier; keep both genders.
3. **Preview screen (free):** listen to each `preview_url` (transcribe and measure it); rule out flat, noisy or wrong-variety voices.
4. **Pick one** against the casting line, and record its ID, model, settings and why in **Voice**.
5. The user judges the voice by ear in the film (gate 3). A rejected voice is recast under a new cost table.

### Language and address

- The Brief's **Language and address** decides. One language per cut; a market that code-switches gets its everyday mix, switching at grammatical joints, and UI words in the market's standard spoken form.
- The address form follows the market's norm (the Microsoft style guide for the language); formal for finance, clinical health and enterprise when the norm is formal.
- A second language is a second cut, re-voiced and re-captioned, with its own native check.

### Read, arc, emphasis

- Every voiced film has ≥ 2 reads that sound clearly different: a pain read (dry, lower) and a payoff read (bright, smiling). Played back to back on a phone speaker, they must differ; alike → re-direct with tags, or recast.
- **Arc:** pain → payoff → invitation (the sold line and close warm and falling) is the most a 30–60 s film holds; one colour throughout is the flat-voice failure.
- **Emphasis:** one stress a line, on the result word, last. Claims, the sold line and the close end falling; a rising end only on a real question. Each line's contour differs from the line before; a list goes rise, rise, fall, in one take.
- **The artist's read leads:** each line's intended read in the plan (its mood, stressed word and pauses) becomes the take's tags and stress. A read that breaks a rule here goes back to the artist with the rule.
- Write each line's read, tags and stressed word in **Voice** before any take.

### Pronunciation and numbers

Before the takes, list every name, acronym, loanword and number in the lines, and the brand's stress (the user sets it). Fix in this order, listening after each:

1. **Standard spelling** as the market spells it.
2. **Numbers as words,** as they are said: clock times, dates, phone numbers and money may each differ. `apply_text_normalization: "on"` for prices and dates.
3. **Inline IPA** in slashes for one word (v4), or a pronunciation dictionary's alias or phoneme rule for a recurring word.
4. **Respelling** in the take's text only ("Lik-ha-ra"), never in a caption, for a word that still fails.

The library's accent tags are unreliable: check the variety by ear.

### Pace

- The voice's natural rate. A line that doesn't fit, and any line for older or second-language viewers, gets fewer words; never slow the read, time-stretch it or change its playback rate.
- v4 has no speed setting: pace comes from tags (`[quick, light pace]`) and the text.
- Normal read-speech rates, syllables a second: English 6.19, Spanish 7.82, French 7.18, Japanese 7.84, Mandarin 5.18 (Pellegrino, Coupé & Marsico 2011).

### ElevenLabs model and settings

Start on `eleven_v4`: its audio tags are the main emotion lever. Check the current docs before relying on a value.

| Lever | Rule |
| --- | --- |
| `model_id` | `eleven_v4` (90+ languages, tags, `language_code`, stitching); `eleven_multilingual_v2` when a voice needs `speed` or `style` |
| `voice_settings` | On every call, since stored defaults vary by voice: `stability` 0.5 and `similarity_boost` 0.75 to start. Lower stability widens the range; too low turns random. Lower similarity if artifacts appear |
| Audio tags | Descriptive English tags right before the words whose delivery changes: `[weary, dry]`, `[bright, relieved, smiling]`, `[warm, reassuring]`. Never sound-effect tags; never narrative cues ("she said") |
| Punctuation | Ellipses add a pause; CAPS on one word add emphasis; no SSML on v4 |
| `previous_text` / `next_text` | On every take, for a continuous tone. To re-take one line between picked takes, pass `previous_request_ids` / `next_request_ids` (≤ 3 each, under 2 h old) |
| `language_code` | Enforces the language (ISO 639-1) |
| `seed` | Logged per take for best-effort repeatability |
| Licence | Generate only on a paid plan; never a Beta service in a promotion |

### Takes

1. One request per line: `POST https://api.elevenlabs.io/v1/text-to-speech/<voice_id>/with-timestamps` with `text` (numbers written as said; the line's tags), `model_id`, `language_code`, `voice_settings`, `previous_text` and `next_text`.
2. Save each take's audio and its `alignment` JSON in `assets/vo/raw/`; log its inputs, `seed`, and the `request-id` and `character-cost` headers in `assets/vo/raw/lines.json`.
3. Render 2–3 takes of the hook, the payoff, the sold line and the close; 1–2 of each other line.
4. The agent picks by transcript and measurement: every word right (names, numbers, the brand), the stressed word landing and falling, a contour unlike the line before, breath groups intact, no artifacts, and a measured length that fits the slot. The user hears the picks in the film, and any take can be swapped there.
5. Copy each pick to `assets/vo/<id>.mp3` and record it in **Voice**. Trim only trailing silence.

### Placement

Measure every onset from the audio (`ffmpeg … silencedetect`), never from the TTS alignment, which runs 30–60 ms off.

- **Stressed vowel on the beat (default):** place the take so its measured onset falls at the beat minus its pre-roll (the onset to the stressed vowel: 30–60 ms when the stress is on the first syllable, longer otherwise).
- **Free over the grid:** a longer line starts on a beat and runs at its natural rate, ending ≥ 1/8 note before the next hit.
- A phrase never crosses the drop, the signature moment's first bar, the ending hit or a key effect, and never overlaps the next phrase. A line longer than its part of the plan gets shorter, or the part gets longer, before the film is built.
- In a voice-clocked film, each take sits on its picture anchor.
- Duck the bed under each line per [directing-sound.md](./directing-sound.md) → **Mix**.

### Ending

Compute it from the measured takes and the track's 8th note (30 ÷ BPM s), never from a fixed threshold.

- The ask's lines (the offer, its reason, the close) play over the last product shot; the end card arrives with the close.
- The card is on screen ≤ 4 s. The film ends 1.0–1.5 s after the last spoken word: music alone for that tail (≥ 0.8 s), on the track's own ending or a short fade.
- A close that would push the card past 4 s gets shorter, or moves before the card.

## References

- ElevenLabs Eleven v4 (settings, tags, language codes): https://elevenlabs.io/docs/overview/capabilities/text-to-speech/eleven-v4
- ElevenLabs best practices (tags, punctuation, IPA, normalization): https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices
- ElevenLabs with timestamps and request stitching: https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps · https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/request-stitching
- ElevenLabs Voice Library: https://elevenlabs.io/docs/eleven-creative/voices/voice-library
- ElevenLabs commercial use and Beta services: https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform
- Microsoft localization style guides (address forms): https://learn.microsoft.com/en-us/globalization/reference/microsoft-style-guides
- Pellegrino, Coupé & Marsico 2011 (read-speech rates): https://www.livinglanguage.com/fulltext/pellegrino/Pellegrino_to%20appear_Language.pdf
- Boords, the voice recorded by the animatic stage: https://boords.com/blog/the-seven-steps-of-animation-production
