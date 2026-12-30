# Managing Settings

## Overview

Use when people can change how the app behaves: preferences, options for a shop or team, a rule that applies to some records.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Every setting starts with a safe value that works for most people | People open settings only when something is wrong ([Apple](https://developer.apple.com/design/human-interface-guidelines/settings)) |
| Offer few. When everyone would choose the same, decide it | Each setting makes the others harder to find |
| A choice about one screen (sort order, shown columns) sits on that screen; settings hold what rarely changes | People see the result where they make the choice ([Apple](https://developer.apple.com/design/human-interface-guidelines/settings)) |
| Follow what the device already says (light or dark, text size, less movement) | Asking again looks as if the device's setting doesn't count |
| Say what it does and what will change, in the words of the result | A setting's name rarely explains its effect |
| The server checks a setting as strictly as any record | A bad one breaks every screen that reads it |

### Exceptions

| When | Instead |
| --- | --- |
| Results are worked out from it (a tax rate, a delivery fee) | Give it a start date; changing it must not rewrite the past |
| It is switched off with work unfinished (bookings still open) | Say what happens to that work, and keep what was recorded |
| The choice is risky but sometimes needed | Offer it with a plain warning |

## Check

- Set nothing up: the app works.
- Change a setting: results already settled stay the same.
