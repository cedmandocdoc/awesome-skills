# Acting On Many Rows

## Overview

Use when one act applies to several records: archive 40 messages, change the price of all matching products, bulk delete.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Say exactly what is included, "3 selected" or "all 240 matching", and act on that set only | "Select all" on page 1 is read as everything |
| Changing a filter or page clears the selection, or keeps showing how many are selected and lets people review them | Someone could delete records they can no longer see |
| Show the effect before a wide act: how many, which, and what is left out and why. Report the same afterwards | A mistake here is multiplied, and "Some items failed" can't be acted on |
| The same rules produce the preview and the save | A preview that disagrees with the result is worse than none |
| Save the whole act at once | A half-finished act leaves nobody sure what happened |
| Each record passes the same checks as when it is changed alone | Bulk must not be a way around a rule |

### Exceptions

| When | Instead |
| --- | --- |
| The rows don't depend on each other | Save the good ones and list the rest |
| It takes longer than a person will wait | Run it as background work over the set fixed at the start |
| The effect is small and plain | Skip the preview |

## Check

- Select rows, change the filter, then act: only records the person was shown or told about are changed.
- Include one record that must be refused: the result names it and says why.
- Change a record between the preview and the save: it is not acted on with old facts.
