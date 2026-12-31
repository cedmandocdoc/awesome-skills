# Giving Feedback

## Overview

Use when something worked, failed, or is empty, and the person has to know. What shows while data loads is in [loading-data.md](./loading-data.md).

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Every press answers at once, on the thing that was pressed | People press again when nothing happens |
| Put a message where the problem is: at the field, or above the part; across the top only when it touches the whole app | People look where they were working ([Atlassian](https://atlassian.design/foundations/content/designing-messages/)) |
| When the result is already visible, say nothing more; otherwise a short message near the act | A message about the obvious is noise ([Primer](https://primer.style/product/ui-patterns/saving/)) |
| A message that disappears by itself is only for good news with nothing to do, never for an error | People miss it, then wait for nothing ([NN/g](https://www.nngroup.com/articles/indicators-validations-notifications/), [Carbon](https://carbondesignsystem.com/patterns/notification-pattern/)) |
| A dialog only when the person must decide before going on | It stops everything ([Apple](https://developer.apple.com/design/human-interface-guidelines/alerts)) |
| An error says what happened and what to do next, in everyday words, without blame or codes. Cause unknown: say that, don't invent one | "Invalid input" helps nobody ([NN/g](https://www.nngroup.com/articles/error-message-guidelines/)) |
| What failed can be tried again on the spot, without redoing the rest | Most faults pass |
| Loading, nothing yet, nothing matches, failed and offline each look different | Each needs a different next step |
| Empty says why and gives one next step | "Nothing here" leaves people stuck ([NN/g](https://www.nngroup.com/articles/empty-state-interface-design/)) |

### Exceptions

| When | Instead |
| --- | --- |
| The message has a button (Undo) | It stays until dismissed ([Carbon](https://carbondesignsystem.com/patterns/notification-pattern/)) |
| Something big is finished (an order, an application) | A page that says it is done and what comes next, and can be opened again ([GOV.UK](https://design-system.service.gov.uk/patterns/confirmation-pages/)) |

## Check

- Make each read and each act fail once: every message says what to do, sits where you were looking, and is still there a minute later.
