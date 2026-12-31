# Calling Outside Services

## Overview

Use when the app calls a service it doesn't own (payments, email, maps), receives calls from one, or when one act needs several steps in different places.

## Guidelines

### Defaults

| Default | Because |
| --- | --- |
| Save first, together with a note of what must be sent; send it afterwards from that note | A crash in between must not lose the message, or send one for a save that failed |
| Every call has a time limit | Their slow day must not become yours ([Amazon](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)) |
| No answer isn't a failure: repeat it with the same key, or ask what happened, before trying another way | The payment may have gone through ([Stripe](https://docs.stripe.com/error-low-level)) |
| Try again only what is safe to repeat, or carries a key they recognize | A repeated payment is a second payment ([Stripe](https://docs.stripe.com/api/idempotent_requests)) |
| When they are down, the rest of the app still works and says what is delayed | Most screens don't need them |
| Keep their id for everything you create there | It is the only way to match the two later |
| For money and access, compare your records with theirs regularly | Sooner or later one call is lost |
| A call from them is checked for its sender, stored by its id, and answered at once. Work that takes long follows afterwards | They resend when the answer is slow, and in any order ([Stripe](https://docs.stripe.com/webhooks)) |
| Anything open to the public or costly per use has a limit per person and per address | Someone will send ten thousand |
| A test copy never writes to real people or charges real cards | One mistake reaches every customer |

### Several steps that belong together

For an act that can't be saved in one go, such as paying, booking and sending a ticket ([Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)):

1. Check everything first. Do what can be undone first, and what can't be undone last.
2. Write down each step when it is finished, so the work can continue where it stopped.
3. A step fails → try it again. Doing a step twice gives the same result as once.
4. It can't succeed → undo the earlier steps, such as giving the money back. When there is another good way, such as another time slot, the person chooses.
5. Undoing fails too → someone on the team is told.

### Exceptions

| When | Instead |
| --- | --- |
| The person is waiting for the answer (a card payment, a sign-in code) | Note what is about to be sent, call at once with a short limit, and give a clear next step when it fails |
| Losing the message is harmless | Send it after saving, with no note |

## Check

- Switch the service off: people can still work, and what was waiting goes out when it returns.
- Deliver the same incoming call twice, and two calls in the wrong order: the result is right.
- Fail right after saving: the message still goes out, and where they recognize the key, it counts once.
- Stop the app after each step of a several-step act, then start it again: the act is finished or undone, never left halfway.
