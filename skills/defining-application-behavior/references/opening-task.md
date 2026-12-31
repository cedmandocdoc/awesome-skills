# Opening Task

## Overview

Use when a button leads to something the person fills in, reads or decides.

## Guidelines

### Choices

| When | Use | Because |
| --- | --- | --- |
| One value that stands alone (a title, a quantity) | Change it in place | Going elsewhere costs more than the change ([Cloudscape](https://cloudscape.design/patterns/resource-management/edit/)) |
| A short question that must be answered before going on | A dialog | It is over in seconds, and the page waits ([NN/g](https://www.nngroup.com/articles/modal-nonmodal-dialog/)) |
| The person must see or use the page behind it | A side panel that leaves the page usable | A dialog covers what they need ([Carbon](https://carbondesignsystem.com/patterns/dialog-pattern/)) |
| Several fields, a long read, or anything worth a link | Its own page | It survives a reload, and Back works ([Cloudscape](https://cloudscape.design/patterns/resource-management/create/)) |
| Rare and unfamiliar, later questions depend on earlier answers, or more than about 15 fields | Steps | Each person sees only what applies ([NN/g](https://www.nngroup.com/articles/wizards/)) |

### Defaults

| Default | Because |
| --- | --- |
| A dialog opens only because the person pressed something, and never opens another | Unexpected ones are closed unread ([Carbon](https://carbondesignsystem.com/patterns/dialog-pattern/)) |
| A dialog or panel closes by a visible button, Back and Escape, and none of them silently drops typed work | People can't tell "close" from "cancel" ([NN/g](https://www.nngroup.com/articles/cancel-vs-close/)) |

### Exceptions

| When | Instead |
| --- | --- |
| It can't be changed afterwards (a transfer, a submitted application) | Show all the answers for review before the last press ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)) |
| The session is ending, or closing would lose typed work | It may open by itself, or ask inside the same dialog |
| The same people do it every day | One page, not steps ([NN/g](https://www.nngroup.com/articles/wizards/)) |
| A narrow screen | A panel becomes a full screen with a close button; a bottom sheet only for a short task ([NN/g](https://www.nngroup.com/articles/bottom-sheet/)) |

## Check

- Half-fill it, then leave by every way out: nothing typed is lost without a question.
