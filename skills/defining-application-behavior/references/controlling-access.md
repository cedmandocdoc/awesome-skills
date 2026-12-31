# Controlling Access

## Overview

Use when people differ in what they may see or do: roles, teams, several companies in one app, private fields, sharing by link.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| One list says who may see and do what; the screens and the server both follow it | The same rule written twice drifts apart |
| Whatever the list doesn't mention is refused, new screens and fields included | What was forgotten must not be open ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)) |
| The server refuses; the screen only helps | A screen can be bypassed ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)) |
| Hide an act the person can never do | It is noise to them |
| A private field is hidden everywhere it could show: lists, search, counts, exports, emails, history, errors | One forgotten place gives it away |
| "Doesn't exist" and "not yours" look the same | The difference tells an outsider that it exists |
| Nobody can give access they don't have, or raise their own | One helper account would open everything |
| Removing someone, or lowering their role, takes effect on their next act | They may still have the app open |
| At least one owner always remains | Nobody could let anyone back in |
| An invitation works once, expires, and can be taken back | It may sit in the wrong inbox |
| With several companies or teams in one app, the current one is always visible, each act goes to the one on that screen, and nothing from another shows after switching | People act on the wrong one's data |

### Sharing by link

| Default | Because |
| --- | --- |
| Say who can open it and what they can do, in one sentence, before it is shared: "Anyone with the link can view" | A link is passed on without a second look |
| Start with the least: named people, view only. Wider is a choice | Opening it up is easy; taking a copy back isn't possible |
| The owner sees that it is shared and with whom, and can stop it; the old link then opens nothing | People forget what they shared |

### Exceptions

| When | Instead |
| --- | --- |
| Access depends on a relation (the seller of this item, their own record) | Check the relation, not the role |
| The person knows it exists, or can ask for it | Show it as closed to them, with the reason and who can give access |
| A whole kind of record is private | Keep it apart rather than hiding its fields one by one |
| The act is risky (changing a sign-in or where money is paid, exporting everyone, giving access) | Prove who they are again, and tell the person affected, at the old address too |

## Check

- As each role, and as another company, try to read and do everything, past the screen too: only the listed things work.
- Search, sort, filter and export by a private field as someone who can't see it: nothing reveals it.
- Remove a person who has the app open: their next act is refused.
- Stop sharing, then open the old link signed out: it shows nothing.
