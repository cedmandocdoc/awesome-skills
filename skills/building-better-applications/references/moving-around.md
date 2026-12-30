# Moving Around

## Overview

Use when adding a page, a link, or a step from one screen to another.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| A new page starts at its top, and the keyboard and screen reader start at its content | Otherwise a screen reader stays silent ([user tests](https://www.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing/)) |
| Changing something on a page (a filter, a tab, a search) doesn't move the person | Someone typing would lose their place |
| Coming back restores the page as it was left: the place, the open tab, the search, the filters and the sort | People go to and fro between a list and its records |
| Back undoes what looks like one step: it closes what opened over the page, or undoes a chosen filter, sort or page. Typed text adds no steps | People judge by what they see ([Baymard](https://baymard.com/blog/back-button-expectations)) |
| When a dialog closes, focus returns to what opened it | Otherwise a keyboard user starts again from the top |
| Every page and record has its own address, which opens the same page, tab and filters again | People reload, send links and keep bookmarks |
| An address that leads nowhere gives one clear message and a way on | Links outlive the pages they point to |
| The title says what the page is, most specific part first ("Order 1042, Orders") | It names the tab and is read out first ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)) |
| Something that goes somewhere is a link; something that does something is a button | People open links in new tabs and copy them |
| Links open in the same tab | A new tab breaks Back |
| The menu marks where you are, and a deep page links to the page above it | People arrive from links too |
| After a form is sent, Back doesn't open the filled form again | They would send it twice |

### Exceptions

| When | Instead |
| --- | --- |
| The page is needed to finish another task (help beside a long form) | Open a new tab, and say so |
| A phone app with a bottom bar | Each area keeps its own place. A link from outside the app opens the exact screen, with a way up |
| The address would show something private | Keep it out |

## Check

- Open a page from a link with the keyboard only: the next Tab goes to its content.
- Scroll down a list, open a record, go back: same place.
- Type "abc" in a search: all three letters arrive.
- Open a panel and press Back: it closes and the page stays.
- Paste any page's address into a new window: the same page, or one clear message.
