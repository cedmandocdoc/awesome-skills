# Showing List

## Overview

Use when a screen, or part of one, shows several things of one kind: products, orders, contacts, search results.

## Guidelines

### Choices

| When | Use | Because |
| --- | --- | --- |
| People compare the same facts across about 9 or more items | A table | The eye can line facts up; on cards it can't ([Cloudscape](https://cloudscape.design/patterns/resource-management/view/)) |
| People look for one item by its name or text | A plain list | More fit on the screen, and they scan faster ([NN/g](https://www.nngroup.com/articles/cards-component/)) |
| Pictures decide, or items have different facts, and people browse | Cards | A table leaves no room for either ([NN/g](https://www.nngroup.com/articles/cards-component/)) |

### Defaults

| Default | Because |
| --- | --- |
| If the list keeps growing, the server sends one page at a time, 50 rows | The screen costs the same in year 3 as on day 1 |
| Rows that arrive or leave while someone pages never repeat or vanish | People act on every row they see |
| Counts and totals cover every matching row, and say so | People take the number shown as the whole answer |
| Show "1–50 of 212" with previous and next | People need to know where they are and how much is left |
| On a narrow screen a table row becomes a short card with 2 or 3 facts | A wide table can't be read there |

### Exceptions

| When | Instead |
| --- | --- |
| Something you can name keeps it to about 100 rows or fewer | Read it whole, with no pager |
| People look for it by time (payments by year) | One period at a time, searched within that period and labeled so. Unfinished work shows from every period |
| It is a phone list, or people browse products or pictures | "Load more", keeping the rows already loaded |
| Comparing across rows is the job, on a narrow screen | Scroll sideways with the first column fixed |

## Check

- Fill the list to its size in 3 years: one page is sent, and the count is right.
- Open a row on page 2 and come back: same page, same filters.
