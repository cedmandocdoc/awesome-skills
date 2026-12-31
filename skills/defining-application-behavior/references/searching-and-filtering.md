# Searching And Filtering

## Overview

Use when people look for something among many: a search box, filters, a sort order.

## Guidelines

### The flow

1. The person types. The search starts once typing pauses, over the whole list.
2. The old results stay until the new ones are there. An older answer never replaces a newer one.
3. Show how many were found, with every active filter above the results.
4. Nothing found: keep the words, and offer a way on.

### Choices

| When | Use | Because |
| --- | --- | --- |
| They know its name | A search box | Typing it is the shortest way |
| They go by one or two facts (date, category) | One or two menus | More filters are more to read ([Cloudscape](https://cloudscape.design/patterns/general/filter-patterns/)) |
| They combine many facts | A filter panel | Menus in a row don't show what is combined |

### Defaults

| Default | Because |
| --- | --- |
| One main search, always in the same place, covers everything. A search inside one list says what it covers | People expect search to cover it all, and miss a limit ([NN/g](https://www.nngroup.com/articles/scoped-search/)) |
| Search, filters, sort and counts look at the whole list, not only the page shown | Otherwise a match on page 4 isn't found, and the count is wrong |
| Say how many were found, also when it is none | It proves the search ran ([Carbon](https://carbondesignsystem.com/patterns/search-pattern/)) |
| A filter applies at once when people pick one and the answer comes within a second | They see what it does ([NN/g](https://www.nngroup.com/articles/applying-filters/)) |
| Every active filter shows above the results, each removable, with "Clear all". A closed filter panel shows how many are on | People forget filters, or never chose them ([Baymard](https://baymard.com/research-articles/how-to-design-applied-filters)) |
| Changing a search or filter returns to the first page of results | Page 4 of the old results means nothing in the new ones |
| Nothing found: say so plainly, keep the words, and offer real next steps (drop one filter, close matches) | People rarely read or use search tips ([Baymard](https://baymard.com/research-articles/no-results-page)) |
| Small spelling mistakes, accents and word order still find it | The item exists, but looks missing |
| Name the sort in use, and start with the one that fits why people come | An order nobody explains looks random |

### Exceptions

| When | Instead |
| --- | --- |
| People pick several filters together, the answer is slow, or it is a phone | An Apply button ([Carbon](https://carbondesignsystem.com/patterns/filtering/)) |
| A field is hidden from this person | Search, filters, sort and counts treat it as hidden too |
| A filter value is private (a name, an ID number, a health reason) | Keep it out of links and addresses, which end up in history and logs |

## Check

- With the list at its size in 3 years, search for a record that isn't on page 1: it is found, and the count is right.
- Filter until nothing is left: one press brings results back.
- Type quickly, then change your mind: the results match the last thing typed.
