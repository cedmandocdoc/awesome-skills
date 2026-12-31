# Showing Feed

## Overview

Use when people read a stream: a conversation, posts, comments, activity.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Endless loading only when people browse without a goal; otherwise "Load more" or pages | In an endless stream they can't find, compare or reach the end ([NN/g](https://www.nngroup.com/articles/infinite-scrolling-tips/)) |
| A conversation reads oldest to newest and opens at the first unread | People need to know what they missed |
| A feed names its order (newest, or picked for you) | Otherwise a missing post looks like a fault |
| The person's own message shows at once as sending, then as sent, or as failed with "Try again" | An unsent message that looks sent is the worst result |
| Everything can be reached by keyboard, including what follows the feed. New messages are announced | Endless items trap keyboard users ([W3C](https://www.w3.org/WAI/ARIA/apg/patterns/feed/)) |

### Exceptions

| When | Instead |
| --- | --- |
| The person is already at the newest message | New ones come in and the view follows |
| Others replied to something since removed | Leave a mark in its place |

## Check

- Scroll far, open an item, and go back while new ones arrive: you are at the same item.
- Cut the connection and send a message: it never looks sent.
