# Directing Voice

## Overview

**Execution mode.** A voiced film's voice-over: the acting and the ElevenLabs takes, which HyperFrames leaves open. The film's artist reads it: it picks the voice, writes the lines with their reads and the cost table into its plan, and renders the takes after the user's go. The word budget (hyperframes' `references/film.md` → **Script and pacing**), the placement (the voice is the clock) and the mix (hyperframes' `references/sound.md`) are HyperFrames'.

## Guidelines

### Coverage

The voice mode comes from the Sound slot: the user's words, else the Brief's **Voice**, else the user's answer at the pick ([making-film.md](./making-film.md) → **4. The track and the voice mode (gate 2)**). Recorded in `promotion.md` → **Spec**.

| Mode | What it is |
| --- | --- |
| None | Music, words on screen and UI sounds |
| Key lines | 1–6 lines: the sold line alone, bookends, or phrases between the music's moments |
| Narrated | The voice names the problem and says what each proof moment means, in outcome words |
| Speech on camera | A real person the Brief names speaks: the founder, a consenting customer; never an AI voice in their place |

### Casting

1. **The casting line,** in **Voice**: the Brief's **Voice** or the user's words when they name the voice's character ("premium, engaging English"); the rest from the product's persona (`product.md` → **Look**): a calm, precise product gets a warm, grounded, unhurried read; a loud one a brighter read. It names the language and accent, the register (a peer to the viewer for want and payoff lines, the seller's "we" for the sold line and close), an age that suits the audience, and warmth ↔ authority.
2. **Shortlist (free):** `GET https://api.elevenlabs.io/v1/shared-voices?language=<code>`, filtered by `accent`, `gender`, `age`, `use_cases`, `category` and `min_notice_period_days=30`. Keep voices whose `verified_languages` lists the target with the model you'll use; prefer `high_quality` and no credit multiplier; keep both genders.
3. **Preview screen (free):** transcribe and measure each `preview_url`; rule out flat, noisy or wrong-variety voices.
4. **Pick one,** with no casting test, and write its ID, model, settings and why on the card. The user judges it by ear in the film; a voice they reject is recast under a new cost table.

### Writing for the ear

- One idea per breath group: ≤ 13 syllables a group, ≤ 2 groups a line; end on the stressed word.
- A future build verb for a service ("We'll build you…"); a state line that can't be heard as a command ("Booked.", not "Book now.").
- The product's own word, never a stronger one ("notified", not "knows").
- Names, numbers and URLs are written on screen while spoken.
- A line over its slot in the word budget loses words; never plan a slower read.

### Read, arc, emphasis

- At least 2 reads that sound clearly different: a before read (dry, lower) and a payoff read (bright, smiling).
- **Arc:** before → payoff → invitation (the sold line and close warm and falling); one colour throughout is the flat-voice failure.
- **Emphasis:** one stress a line, on the result word, last. Claims, the sold line and the close end falling; a rising end only on a real question. Each line's contour differs from the line before.
- Write each line's read in the plan: its mood in 2–3 words (its audio tags), the stressed word, and any pause inside it.

### Language and pronunciation

- The Brief's **Language and address** decides: one language per cut, the address form the market's norm.
- Before the takes, list every name, acronym, loanword and number, and the brand's stress (from the Brief). Fix them in this order, listening after each: the market's standard spelling; numbers as words, as they're said (`apply_text_normalization: "on"` for prices and dates); inline IPA in slashes for one word; respelling in the take's text only ("Lik-ha-ra"), never in a caption.

### ElevenLabs model and settings

Through the text-to-speech skill; check its current docs before relying on a value.

| Lever | Rule |
| --- | --- |
| `model_id` | `eleven_v4` (90+ languages, tags, `language_code`); `eleven_multilingual_v2` when a voice needs `speed` or `style` |
| `voice_settings` | On every call: `stability` 0.5 and `similarity_boost` 0.75 to start; lower stability widens the range, too low turns random |
| Audio tags | Descriptive English tags right before the words whose delivery changes (`[weary, dry]`, `[bright, relieved]`, `[warm, unhurried]`); never sound-effect tags or narrative cues. v4 has no speed setting: pace comes from the text and the tags |
| Punctuation | Ellipses add a pause; CAPS on one word add emphasis; no SSML on v4 |
| `previous_text` / `next_text` | On every take, so the lines sound like one session |
| `language_code`, `seed` | The language (ISO 639-1); the seed logged per take |
| Licence | Generate only on a paid plan; never a Beta service in a promotion |

### The cost table

Sent with the plan, before any take: each line, its characters, its number of takes (2–3 for the opening line, the payoff, the sold line and the close; 1–2 for the rest), the model, and the total credits (about 1 a character). The director shows it to the user; render nothing before the go. A retake, a new line or a recast outside the table goes back with its own table.

### Takes

1. One request per take: `POST https://api.elevenlabs.io/v1/text-to-speech/<voice_id>/with-timestamps` with the line's text and tags, `model_id`, `language_code`, `voice_settings`, `previous_text` and `next_text`, with the main worktree's `.env` loaded ([promotion-contract.md](./promotion-contract.md) → **Secrets**).
2. Save each take's audio and its `alignment` in `assets/vo/raw/`; log its inputs, `seed`, and the `request-id` and `character-cost` headers in `assets/vo/raw/lines.json`.
3. Pick by transcript and measurement: every word right (names, numbers, the brand), the stressed word landing and falling, a contour unlike the line before, no artifacts, a length that fits its slot. No agent hears the takes: the user judges the read in the film, and any take can be swapped there.
4. Copy each pick to `assets/vo/<id>.mp3` and hand it to HyperFrames as the person's own recording, which it transcribes and places.

## References

- ElevenLabs Eleven v4 (settings, tags, language codes): https://elevenlabs.io/docs/overview/capabilities/text-to-speech/eleven-v4
- ElevenLabs best practices (tags, punctuation, IPA, normalization): https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices
- ElevenLabs with timestamps and request stitching: https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps · https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/request-stitching
- ElevenLabs Voice Library: https://elevenlabs.io/docs/eleven-creative/voices/voice-library
- ElevenLabs commercial use and Beta services: https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform
