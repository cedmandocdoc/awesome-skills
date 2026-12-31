# Composing Page

## Overview

Use when building a page: which parts it has, which shape it takes, and how the parts are arranged so that a person sees at once what matters.

## Guidelines

### Choices

Pick by what people do on the page:

| When | Use | Because |
| --- | --- | --- |
| They go through many items one after another (mail, support tickets) | The list beside the open item; on a phone, one at a time | Going back to the list after each item doubles the work ([Android](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts), [Apple](https://developer.apple.com/design/human-interface-guidelines/split-views)) |
| Side content means nothing without the main content (comments, related products) | A side pane, about a third of the width; below the main content on a phone | Both are read together ([Android](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)) |
| There are a few groups they don't need to see together | Tabs with short names | Each group stays short ([NN/g](https://www.nngroup.com/articles/tabs-used-right/)) |
| They compare across the groups, or everything about one thing fits | One page with headings, no tabs | With tabs they must remember what the other one said ([Cloudscape](https://cloudscape.design/patterns/resource-management/details/)) |
| They watch several things at once, and none is the main job | A dashboard. Not as the home page by habit: open the app on its main job | A dashboard is one more step before the work |

### Defaults

| Default | Because |
| --- | --- |
| Name the page's one main job, and put it first at every width | It settles what loads first and whose place is kept |
| Each part loads, fails and retries by itself | One broken part must not hide the others |
| A closed tab or panel reads nothing until it opens | Most visits never open it |
| An open record is read by its own id, not taken from the list | A link may point at a record that isn't on the page shown |
| A supporting list shows the newest few and "View all" | It helps the main job; it isn't one |
| A Save button says what it saves, and saves only that | People leave believing everything was saved |
| When the main record fails to load, is missing, or is closed to the person, the whole page says so once | Six separate errors explain nothing |

### Arranging the parts

| Default | Because |
| --- | --- |
| One main button per screen, dialog or panel. The others look quieter | Two main buttons leave people guessing what to do next ([GOV.UK](https://design-system.service.gov.uk/components/button/), [Carbon](https://carbondesignsystem.com/components/button/usage/)) |
| The most important thing comes first, and stands out by size or contrast. At most two things are big | When everything stands out, nothing does ([NN/g](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), [Apple](https://developer.apple.com/design/human-interface-guidelines/layout)) |
| Related things sit close together, with more space between groups. A heading is closer to its own content than to what is above it | People read what is close as one group ([NN/g](https://www.nngroup.com/articles/gestalt-proximity/)) |
| Things line up, and an indent means "belongs to the one above" | The eye follows an edge ([Apple](https://developer.apple.com/design/human-interface-guidelines/layout)) |
| The same thing looks and works the same on every screen, and as people know it from other apps | They learn it once ([NN/g](https://www.nngroup.com/articles/consistency-and-standards/)) |
| Show what the main job needs. The rest is one press away | Everything extra competes with what matters ([NN/g](https://www.nngroup.com/articles/progressive-disclosure/)) |
| A line of text has at most about 75 characters | Longer lines are hard to read ([GOV.UK](https://design-system.service.gov.uk/styles/layout/)) |

### Exceptions

| When | Instead |
| --- | --- |
| Two parts must agree, or change together (a total and its lines) | One read, or one save, for both |
| All parts are small, cheap and always shown | One read for the page |
| There is no main job (a dashboard, two equal lists) | Treat each as its own part, and keep each one's place separately |

## Check

- Say in one sentence what people do on this page: the shape chosen is the one in that row.
- Make one part's read fail: the others still show and work.
- Open a link to a record that isn't on the first page of its list: that record opens.
- Look at the screen for a second, then look away: you can name its main thing and its main button.
