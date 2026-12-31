# Asking Permission

## Overview

Use when the app wants location, camera, contacts, notices, or consent.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Ask when the person starts what needs it, not when the app opens | The reason is then plain ([NN/g](https://www.nngroup.com/articles/permission-requests/)) |
| One request at a time, only for what this feature needs | Five in a row tire people out |
| Say what the person gets, not what the app wants | A reason makes people more likely to agree ([NN/g](https://www.nngroup.com/articles/permission-requests/)) |
| After a no, the rest still works. Where it is needed, say why and link to the setting | People forget they refused, and the device may not ask again ([NN/g](https://www.nngroup.com/articles/permission-requests/)) |
| Yes and no are equally easy to press | Tricked consent isn't consent |

### Exceptions

| When | Instead |
| --- | --- |
| The app can do nothing without it (location in a navigation app) | Ask at the start, with the reason ([Apple](https://developer.apple.com/design/human-interface-guidelines/privacy)) |
| It is for notices | Ask after something worth following: an order, a booking ([web.dev](https://web.dev/articles/push-notifications-permissions-ux)) |

## Check

- Refuse everything: the main job can still be done, or the app says exactly what is missing.
