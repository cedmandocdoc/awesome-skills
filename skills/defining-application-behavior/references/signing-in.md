# Signing In

## Overview

Use when people create an account, sign in, sign out, or recover access.

## Guidelines

### The flow

1. Someone opens a page that needs an account → ask them to sign in, and remember the page.
2. They sign in → open that page, only if it is inside the app.
3. The session ends while they work → ask over the page, then carry on with everything still there.
4. They sign out → end the session on the server, clear what the device kept, and close the other open tabs.

### Defaults

| Default | Because |
| --- | --- |
| Ask for an account only when something needs one, and say what it is for | People leave when they must sign up before seeing anything ([NN/g](https://www.nngroup.com/articles/login-walls/)) |
| After signing in, and after any step that must come first (a profile), open the page that was asked for, only if it is inside the app | A link that sends people to another site can be a trap |
| Someone already signed in never sees the sign-in page, not even for a moment while the app checks | It looks as if they were signed out |
| If a different person signs in, start clean | They must not see the first person's work |
| Before signing someone out for being idle, warn them and let them stay with one press | They may be reading, or slow to type ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)) |
| Sign-out is easy to reach on every page, and leaves nothing behind | On a shared computer, the next person sees whatever is left |
| "Wrong email" and "wrong password" get the same answer. So does "forgot password", whether or not the account exists | Otherwise anyone can find out who has an account ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)) |
| A code or reset link works once, soon stops working, and says how long it lasts. Offer to send another | Emails arrive late, and old ones stay in the inbox ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html)) |
| After a password change, end the other sessions and tell the person by email | Someone else may have got in |
| Passwords and codes can be pasted, filled in by a password manager, and shown on request. A code is one field | Blocking managers leads to weaker passwords ([NIST](https://pages.nist.gov/800-63-4/sp800-63b.html)) |
| A password has at least 15 characters, or 8 when there is a second step. No forced mixtures of symbols, and no regular changes | Length protects; mixtures and changes lead to weaker passwords ([NIST](https://pages.nist.gov/800-63-4/sp800-63b.html)) |
| Repeated failures slow the next try and say when to try again | A permanent lock lets anyone lock someone out |
| An account can be deleted from inside the app, and the app says what will be erased and when | People shouldn't have to write in to leave ([Apple](https://developer.apple.com/design/human-interface-guidelines/managing-accounts)) |

### Exceptions

| When | Instead |
| --- | --- |
| The screen shows private data and the person was signed out for being idle | Cover the page completely while asking |
| The person pressed Sign out | No return page, no kept work. Ask first if something is unsaved |
| Accounts are created by an administrator | "Ask your administrator" is fine; still don't confirm that an account exists |
| Creating an account with an email already in use | Same message on screen; the email says "you already have an account" |

## Check

- Open a deep link while signed out and sign in: that page opens. With a return address on another site, the app's home opens.
- Fill half a form, end the session on the server, save, sign in again: the text is there. As someone else: it isn't.
- Sign out in one of two tabs: the other shows nothing private, also after Back.
- Try an email that exists and one that doesn't: same words, about the same time.
