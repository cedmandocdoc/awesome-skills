# Saving Changes

## Overview

Use when something a person enters or changes is saved: a form, a switch, a note, a message, a record others can change too.

## Guidelines

### The flow

1. The person presses Save. The button shows that it is saving, and a second press does nothing.
2. The server checks the values, and that nobody changed the record in between.
3. **Saved** → show the server's answer, then refresh only what the save changed.
4. **Refused** → keep what was typed, and say what to change. Someone else changed the record → show what changed, and let the person choose.
5. **No answer** → say it isn't known whether it was saved, and let them send it again. The same save sent twice counts once.
6. **No connection** → don't save, keep what was typed, and never send it later without asking.

### Choices

| When | Use | Because |
| --- | --- | --- |
| A form, or values that depend on each other or touch money | One Save button for all of it | A half-changed set must not take effect ([Primer](https://primer.style/product/ui-patterns/saving/)) |
| A switch, or one value changed in place | Save at once, and say so | That is what people expect of it |
| Long writing (a note, a document) | Save by itself, and say when it last did | Nobody should lose an hour of writing |

One form never mixes these; people couldn't tell what is already saved.

### Defaults

| Default | Because |
| --- | --- |
| Send the version that was read; when the record has moved on, save nothing | The second person would erase the first one's work, with no error ([Google](https://google.aip.dev/154)) |
| Hold that version with the values being edited; a refresh in the background must not move it | A new version with old values passes the check and still erases the change |
| A form that creates something gives it a key when it opens. The same key counts once, and is refused with different contents | A lost answer looks like a failure, so people send again ([Stripe](https://docs.stripe.com/api/idempotent_requests)) |
| Show it as saved only when the server says so; put its answer on screen, then refresh only what the save changed, counts included | Refreshing too much is slow; too little shows old figures |

### Exceptions

| When | Instead |
| --- | --- |
| With no connection, it is the person's own note, task or message | Keep it on the device, show it as waiting, and let them cancel it. Send it once when the connection is back, only while the person who wrote it is signed in ([Android](https://developer.android.com/topic/architecture/data-layer/offline-first)) |
| Only one person can ever edit it, or it is a switch that stands alone | Last one wins |
| It is a tick or a drag that is almost never refused and is easy to put back | Show it at once and put it back on failure. Never for money, approvals, or anything with a version |

## Check

- Open one record twice and save the first. Let the second refresh in the background, then save it: it is refused, and the typed text is still there.
- Send the same new record twice: there is one.
- Cut the connection after sending: the screen doesn't claim that nothing changed.
- Save with the network off, leave the screen, turn it on: a booking isn't sent; the person's own message is, once.
- Press Save twice quickly: it is saved once.
- Write a note offline, sign out, and let someone else sign in: it isn't sent as theirs.
