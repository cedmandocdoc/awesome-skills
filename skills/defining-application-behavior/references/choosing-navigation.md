# Choosing Navigation

## Overview

Use when an app gets its first menu, a new top-level area, or a phone version.

## Guidelines

### Choices

| When | Use | Because |
| --- | --- | --- |
| A phone, up to 5 areas of equal weight | A bottom bar, each icon with its word | Everything is in view and one tap away ([Android](https://developer.android.com/develop/ui/compose/components/navigation-bar)) |
| A wide screen, with more than about 5 areas, areas that will grow, or two levels | A sidebar | A vertical list is quick to scan and has room to grow ([Windows](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics), [NN/g](https://www.nngroup.com/articles/vertical-nav/)) |
| A wide screen, few areas, and content that needs the width (a shop, a public site) | A top bar | Every choice shows, and the page keeps its width ([Windows](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics)) |
| One job from start to end (a checkout, an application) | No menu: steps, or a list of what is left to do | A way out is a way to get lost ([GOV.UK](https://design-system.service.gov.uk/patterns/navigate-a-service/)) |

### Defaults

| Default | Because |
| --- | --- |
| On a wide screen the main menu is always in view, never behind a button | People use a hidden menu about half as often ([NN/g](https://www.nngroup.com/articles/hamburger-menus/)) |
| Every size has the same areas in the same order; only the form changes | People learn the app once ([Android](https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation)) |
| The menu has at most two levels | Below that, people lose track of where they are ([Apple](https://developer.apple.com/design/human-interface-guidelines/sidebars)) |
| The menu only goes places. Search, the account and sign-out each have a fixed spot of their own | An act in the menu surprises, and people look for these where other apps keep them ([Apple](https://developer.apple.com/design/human-interface-guidelines/tab-bars)) |
| An empty area stays in the menu and explains itself | A menu that changes looks broken ([Apple](https://developer.apple.com/design/human-interface-guidelines/tab-bars)) |

### Exceptions

| When | Instead |
| --- | --- |
| More than 5 areas on a phone | Group them into 5. If that fails, show the most used and put the rest behind a button that says "Menu" |
| This person can never use an area | Leave it out |

## Check

- On the narrowest and the widest screen, name every main area without opening anything.
