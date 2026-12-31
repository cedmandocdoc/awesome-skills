# Loading Data

## Overview

Use whenever a screen shows something that has to be fetched: when it loads, what shows while people wait, what shows when it fails, and how it stays up to date.

## Guidelines

### The flow

1. **Start.** The page opens, and all its visible parts start loading at once, the main part first.
2. **Wait.** Under 1 second, show nothing extra. After that, show that it is loading.
3. **Show it.** What is already on the screen doesn't jump. Nothing there → say so and offer the first step, but only once loading has finished.
4. **Or it failed.** The connection or the server failed → quietly try once or twice more, with a short wait. Still failing, or a reason that won't pass → show the message for that kind.
5. **Keep it fresh.** Load again when the person returns. When that fails, keep the old data and say how old it is.

### Choices

While people wait ([NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/), [outlines](https://www.nngroup.com/articles/skeleton-screens/)):

| When | Use | Because |
| --- | --- | --- |
| Up to about 1 second | No loading sign | A flash annoys more than the wait |
| About 1 to 10 seconds | A spinner for one part, an outline of the content for a page | Silence looks broken |
| Longer | How far along it is, and a way to stop | A spinner without an end looks stuck |

When it failed ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html)):

| Kind | Try again by itself | Show |
| --- | --- | --- |
| No connection | Yes, and again when it is back | "No connection", and "Try again" |
| The server is busy or broken | Yes, once or twice | That something went wrong on our side, "Try again", and a reference the team can find |
| It doesn't exist, or isn't open to this person | No | One message for both, and a way back |
| The session ended | No | Sign-in, over the page |
| What was asked for is wrong | No | What to change |

### Defaults

| Default | Because |
| --- | --- |
| Try again only what may pass by itself, a few times and not at once | Repeating the rest makes people wait for nothing, and a busy server gets busier ([Microsoft](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)) |
| Every visible part starts from what is known when the page opens | Reads in a row add up; reads together cost only the slowest |
| Leave the room for what is still coming | People press the wrong thing when the page jumps ([web.dev](https://web.dev/articles/vitals)) |
| Parts further down load when the person gets near them | Most people never get there ([web.dev](https://web.dev/articles/browser-level-image-lazy-loading)) |
| Load the next page ahead only when it is very likely, such as checkout from the cart | It costs data on every guess ([web.dev](https://web.dev/articles/link-prefetch)) |
| While content refreshes or moves to the next page, keep what is shown | A brief fault must not take away what someone is reading |
| Refresh when the person returns to the screen. On a phone, a list can also be pulled down | That is when they look at it |
| Never replace what someone is typing; say that newer data exists | Losing typed work is worse than seeing old data |
| New rows don't push the list around under someone's finger; say "3 new" and let them bring them in | They would press the wrong row |
| Promise "always up to date" only where the work needs it, and stop checking while the screen is hidden | Reading everything every few seconds costs the most and shows the least |

### Exceptions

| When | Instead |
| --- | --- |
| Nobody else can change it | Refresh only after the person's own save |
| Seconds matter, or many people wait on the same thing (a shared queue, a driver on the way) | The server tells the screens that something changed, and they read it as usual |
| The account, company or person being viewed changes | Clear the old content at once |

## Check

- Slow the connection down: no screen says it is empty while it still loads.
- Turn the connection off and open a page: it says so, instead of loading without end.
- Make each kind of failure happen: each shows its own message, and only the first two are tried again.
- Make a refresh fail: the content stays, and the screen says how old it is.
- Change a record elsewhere, then return to the screen: it shows the change. Do it while someone types: their text stays.
