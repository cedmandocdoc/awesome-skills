# Idea Contract

## Overview

Shared rules for every `finding-idea` recipe: the idea root and its layout, `idea.md`, the evidence store, the evidence gate, the ranking, and the scripts.

## Guidelines

### Author signature

Static UUID identifying files created by this skill:

```text
eda0efe6-5bac-491f-94e7-8b876fa8f77f
```

Every `<idea-root>/index.md` and `idea.md` carries this value in frontmatter `author`.

### Output layout

```text
<idea-root>/                  # default: idea/; one trade and market per root
  index.md                    # root marker: trade, market, scope, picked
  idea.md                     # problems, market, ranking, systems
  evidence/
    .gitignore                # keeps pages/ out of version control
    quotes.json               # every quote, written by the agent
    quotes.md                 # written by check-quotes.mjs: verified quotes and each problem's gate
    pages/                    # saved page text and its index, written by save-page.mjs
```

Another trade or market gets its own root (`ideas/<trade-slug>/` when a repository holds several). Templates: [`../assets/index.md`](../assets/index.md), [`../assets/idea.md`](../assets/idea.md), [`../assets/quotes.json`](../assets/quotes.json), [`../assets/evidence.gitignore`](../assets/evidence.gitignore).

### Resolve idea root

Search the repository for `index.md` with frontmatter `doc_type: idea-index`, `generated_by: finding-idea`, and `author` = **Author signature**.

| Matches | Action |
| --- | --- |
| One | Use it |
| Several | Use the one whose `@`-path, `trade` or `market` matches the request; ask when unclear (list each `index.md` path) |
| None | `SKILL.md` → **Setup** creates one |

Read and write only under the resolved root. Mirror `trade`, `market`, `scope` and `picked` into its `index.md` on every change.

### Scope

| Field | Holds | Default |
| --- | --- | --- |
| Trade | Who the businesses are (kind, size) | Asked |
| Market | Country or city | Asked |
| Build constraint | What a first version must fit (days, budget) | None |
| Out of scope | What the system may not need (hardware, licences) | None |
| Minimum use | How often the system must be used | None |
| For | What the ideas are for (the user's offer) | Asked when the request is silent |
| Already built | Systems not to propose again for this trade | None |
| Enough | When to stop collecting | The last 5 sources added no new problem, 15 sources coded, 40 pages saved, or 2 problems on one loop pass the gate, whichever comes first |

### idea.md

From [`../assets/idea.md`](../assets/idea.md): frontmatter `doc_type: idea`, `generated_by: finding-idea`, `author` = **Author signature**, `trade`, `market`; the sections, in this order, **Systems**, **Ranking**, **Problems**, **Unconfirmed**, **Market**, **Tools the trade uses**, **Scope**: what the next skill reads comes first. About 1,500 words at most. A problem shows its gate line and one best quote; every other quote stays in `evidence/quotes.md`, and quotes appear in `idea.md` only as copies of its rows.

### Evidence

- **Pages:** every source a quote comes from is saved first with `scripts/save-page.mjs`; no saved page, no quote.
- **Quotes:** `evidence/quotes.json` per [`../assets/quotes.json`](../assets/quotes.json). Each quote is copied from its saved page's text in its original language, 40 words at most, with `…` only between two segments that each appear on the page. A translation goes in `en`, never in `text`.
- **Speakers:** `speaker` describes the person by role, place and source ("salon co-owner, r/phinvest thread, 2024"), never by name or handle; one speaker is one label. `speaker_id` marks one person across pages: the `author` hash a page's `[thread]` block shows, or a short id the agent gives; never a handle. The gate counts speakers by `speaker_id` when it is set.

| `kind` | Who | Side |
| --- | --- | --- |
| `owner` | Owner or co-owner | Business |
| `manager` | Manager, admin, HR or payroll user | Business |
| `staff` | Staff, caretaker, worker | Business |
| `practitioner` | A professional of the trade whose role (owner or employee) is unstated | Business |
| `association` | A trade association's officer | Business |
| `employer` | A job post's duty list (manual work being staffed); `workaround` holds the tool or artefact the duty names in its own words ("Excel" in "manual payroll computation using Excel"), or is empty | Business |
| `customer` | The business's customer | Customer |

- **Pasted posts** (a Facebook group, a private forum) are saved with `--from` and `--fetcher pasted`; they count like any page, stay in the root, and are never quoted word for word outside it.
- **Search results** never count: a sentence seen only in a search result or a summary is not a quote.

### Evidence gate

`scripts/check-quotes.mjs` decides; the agent never overrides it. A problem passes when its verified quotes hold all of:

| Rule | Passes when |
| --- | --- |
| Quotes | At least 3 |
| Sites | From at least 2 sites (an archived page counts as its original site; a syndicated copy counts once; an `employer` quote counts only when its `workaround` is in its text) |
| Speakers | From at least 3 speakers |
| Business side | At least 1 from the business side; `customer` quotes count only for a problem marked `customer_facing` |
| Recent | At least 1 dated within 24 months |
| Model-read | At most 1 from a page saved with `--fetcher webfetch` |

A problem that fails is **Unconfirmed**: listed with what it lacks and where pasted posts would fill it, and never ranked or proposed.

### Ranking

Score each confirmed problem 1–3 per criterion; rank by the total, ties by verified quote count:

| Criterion | 3 means | 2 means | 1 means |
| --- | --- | --- | --- |
| Pain | Costs them money, customers or hours every week | Costs them now and then | An annoyance |
| Frequency | Daily or every customer | Weekly | Monthly or less |
| Demand | 10,000+ such businesses in the market | 1,000–9,999 | Fewer, or no count found |
| Money | They pay ₱2,000 a month or more today, in tools or staff time (or the market's equivalent) | ₱500–1,999 | Less |
| Buyer | The person with the pain decides and pays | A manager feels it, the owner decides | Someone outside the business decides |
| Buildable | A first version fits the build constraint | It fits with cuts | It doesn't |

Counts, prices and wages per [sizing-market.md](./sizing-market.md).

### Scripts

| Script | Does |
| --- | --- |
| `node scripts/save-page.mjs <idea-root> <url>` | Fetches the page under its own name, saves its HTML (or PDF) and text under `evidence/pages/` with an index entry (URL, time, status, hash, site), and prints its page id, or `unreachable` with the reason: a refusal (an error status, a JavaScript shell, under 2 KB of text) or a network error with its cause. A network or gateway error (502–504) is retried once after 15 s. A Reddit thread's text starts with a `[thread]` block: the post and each comment with its date, depth and author hash. A PDF becomes text through `pdftotext` when installed. Run one save at a time; a lock guards the index |
| `node scripts/save-page.mjs <idea-root> <url> --from <file> --fetcher pasted\|webfetch` | Saves text the user pasted, or that the harness's fetch tool returned, as the page for that URL |
| `node scripts/check-quotes.mjs <idea-root>` | Checks every quote in `quotes.json` against its page (Unicode, quotes, dashes and spaces folded), writes each quote's `status` back, writes `quotes.md`, and prints each problem's gate line ("3 quotes · 2 sites · 3 speakers · passes") |

Scripts live in this skill's `scripts/`; run them from the skill's directory with the root's path.
