# Moving Through Statuses

## Overview

Use when a record moves through steps: an order is packed and shipped, a booking confirmed, a ticket solved, a post reviewed.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Write down the statuses and the allowed moves; everything else is refused | Unlisted moves happen by accident |
| Each move is its own act, with its own rule for who may do it | "Edit the status field" lets anyone who can edit approve |
| A move checks the current status in the same step as it writes | Two people can approve and reject at the same moment |
| Say who has it now and what happens next | "Pending" alone leaves people asking |
| Refusing or sending back asks for a reason the other person can read | They have to know what to fix |
| The person approves what they saw; when the facts changed since, show them again | Otherwise they sign for something else |
| Changing what was approved takes the approval back | It was given for something else ([GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)) |
| A status that dates or other records already decide (overdue, expired) is worked out, not stored | A stored one is wrong the day nobody updates it |

### Exceptions

| When | Instead |
| --- | --- |
| The approver is the person who asked, or the one it is for | Refuse, or send it to someone else, as the spec says |
| Something approved is canceled later | Its own move, which also takes back what the approval caused, or is refused |

## Check

- Try every move from every status: only the listed ones work.
- Approve and reject the same record at the same moment: one wins, and the other is told.
- Change the record after the approver opened it: approving shows the change first.
- Edit an approved record: it needs approval again.
