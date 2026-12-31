# Handling Files

## Overview

Use when people add or open files: attachments, photos, documents, generated papers.

## Guidelines

### The flow

1. Say which types and sizes are allowed, before people choose.
2. Show the progress. A failed upload can be tried again without redoing the form.
3. The server checks the type and size again, and stores the file as private.
4. The form is saved → the file belongs to that record. The form is left → the file is cleaned up.

### Defaults

| Default | Because |
| --- | --- |
| Files are private unless the spec says otherwise | A guessed or shared link must not open someone's papers |
| Opening a file checks access at that moment, through a link that soon stops working | Links are copied and forwarded |
| An uploaded file is never run, or shown as a page of the app | It could act as the person who opens it ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)) |
| Keep the person's file name for show, and store it under a name of your own | Names repeat, and can carry harmful text ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)) |
| A file belongs to a record, and follows its access and its removal | A file on its own has no owner |

### Exceptions

| When | Instead |
| --- | --- |
| The files are large, or the connection is poor | An upload that continues where it stopped |
| They come from people you don't know | Scan them before anyone opens them |
| Others will see the photo | Remove hidden details, such as where it was taken |
| The content is meant for the public | A public link that lasts |

## Check

- Copy a file's link and open it as someone without access: it doesn't open.
- Take someone's access away: their old link stops within the time you allow.
- Upload a wrong type with a renamed ending: it is refused.
- Leave the form after uploading: the file is gone after the cleaning time.
