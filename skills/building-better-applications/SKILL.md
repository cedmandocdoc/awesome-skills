---
name: building-better-applications
id: 4e63dfa8-3a62-4a1e-b85c-224dcee42d5e
description: Makes every application work well, on the screen and behind it, by giving a proven pattern for each common situation that the requirements and the design leave open, on any stack and without code. Covers loading, showing and refreshing data, errors, retries and empty screens, opening the app, page layout, navigation, dialogs, lists, search, dashboards, calendars, chat and comments, forms, saving, deleting and undo, labels, sign-in, access and sharing, settings, approvals, payments, refunds, bookings, notices, history, background work, files, imports, first use, and accessibility. Use when specifying, designing, building, or reviewing how any screen, action, or process of an application should work.
metadata:
  version: "1.0.0"
---

# Building Better Applications

- **Definition:** makes every application work well, on the screen and behind it, by giving a proven pattern for each common situation that the requirements and the design leave open.
- **In scope:** how data is loaded, shown, saved and kept up to date, and what happens when something fails. How screens are arranged and connected. Forms, search, sign-in, access, payments, notices, files, long and scheduled work, first use and help, and accessibility.
- **Out of scope:** the app's own rules (the requirements decide), colors and brand style (the design decides), code, libraries and folders (the skills for the stack decide), and how it is tested.
- **Already decided:** it suits any kind of app and any stack, and holds no code. The requirements win first, then the design, then these patterns. Accessibility and protecting people's data hold on every screen. Setting one aside takes a warning first, then the user's decision.

## Workflow

1. **Contract** — read [pattern-contract.md](references/pattern-contract.md).
2. **Split** — divide the request into parts by asking the questions below, against the requirements as well as the request. For a change to an existing screen, take only the parts that change.
3. **Recipe** — match every **Recipes** row that fits a part; open every file in its Read column.

| Ask | Rows to look at |
| --- | --- |
| Is it new, or reached by a link? | New screen, main navigation, links and Back, opening the app |
| What does it show? | Loading, list, feed, board, counts, values |
| How do people find something there? | Search and filters, choosing |
| What can they do there? | Opening a task, form, saving, removing, many at once, approval, files, import and export |
| What can fail, be empty, or take time? | Loading, messages, long or scheduled work, outside services |
| Who may see it, and must they sign in or allow something? | Access and sharing, sign-in, permission |
| Does it take money, or something that runs out? | Payment, limited things |
| Who should hear of it, and who will ask about it later? | Notices, history, dated or final records |

