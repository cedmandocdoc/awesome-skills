# Creating Idea

## Overview

**Authoring mode.** Studies one trade in one market and writes its idea root: the trade's problems in its own words, checked by script, the market's size and money, the ranking, and the top systems. Stops at the proposals; the user picks one.

## Prerequisites

Per [idea-contract.md](./idea-contract.md): **Resolve idea root**, **Scope**, **idea.md**, **Evidence**, **Evidence gate**, **Ranking**, **Scripts**. Guides: [sourcing-evidence.md](./sourcing-evidence.md), [sizing-market.md](./sizing-market.md), [mapping-system.md](./mapping-system.md).

## Guidelines

### 1. Set the scope

Fill **Scope** from the request; ask once, in one message, for what it leaves out. No trade → propose 3–5 trades in the market where the job still runs on paper, chat or spreadsheets, each with its kind of business and a likely core record, and stop until the user picks. A request that names a problem or an idea → it is the first problem to evidence; the run still looks for others. Write the scope into `idea.md` → **Scope** and `index.md`.

### 2. List the tools the trade uses

3–6 tools: the global leader for the trade, the local ones, and the free ones owners use instead (a free POS, a booking app, a spreadsheet template). Per tool: its modules, its price in the market's currency with the date read, and where its reviews are, per [sourcing-evidence.md](./sourcing-evidence.md) → **Reviews of the trade's tools**. Write **Tools the trade uses**.

### 3. Collect the words

Per [sourcing-evidence.md](./sourcing-evidence.md): search for pages (about 40 searches a run), save each with `save-page.mjs`, read only the saved text, and add each quote to `evidence/quotes.json` with its problem. Stop at **Scope** → Enough: by default when the last 5 sources added no new problem, 15 sources are coded, 40 pages are saved, or 2 problems on one loop already pass `check-quotes.mjs`, whichever comes first. Group the quotes into problems: who struggles (role, business type, size, place), with what, today's workaround and its artefact (the notebook, the group chat, the sheet).

### 4. Check the quotes

Run `check-quotes.mjs`. A missing quote is dropped, never reworded to match. Problems that fail **Evidence gate** go to **Unconfirmed** with what they lack and the groups or searches where pasted posts would fill it ([sourcing-evidence.md](./sourcing-evidence.md) → **Pasted posts**). Fewer than 2 problems pass → reply with **Unconfirmed** and the paste request, and stop.

### 5. Size the market

Per [sizing-market.md](./sizing-market.md), in one pass of about 6 searches: how many such businesses, what they pay today, who decides, and what makes them buy now. Write **Market**.

### 6. Rank

Score each confirmed problem per **Ranking**. Write **Ranking**.

### 7. Map the systems

Group the ranked problems by the loop they sit on: one system per loop that every business of the trade runs (a separate product, such as the customers' own booking site, is its own system); a loop only some run is a module of the system it serves ([mapping-system.md](./mapping-system.md) → **2. Operating loop**). Rank the systems by their best problem's rank, then by the problems they hold. Run [mapping-system.md](./mapping-system.md) for the top 3, or all when fewer; never split a loop to reach 3. Write each under **Systems**. Leave out a system in **Scope** → Already built.

### 8. Confirm to the user

Reply with:

- The root path and the scope in one line
- The ranking table
- Each system in a few lines: its name as buyers call it, the loop, the modules, the core record, the wedge, the hero flow one line a step, and its angles, each with its problem's gate line and its best quote
- **Unconfirmed** problems with what would confirm them
- Next: the user picks a system ([updating-idea.md](./updating-idea.md)), or pastes posts for an unconfirmed problem
