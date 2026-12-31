# Dating And Settling Records

## Overview

Use when the past must stay true: an order keeps the price paid, a new price starts on a date, and an issued invoice never changes.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Keep each value with the date it starts; the value on a date is the latest one started by then | Changing it in place rewrites the past ([Fowler](https://martinfowler.com/eaaDev/Effectivity.html)) |
| A day is kept as a day, with no time; a moment becomes a day in the time zone the record belongs to | The server's midnight is another day elsewhere |
| A calculation over a period uses the value of each day in it | The price may change halfway |
| Show what is in force now, what is coming, and what came before | "Current" alone hides a change already planned |
| A change says whether it starts on a date or was always so | A new price and a corrected mistake affect the past differently |
| A correction keeps the old value, marked as replaced, so one value is in force on each day | Two answers for one day can't both be right, and someone will ask why the old result differed |
| When a result becomes final (paid, approved, issued), keep every input, rule and figure it used, in a form that can't change | Later changes to a name or a price must not alter it |
| A settled record is never edited; a mistake is fixed with a new record that points at the old one | People have already relied on it, and both sides can see what changed and why ([Fowler](https://martinfowler.com/eaaDev/ReversalAdjustment.html)) |
| A correction to the past lists the settled results it would have changed, and changes none by itself | Someone has to decide what to do about each |
| An old record still opens, and reads the same, after the app changes | It outlives the screens that made it |

### Exceptions

| When | Instead |
| --- | --- |
| Only the current value ever matters | Keep one value, with history if anyone will ask |
| Nothing was built on the value yet | Just edit it |
| It is a draft or an estimate | Work it out when it is read |
| The value can stop with nothing after it (a subscription, a contract) | Give it an end date |
| Personal data in it must be erased | Erase that, and leave the rest as it was |

## Check

- Settle a result, then change every input it used: it shows the same figures and names.
- Ask for the value on a date before, on and after a change: each is right.
- Correct a past value: the settled result stays, and the difference can be found.