Nothing matches → the contract → **When no pattern matches**.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| New screen | "Build the order list", "Add a profile page" | [composing-page.md](references/composing-page.md), [loading-data.md](references/loading-data.md), [giving-feedback.md](references/giving-feedback.md), [writing-labels.md](references/writing-labels.md), [moving-around.md](references/moving-around.md), then every row that matches a part of it |
| Checkout or booking | "Pay for the cart", "Book a seat" | [charging-money.md](references/charging-money.md), [reserving-limited-things.md](references/reserving-limited-things.md), [calling-outside-services.md](references/calling-outside-services.md), [filling-forms.md](references/filling-forms.md), [saving-changes.md](references/saving-changes.md) |
| Chat or comments | "Send a message", "Let people comment on a post" | [showing-feed.md](references/showing-feed.md), [loading-data.md](references/loading-data.md), [saving-changes.md](references/saving-changes.md), [sending-notices.md](references/sending-notices.md) |
| Sign-up | "Let people create an account" | [signing-in.md](references/signing-in.md), [filling-forms.md](references/filling-forms.md), [welcoming-people.md](references/welcoming-people.md), [asking-permission.md](references/asking-permission.md) |
| Status and approval | "Mark the order as shipped", "Submit for approval" | [moving-through-statuses.md](references/moving-through-statuses.md), [saving-changes.md](references/saving-changes.md), [sending-notices.md](references/sending-notices.md) |
| Main navigation | "Add a menu", a sidebar, tabs at the bottom, a new area | [choosing-navigation.md](references/choosing-navigation.md) |
| Page layout | "Build the customer page", "This screen looks crowded", tabs, a dashboard | [composing-page.md](references/composing-page.md) |
| Opening a task | "Open it in a dialog", a side panel, steps | [opening-task.md](references/opening-task.md) |
| Links and Back | "Back should close the panel", titles, addresses, focus | [moving-around.md](references/moving-around.md) |
| Opening the app | "What happens at the start?", a link into the app, a new version | [opening-application.md](references/opening-application.md), [loading-data.md](references/loading-data.md), [signing-in.md](references/signing-in.md) |
| First use and help | "What does a new person see first?", tips, a tour | [welcoming-people.md](references/welcoming-people.md) |
| Loading | "Fetch and show the orders", waiting, retrying, refreshing, live data | [loading-data.md](references/loading-data.md), [giving-feedback.md](references/giving-feedback.md) |
| List | "Show all products", a table, cards | [showing-list.md](references/showing-list.md), [loading-data.md](references/loading-data.md), [giving-feedback.md](references/giving-feedback.md) |
| Search and filters | "Search products", "Filter by date", nothing found | [searching-and-filtering.md](references/searching-and-filtering.md), [loading-data.md](references/loading-data.md), [giving-feedback.md](references/giving-feedback.md) |
| Feed | "Show recent activity", posts, a conversation | [showing-feed.md](references/showing-feed.md), [loading-data.md](references/loading-data.md), [giving-feedback.md](references/giving-feedback.md) |
| Board or calendar | "Show this week's bookings", a task board, a timeline | [showing-board.md](references/showing-board.md), [loading-data.md](references/loading-data.md), [giving-feedback.md](references/giving-feedback.md) |
| Counts and reports | "Show how many are waiting", a badge, a total, a monthly report | [showing-figures.md](references/showing-figures.md), [loading-data.md](references/loading-data.md), [giving-feedback.md](references/giving-feedback.md) |
| Values | "Show the due date", amounts, names, missing values | [showing-values.md](references/showing-values.md) |
| Choosing | "Let them pick a product", a select, a switch, radio options | [choosing-from-collection.md](references/choosing-from-collection.md) |
| Form | "Add an address form", errors on fields, unsaved changes, drafts | [filling-forms.md](references/filling-forms.md), [saving-changes.md](references/saving-changes.md) |
| Saving | "Save the note as they type", two people editing, no connection | [saving-changes.md](references/saving-changes.md) |
| Removing and undoing | "Delete a project", cancel, undo | [undoing-mistakes.md](references/undoing-mistakes.md) |
| Many at once | "Archive all", checkboxes, bulk change | [acting-on-many-rows.md](references/acting-on-many-rows.md) |
| Messages | "Show an error", an empty screen, a toast | [giving-feedback.md](references/giving-feedback.md) |
| Labels | "What should this button say?", links, headings | [writing-labels.md](references/writing-labels.md) |
| Notices in the app | "Tell the seller about a new order", a bell, a to-do list | [sending-notices.md](references/sending-notices.md) |
| Notices by email, text or phone | "Email the receipt" | [sending-notices.md](references/sending-notices.md), [calling-outside-services.md](references/calling-outside-services.md) |
| Sign-in | "Add sign-in", sign-out, a session that ends, a forgotten password | [signing-in.md](references/signing-in.md) |
| Permission | "Use their location", camera, notices, consent | [asking-permission.md](references/asking-permission.md) |
| Access and sharing | "Only editors can change this", roles, invitations, "Share by link" | [controlling-access.md](references/controlling-access.md) |
| Settings | "Let the shop choose", preferences | [managing-settings.md](references/managing-settings.md), [saving-changes.md](references/saving-changes.md) |
| Dated or final records | "New price from March", an issued invoice | [dating-and-settling-records.md](references/dating-and-settling-records.md) |
| History and keeping data | "Who changed this?", an activity log, how long data is kept | [keeping-history.md](references/keeping-history.md) |
| Payment | "Take a payment", a refund, a subscription | [charging-money.md](references/charging-money.md), [calling-outside-services.md](references/calling-outside-services.md), [saving-changes.md](references/saving-changes.md) |
| Limited things | "Hold the slot for 10 minutes", stock, credit, points | [reserving-limited-things.md](references/reserving-limited-things.md) |
| Long or scheduled work | "Export everything", "Every night", "Remind them three days before" | [running-background-work.md](references/running-background-work.md), [sending-notices.md](references/sending-notices.md) |
| Outside services | "Get the rate from their API", receive a webhook, an act with several steps | [calling-outside-services.md](references/calling-outside-services.md) |
| Files | "Attach a photo", upload, download | [handling-files.md](references/handling-files.md) |
| Import and export | "Import contacts from Excel", "Download as CSV" | [importing-and-exporting.md](references/importing-and-exporting.md) |
