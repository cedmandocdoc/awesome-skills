# Showing Values

## Overview

Use when a screen, file or message shows a date, an amount, a number, a name, or nothing where a value could be.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Each kind of value looks the same everywhere, in the language and region the app chose, not the computer's | The same date would show as 12/5, 05/12 and 5.12 |
| Write the month as a word, with the year: "5 Dec 2026" | 05/12 can be read two ways ([Atlassian](https://atlassian.design/foundations/content/date-time/)) |
| A day (a birthday, a due date) is the same day everywhere. Only a moment is changed to a time zone | December 25 would show as December 24 further west ([W3C](https://www.w3.org/TR/timezone/)) |
| A moment shows in the place's time zone when it belongs to a place (a flight, a table booking), otherwise in the reader's. Name the zone when readers may differ | One moment can be two dates |
| "5 minutes ago" is for recent news. Records show the exact date | People prove things with records ([Cloudscape](https://cloudscape.design/patterns/general/timestamps/)) |
| An amount shows its currency, that currency's decimals, and a minus sign when negative | Yen has no decimals, and red alone isn't seen by everyone |
| Round only what is shown, and work with the exact value. Money to be paid is the exception, per [charging-money.md](./charging-money.md) | Rounding early adds up to a visible error |
| Zero, not filled in, not known, doesn't apply and couldn't load look different. A missing value never shows as 0 or today | A false 0 looks like an answer |
| ID numbers and years get no thousands mark | "Order 1,042" is not what people search for |
| Long text wraps. If it must be cut, the whole text is one press away | There is nothing to point with on a phone |
| Titles, amounts and error messages are never cut | A cut amount is a wrong amount ([Carbon](https://carbondesignsystem.com/patterns/overflow-content/)) |
| Show a name as the person wrote it. Ask for it whole unless the parts are needed | Not everyone has a first and a last name ([W3C](https://www.w3.org/International/questions/qa-personal-names)) |

### Exceptions

| When | Instead |
| --- | --- |
| A chart or summary card | A shortened number (1.2M), with the exact one on request |
| A file for another program | 2026-12-05 and plain numbers |

## Check

- Set the computer to another region and time zone: birthdays, due dates and formats don't change.
- Show a record with every optional value missing: no 0, "NaN", today or 1970.
- Put in a 60-letter name and an amount in the billions on a phone: nothing is lost.
