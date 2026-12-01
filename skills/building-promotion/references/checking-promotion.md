# Checking Promotion

## Overview

**Read-only.** The four tests a video passes before the user sees it (clear, readable, paced, faithful) and the hygiene under them. The artist measures its own film, the director spot-checks it, and a fresh stranger subagent watches it cold. Style, order and energy are never checked. Real viewers are offered once, on the final. Only the artist fixes what a check finds.

## Guidelines

### The four tests

| Test | Passes when | Checked by |
| --- | --- | --- |
| Clear | A stranger who watches once, muted, at the size it's watched, can say: what it is; who it's for; what it does, its top job; what it looks like (it saw the whole app at least once, in its window or phone, and can place every close-up in it); who makes it and what's sold; what to do. It is never lost. A pitch is the opening of a longer film: it passes when nothing shown leaves the stranger lost, and its plan says where the rest lands | The stranger's watch |
| Readable | Every word the viewer must read (the film's own words, the disclosure, a UI value the film asks them to read) is at least the read size for where it's watched ([promotion-contract.md](./promotion-contract.md) → **Read sizes**), has contrast ≥ 4.5:1 (3:1 at ≥ 72 px), sits in the read band, and is whole inside the frame while it's read. Words moving between reads, texture text (rolling digits, a flood of messages), and UI words the film doesn't ask them to read are exempt | The pre-flight |
| Paced | Every read stays still for at least its load: words ÷ 3 + 1 s. A new busy screen (a whole app screen, a dense panel) gets about 2 s to be taken in before anything on it is asked. One new thing at a time while a read is up. Between reads, any speed | The pre-flight's read log, then the director |
| Faithful | Every state, value and string on screen is in the source ([promotion-contract.md](./promotion-contract.md) → **Honesty rules**). The words pass [writing-message.md](./writing-message.md) → **Honesty scan for words**. An offer says what is free (or the price) and why, never a bare "free". Nothing from the Brief's **Never say** appears | The pre-flight, then the director |

Hygiene, never style:
- ≤ 3 flashes in any one second;
- the mix reads −15 to −13 LUFS integrated, with a true peak ≤ −1 dBTP (`ffmpeg -i <render> -af ebur128=peak=true -f null -`);
- the end composition, when the Brief's **Brand kit** names one, is mounted last, changed only where the wrapper allows;
- a further ratio keeps every read word inside its frame.

### When each runs

| Check | Runs on | By, and when |
| --- | --- | --- |
| Pre-flight | Every render | The artist, before handing back; its results on its card |
| Spot-check | Every hand-back | The director, before the stranger: the read log's sums; 3 reads, the busiest first, against frame sheets at `--step 0.25`; the card's **Words on screen** against **Faithful**; the hygiene numbers |
| Stranger's watch | Each pitch version once; each film, up to 2 rounds, and once after each change the user asks | A fresh subagent, after the spot-check passes |
| Real viewers | The final | Offered once; optional |

A miss at any step goes back to its artist with the failing items and their times.

### The stranger's watch

1. **Inputs.**
   - Frame sheets at the watching width: `node <skill>/scripts/frame-sheets.mjs <render> --width 393 --step 0.5 --out <scratchpad>/<pitch>-sheets`, where `<skill>` is this skill's folder. 393 px is a phone's width in points, for any ratio; a desktop placement from the steer uses `--width 960`.
   - The film's length; for a pitch, the line "This is the opening of a longer film."
   - Never the brief, the facts, the card, the lane, the artist's replies or the project's source.
2. **Spawn** a fresh subagent each time, never one that watched before (Claude Code: `Agent`, effort `high`). Its prompt gives the paths and asks, from the frames alone:
   1. The six answers of **Clear**, each with the times that show it, or "can't tell".
   2. Every moment it was lost, couldn't read what it was meant to read, or saw a dead or empty screen, with times.
   3. The 3 weakest moments, each with its time and why.
3. **Compare.** The director lays answer 1 against `pitches/pitches.md` → **Facts**. **Clear** passes when every fact the film carries (for a pitch, the opening) comes back, and nothing in answer 2 is "lost". Append the report to the pitch's or film's `stranger.md` under its version or round, per **Examples** → Stranger report.
4. **Split the notes.** A craft note goes to the artist. A note on a brand piece (the end composition, the offer's form, the badge, a preferred line) goes to the user at the next gate, never to the artist as a fail.
5. **Without subagents,** the main agent watches the frames before reading the facts, and tells the user the watch wasn't independent.

### Real viewers

Offered once after the final, and it never blocks. Write four questions:
- What problem is it about?
- What is it offering?
- Who makes it?
- What would you do next?

Add one recall question per key moment. 5–8 people from the audience who haven't seen the Brief each watch it once on their own device. A moment most of them miss goes back through [creating-promotion.md](./creating-promotion.md) → **10. The user approves (gate 3)**.

## Examples

### Stranger report

```markdown
## v1 — p02-paper-to-arch, pitch (opening, 21 s)

1. What it is: clinic software that tracks braces payments (0.5–4.0). Who it's for: dentists with braces patients (0.5). What it does: shows what a patient owes at check-in and carries a short payment to her balance (6.0–14.0). What it looks like: a dark clinic app with a patient chart and a tooth arch, seen whole at 5.0 and 12.5. Who makes it: "built by <Seller>" (5.0–21.0); what's sold: can't tell yet. What to do: can't tell yet.
2. Lost: 9.5–10.0, the camera lands on an empty grey frame. Couldn't read: 7.0, the fee row is too small.
3. Weakest: 9.5 (dead), 7.0 (unreadable), 15.0–17.0 (the same screen held with nothing new).

Against the facts: who, what, what it does, the look and the maker come back; what's sold and what to do are in the plan (24 s and the outro). Clear: fails on 9.5–10.0. Readable: fails at 7.0.
```
