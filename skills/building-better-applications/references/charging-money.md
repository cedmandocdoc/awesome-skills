# Charging Money

## Overview

Use when the app shows a price to pay, takes a payment, gives a refund, or renews a subscription.

## Guidelines

### The flow

Paying for something that can run out:

1. Hold it, per [reserving-limited-things.md](./reserving-limited-things.md).
2. Show the full amount and what it is made of.
3. The person presses Pay. A second press does nothing.
4. **Paid** → turn the hold into a booking, and show a page that says it is done.
5. **Refused** → keep the hold and everything typed, and let them try another way.
6. **No answer** → say so, ask the payment service what happened, and never charge again to find out.
7. **Paid, but the booking failed** → try the booking again. If it can't be done, give the money back and say so.

### Defaults

| Default | Because |
| --- | --- |
| An amount is kept exactly, with its currency | Approximate numbers lose cents, and 10 yen is not 10 dollars ([Fowler](https://martinfowler.com/eaaCatalog/money.html)) |
| Round at one stated step, so the lines shown add up to the total | Someone will add them up by hand; 100 split three ways gives 33.33 three times, and that is 99.99 |
| Before the person commits, show the full amount and what it is made of (delivery, fees, tax), and charge exactly that | A surprise at the end is a dispute ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)) |
| A refund is its own entry, never more than what is left to give back | The payment must still explain what happened |
| Something that renews says the amount, how often, that it goes on until canceled, and how to cancel, before the first payment | People find out from their bank otherwise |

### Exceptions

| When | Instead |
| --- | --- |
| A wrong amount was recorded | Post the opposite entry, then the right one ([Fowler](https://martinfowler.com/eaaDev/ReversalAdjustment.html)) |
| It starts free, then costs money | Say the day of the first charge and the amount |
| The price changed since the person saw it | Show the new one, and let them decide again |

## Check

- Add up the lines by hand: they equal the total, and the total equals the charge.
- Refund half, then try to refund the whole: it is refused, with the amount left.
- Read the last screen before paying: nothing is charged that it doesn't show.
