# Reviewing Film

## Overview

**Review mode.** Turns everything said about a film into comments tied to its direction's slots: HyperFrames' check, the artist's own notes, and a fresh stranger's cold watch. Comments go to the user, who decides; nothing is fixed from them without a note. The one exception is the hard-limit scan, which runs on every render, pitches included, and whose breaks are fixed before the user sees the render. Writes only `comments.md` and `stranger.md`. Read by [making-film.md](./making-film.md) → **8. Comments** and [exploring-concepts.md](./exploring-concepts.md) → **4. Hand-back**.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md): **The direction**, **Hard limits**, **Reading standard**, **HyperFrames**, **Brand kit**.

## Guidelines

### What runs when

| Check | A pitch version | A film version |
| --- | --- | --- |
| The hard-limit scan | Yes | Yes, first |
| HyperFrames' check | Errors only, so the file plays | Errors fixed; warnings become comments |
| The artist's notes for the client | — | Yes |
| The stranger's watch | — | A fresh stranger for every version |
| Real viewers | — | Offered once, on the final |

### The hard-limit scan

The director, on every render, before anything else ([promotion-contract.md](./promotion-contract.md) → **Hard limits**):

| Limit | Check |
| --- | --- |
| Licences | Every file under `assets/music/`, `assets/sfx/`, `assets/images/` and `assets/fonts/`, and every registry block, has a row with a commercial licence in its `CREDITS.md` |
| Paid calls | `promotion.md` → **Paid calls** matches the approved table; `.hyperframes/credit-limit.json` still reads `{"credits": 0}` |
| Flashes | `hf measure events <render>` lists no more than 3 flashes in any one second |
| Truth | The card's **Words on screen** and the frame sheets against the **Honesty rules** and the source, and the **Disclosure** in place |
| Property, privacy, people | No other brand's logo, screens or sounds; sample people made up; no AI or stock person, and no AI voice, passing as real |

The brand's `set` slots (the Words slot's Never say, the disclosure, the end composition) are checked with it, since only the user changes them. A break goes back to the artist with its time, fixed over the same version; the comments list it as fixed.

### HyperFrames' check

Read the artist's last `hf check --json` (run it again when the render is newer). An error goes back to the artist. Each warning becomes one comment, tied to the slot it speaks to:

| Warning | Slot |
| --- | --- |
| `line_unread` | Pace, or Words when the line is the user's |
| `text_below_floor` | Words, or Format when the frame is small |
| `dead_stretch`, `blank_span` | Pace |
| `first_frame_empty` | Story |
| `film_silent` | Sound |

A warning the artist kept on purpose (a deliberate hold) carries its reason from `REVIEW.md`.

### The artist's notes for the client

`REVIEW.md` → **For the client**: what the artist saw in a `set` slot and left as set. Each becomes a comment in the artist's words.

### The stranger's watch

1. **Inputs.**
   - Frame sheets at the watching width: `node <skill>/scripts/frame-sheets.mjs <render> --width 393 --step 0.5 --out <scratchpad>/<film>-sheets`, where `<skill>` is this skill's folder. 393 px is a phone's width in points, for any ratio; a Format slot that says desktop uses `--width 960`.
   - The film's length.
   - Never the brief, the direction, the facts, the card, the seed, the artist's replies or the project's source.
2. **Spawn** a fresh subagent each time, never one that watched before (Claude Code: `Agent`, effort `high`). Its prompt gives the paths and asks, from the frames alone:
   1. What it is; who it's for; what it does, its top job; what it looks like (did it see the whole app at least once, and can it place every close-up in it); who makes it and what's sold; what to do. Each with the times that show it, or "can't tell".
   2. Every moment it was lost, couldn't read what it was meant to read, or saw a dead or empty screen, with times.
   3. The 3 weakest moments, each with its time and why.
3. **Compare** answer 1 with `pitches/pitches.md` → **Facts**: a fact that doesn't come back is a Message comment. Each moment in 2 and 3 is a comment on the slot that moment comes from (the card's **Whose call** at that time). Append the report to `stranger.md` under its version, per **Examples** → Stranger report.
4. **Without subagents,** the main agent watches the frames before reading the facts, and the comments say the watch wasn't independent.

### Comments

`comments.md`, one section per version, one line per comment:

```text
t=<time> · <Slot> (<state> · <owner>) · <what was seen> · <source: stranger | check | artist | director>
```

- Group by slot, the hard-limit fixes first. A comment on a slot the user set says so ("Pace (set · you)").
- Show the user up to 8 lines, the rest in `comments.md`.
- Nothing changes from a comment until the user gives a note; the note then edits the direction ([reading-request.md](./reading-request.md) → **6. Notes edit the direction**).

### Real viewers

Offered once after the final, and it never blocks. Write four questions:
- What problem is it about?
- What is it offering?
- Who makes it?
- What would you do next?

Add one recall question per key moment. 5–8 people from the audience who haven't seen the Brief each watch it once on their own device. A moment most of them miss is a comment for [making-film.md](./making-film.md) → **9. The user approves (gate 3)**.

## Examples

### Comments

```markdown
## v1

Fixed before you saw it: t=21.0 · Words (set · brand) · "free forever" in a caption, which Never say bans · director

- t=0.0–0.5 · Pace (set · you) · "craving" is on screen 0.5 s; HyperFrames wants 0.8 s for one word · check
- t=6.0 · Pace (set · you) · a stranger couldn't read "craving" · stranger
- t=9.5 · Motion (open · artist) · the camera lands on an empty grey frame · stranger
- t=12.0–14.0 · Message (set · brand) · a stranger couldn't tell what's sold · stranger
```

### Stranger report

```markdown
## v1 — 01-collage-saturday (42 s)

1. What it is: clinic software that tracks braces payments (0.5–4.0). Who it's for: dentists with braces patients (0.5). What it does: shows what a patient owes at check-in and carries a short payment to her balance (6.0–14.0). What it looks like: a dark clinic app with a patient chart and a tooth arch, seen whole at 5.0 and 12.5. Who makes it: "built by <Seller>" (5.0–42.0); what's sold: can't tell. What to do: message the seller (38.0–42.0).
2. Lost: 9.5–10.0, the camera lands on an empty grey frame. Couldn't read: 7.0, the fee row is too small.
3. Weakest: 9.5 (dead), 7.0 (unreadable), 15.0–17.0 (the same screen held with nothing new).

Against the facts: what's sold doesn't come back.
```
