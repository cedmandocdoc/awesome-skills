# Filling Forms

## Overview

Use when a person types or chooses more than one value and sends it.

## Guidelines

### The flow

1. The person fills it in. Nothing complains while they type for the first time.
2. They press Send. The form checks everything.
3. Something is wrong → go to the first wrong field, with every value still there. Each error clears as it is corrected.
4. Everything is right → save, per [saving-changes.md](./saving-changes.md). The server checks again.
5. It worked → show the result, and Back doesn't open the filled form again.

### Defaults

| Default | Because |
| --- | --- |
| Show errors when the person sends the form. After that, recheck a field as it is corrected and clear its error at once | An error while still typing feels like being told off ([GOV.UK](https://design-system.service.gov.uk/patterns/validation/)) |
| Keep the Send button usable; pressing it shows what is missing | A gray button doesn't say why |
| Put the message at the field, tied to it for screen readers, and say how to fix it | People should see it while they fix it ([NN/g](https://www.nngroup.com/articles/errors-forms-design-guidelines/)) |
| Mark required fields, and write "optional" on the others | With only the optional ones marked, about a third of people miss a required one ([Baymard](https://baymard.com/blog/required-optional-form-fields)) |
| The label stays visible above the field; sample text never replaces it | It disappears once typing starts |
| Accept what people naturally type or paste (spaces, dashes) and tidy it up | They can't see an extra space |
| Each field gets the right keyboard, autofill and size, and Enter sends the form. ID and card numbers are text | Number boxes can change the value on scrolling and round long numbers |
| Never ask twice for something given in the same task | People make mistakes copying their own answers ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)) |
| Leaving with changed values asks first, by every way out: a link, Back, closing the tab, closing the dialog | Closing a dialog loses the text just as surely ([Cloudscape](https://cloudscape.design/patterns/general/unsaved-changes/)) |
| Work that takes more than a few minutes, or is done on a phone, is kept as a draft and says when it was kept | A phone can close the app without asking |
| The server checks everything again, and its answer shows at the field it concerns, or above the form when it concerns none | A screen can be bypassed |

### Exceptions

| When | Instead |
| --- | --- |
| The rules are hard to guess (a new password, a character limit) | Show them, and check while typing |
| The form is long, or many fields have strict formats | Check a field on leaving it, only if something was typed |
| It is longer than one screen and has several errors | Also list them at the top, each linking to its field |
| It has steps | Name each one and say "2 of 4". Focus moves to the new step's heading. Back keeps everything. Show all the answers before the last send |
| Sign-in, or a form with one field | Don't mark required fields |
| Leaving loses nothing: nothing changed, it was just saved, or a draft is kept | Don't ask |
| The draft would hold something secret (a password, a card number) | Leave that part out |

## Check

- Send it empty: each message shows at its field, you land on the first, and correcting it clears it.
- Type, then leave by each way out: each asks. Put the text back as it was, or save: none asks.
- Paste a value with spaces around it: accepted.
- Go back a step, then forward: every answer is still there.
