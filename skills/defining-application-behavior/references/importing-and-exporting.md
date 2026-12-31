# Importing And Exporting

## Overview

Use when many records come in from a file, or a list is taken out as one: contacts, products, bank payments, notes.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Import in steps: upload, match columns, review, confirm | People need to see it before it counts |
| The review says how many rows the file has, how many were read, and which records are new, changed or the same | Overwriting is the usual surprise, and lost rows are the next |
| Rows are matched by a column that is never shared, named in the review; the same file twice adds nothing | Two contacts can share a name, and people aren't sure the first try worked |
| Show how dates, numbers and codes were read | 05/12 has two readings, and a code can lose its first zero |
| Nothing is saved until they confirm, and then all at once | Half an import is worse than none |
| Show every error with its row, its column and how to fix it | "Import failed" means starting over |
| Imported records pass the same checks as typed ones | Otherwise bad data gets in this way |
| Offer a sample file with the right columns | People build theirs from it |
| An export holds everything that matches the filters, not just the page shown, and says how many | People take the file as complete |
| An export follows the same access rules as the screen, and is recorded when the data is personal | It leaves the app's control |
| In an export, text that a spreadsheet would run as a formula is made harmless; numbers stay numbers | A cell can carry an attack ([OWASP](https://owasp.org/www-community/attacks/CSV_Injection)) |

### Exceptions

| When | Instead |
| --- | --- |
| A cell is empty and the record has a value | Keep the value; clearing is a separate choice |
| The rows don't depend on each other | Offer to save the good ones and return the rest as a file |
| There are thousands of rows | Do it as background work, still all or nothing, with a result or a file to come back to |

## Check

- Import a file with one bad row: nothing is saved, and the row and reason show.
- Import the same good file twice: the second changes nothing.
- Export a filtered list of three pages: every page is in it, and no hidden field is.
