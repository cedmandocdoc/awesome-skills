# Reserving Limited Things

## Overview

Use when people take from something that runs out: the last seat, a time slot, stock, course places, store credit, points.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Checking there is enough, after what is already held, and taking it are one step | Two people can otherwise both take the last one |
| A hold always ends: used, given back, or run out | An abandoned cart would keep it forever ([Stripe](https://docs.stripe.com/payments/checkout/managing-limited-inventory)) |
| Show how long a hold lasts, warn before it ends, and let the person extend it unless others are waiting for it | Some people need more time to pay ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)) |
| Show what is held apart from what is left | People plan with the number they see |
| Refuse with the amount left, or the nearest free slot | "Not enough" doesn't say what to do |
| Say whether it may go below zero | Overbooking should be a decision, not an accident |
| A balance is the sum of its entries, each saying why, when and what caused it | The first question is always "where did my 3 credits go?" |

### Exceptions

| When | Instead |
| --- | --- |
| The payment arrives after the hold ended | Take the place again if it is still free. Otherwise give the money back, and say so |
| A balance is wrong | Add an opposite entry that says why. Never type over the number |

## Check

- Take the last one twice at the same moment: one succeeds, and the other is told what is left.
- Start a booking and walk away: the place is free again when the hold ends.
- Add up the entries by hand: they equal the balance shown.
- Cancel: the balance is back, and both entries show.
