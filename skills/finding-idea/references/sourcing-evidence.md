# Sourcing Evidence

## Overview

Where a trade's own words are, which pages open to a fetch, and how to save and read them, so every quote comes from a stored page. Used by [creating-idea.md](./creating-idea.md) → steps 2–3 and [updating-idea.md](./updating-idea.md).

## Guidelines

### Save, then read

1. Find candidate pages with web search, in the market's languages; open none through search results alone.
2. Save each with `save-page.mjs` ([idea-contract.md](./idea-contract.md) → **Scripts**), one at a time. `unreachable` → skip the page. A site that refuses twice in a run (an error status, a JavaScript shell, too little text) → skip the site and note it under **Unconfirmed**. A network error, already retried by the script, doesn't count against the site: save the page once more at the end of the run.
3. A page curl can't read but the harness's fetch tool can (Trustpilot): ask the fetch tool for the reviews word for word, save its answer with `--fetcher webfetch`; its quotes are model-read ([idea-contract.md](./idea-contract.md) → **Evidence gate**).
4. Read only the saved text; copy each quote from it, and tag it with its problem, `kind`, `speaker` and date. From a `[thread]` block, take the comment's date and its author hash as `speaker_id`.
5. A quote backs a problem only when it names the problem's job or its workaround; an owner's words on values, culture or a closure back no operations problem.

### Where the words are

Checked 2026-11-27; a source that stops opening is skipped, and the table is updated when the user agrees.

| Source | What it gives | How to reach it | Usual `kind` |
| --- | --- | --- | --- |
| Reviews of the trade's tools | Pains with the tool, workarounds, switching triggers, what users love | **Reviews of the trade's tools** | `manager`, `staff`, `owner` |
| News and features that quote owners | Owners' words on how they run the business; some outlets reprint owners' own posts | Save the article; **Markets** lists outlets that open | `owner`, `association` |
| Forum threads, archived | The richest owner detail | **Archived forums** | `owner`, `staff`, `practitioner`, `customer` |
| Job posts | Manual work being staffed ("manual payroll computation using Excel") | Save the post | `employer` |
| Vendor case studies | Customers' words, curated by the vendor | Save the page; at most 1 vendor quote per problem | as said |
| Video pages | Titles, dates and descriptions only | Discovery: owners' channels and the words they use; comments and captions stay out of reach | — |
| Pasted posts | Facebook groups and private forums, where most owners talk | **Pasted posts** | as said |

Never reachable here: Capterra, G2, GetApp, Software Advice, TrustRadius, live Reddit and its mirrors (its Wayback copies open), Facebook, Quora, TikTok, Google Maps reviews.

### Archived forums

1. Name the trade's own forums first: its subreddit (r/DentistPh), its national forum.
2. List their archived threads with the Wayback CDX index, since web search rarely returns them: `http://web.archive.org/cdx/search/cdx?url=<forum-path>&matchType=prefix&fl=original,timestamp&filter=statuscode:200&filter=!original:.*/comment/.*&collapse=urlkey&from=<YYYYMM>&limit=5000` (for Reddit, `<forum-path>` is `reddit.com/r/<name>/comments/`). Each line is a thread URL, its title in the slug, and a capture time; pick threads by title.
3. Save the Wayback copy, `http://web.archive.org/web/<timestamp>/<thread-url>`, never the live page; a thread without a capture is checked with `https://archive.org/wayback/available?url=<thread-url>`. Leave about 8 s between Wayback requests.

### Reviews of the trade's tools

For each tool in [creating-idea.md](./creating-idea.md) → step 2:

| Store | How | Note |
| --- | --- | --- |
| Google Play | Save `https://play.google.com/store/apps/details?id=<package>&hl=en&gl=<country>`; its HTML holds about 3 reviews | `gl` doesn't limit reviewers to the country; an app sold only in the market carries its voices |
| Apple App Store | Save `https://itunes.apple.com/<country>/rss/customerreviews/id=<app-id>/sortBy=mostRecent/json` | Returns nothing for apps with few reviews in that country; try `us` for a global tool |
| Trustpilot | The fetch tool on `https://www.trustpilot.com/review/<domain>?stars=1&stars=2&stars=3`, saved with `--fetcher webfetch` | Model-read |
| Shopify App Store | Save the app's reviews page | Retail trades |

From each review take the job, the pain, the workaround and the switching trigger; 1–3 stars give the pains, 4–5 stars what the system must keep.

### Pasted posts

When a problem lacks quotes, the reply names where its words are likely to be: the trade's Facebook groups (search Facebook groups for "<trade> owners <country>" or the trade's own term), and what to paste: each post's text and date, with the group's kind. Save each paste with `--from <file> --fetcher pasted` and the group's URL, or `pasted:<group kind>` when there is none.

### Markets

| Market | Opens to a fetch (2026-11-27) | Refuses |
| --- | --- | --- |
| Philippines | Philstar network (philstar.com; interaksyon.philstar.com, which reprints owners' Facebook posts; PhilstarLife; The FREEMAN), GMA News, Rappler, BusinessWorld (search: `https://www.bworldonline.com/wp-json/wp/v2/posts?search=<term>`), Daily Tribune, Manila Times, LB Times; job posts on OnlineJobs.ph and Kalibrr | Inquirer, Manila Bulletin, BusinessMirror, SunStar, Esquire PH, Spot.ph, ABS-CBN News, JobStreet, Indeed PH, PinoyExchange |

A new market: try its main outlets once with `save-page.mjs`, and add a row.

## References

- Apple customer reviews feed: https://itunes.apple.com/us/rss/customerreviews/id=1070865387/sortBy=mostRecent/json
- Wayback availability API: https://archive.org/help/wayback_api.php
- Wayback CDX server: https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server
- WordPress REST search: https://developer.wordpress.org/rest-api/reference/posts/#arguments
