# Pattern Contract

## Overview

How to use a pattern, which rule wins, and what holds for every screen and everything behind it.

## Guidelines

### Parts of a pattern

| Part | Use |
| --- | --- |
| **The flow** | The whole pattern from start to end. Every step has a place in the app |
| **Choices** | Take the row that matches what people do here |
| **Defaults** | Apply each one. **Because** is the test for whether it fits here |
| **Exceptions** | Common cases where the default changes |
| **Check** | Run it after building. When specifying or designing, confirm that the document lets each one pass |

A link beside a rule is its source. A rule without a link is a judgement.

### Which rule wins

1. The safety rules: **Every screen**, access, privacy, and a save that is whole or nothing.
2. The requirements, then the design. The patterns fill in what they leave open.
3. The page's main job, over its supporting parts.
4. The pattern's default.

When the user's choice breaks a safety rule, say what could go wrong, then follow their decision.

### Every screen

| Rule | Because |
| --- | --- |
| Everything a person can use or fill in has a name, icon buttons included | A screen reader says only "button" |
| Headings, lists, links and buttons are marked as what they are, headings in order | People move through a page by them |
| Text stands out: 4.5 to 1, and 3 to 1 for large text, icons and field borders | It is the most common fault on the web ([WebAIM](https://webaim.org/projects/million/), [WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)) |
| Nothing is told by color alone; a status is a word | Not everyone sees the color, and paper may not show it ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)) |
| Pictures that carry meaning are described; decoration is marked as decoration | Otherwise a file name is read out |
| The page states its language | The wrong voice makes it unintelligible |
| Everything works with the keyboard alone, and where you are is always visible, never under a fixed bar or the phone's keyboard | Many people don't use a mouse ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)) |
| Targets are at least 24 by 24 on a computer, about 44 to 48 on a phone | Fingers miss smaller ones ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)) |
| Text can be doubled in size, and a page used at 320 wide, with nothing cut off | People with weak sight zoom in ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)) |
| A change that happens away from where the person is (saved, failed, loading, 3 new) is announced | They aren't looking there ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)) |
| Movement stops for people who turned it off | It makes some people ill |
| Sound never starts by itself, and videos have captions | It drowns out a screen reader, and not everyone can hear ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)) |

Exceptions: a table or board may scroll sideways; a target inside a sentence may be smaller; a disabled control needn't meet the contrast.

### Behind every screen

| Rule | Because |
| --- | --- |
| Each fact is kept in one place, and everything else reads it from there | Two copies drift apart, and two screens then disagree ([Android](https://developer.android.com/topic/architecture/data-layer)) |
| What can be worked out from other facts isn't stored again, such as a total from its lines. The exception is what is settled, such as an issued invoice | A stored copy goes wrong without anyone noticing ([React](https://react.dev/learn/choosing-the-state-structure)) |
| Every list is read in parts, unless something you can name keeps it short | It works on day 1 and stops in year 3 |
| Every unexpected failure is recorded: when, where, who, and what they were doing, with the reference the person sees | Otherwise your customers find the problems ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)) |
| Passwords, sign-in tokens and private form fields are never recorded | Many people can read the records ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)) |
| Someone is alerted only when people are affected and they can act on it. The rest is only recorded | After a few false alarms nobody looks ([Google](https://sre.google/sre-book/monitoring-distributed-systems/)) |

### When a default doesn't fit

A default stops applying when its **Because** isn't true here.

| Situation | Do |
| --- | --- |
| The reason doesn't hold | Choose what serves it better, and record the choice and why: in the screen's spec, or without specs in the reply |
| It depends on a fact only the user knows, or is costly to undo | Ask, with a recommendation |
| The product differs on purpose | Follow the product |

### When no pattern matches

Answer these, then record the decision the same way:

| Question | Decides |
| --- | --- |
| How much is there now, and in 3 years? | Pages, by period, or all at once |
| What does the person need first? | What loads at once, what waits |
| Who else is changing this? | Refreshing, two people editing |
| What if it fails, is slow, or is left halfway? | Trying again, drafts, progress |
| What if they make a mistake? | Undo, a question first, history |

### By stage

| Stage | Take from the pattern |
| --- | --- |
| Specifying | What this product does where it differs, or where the choice depends on its facts. Don't copy defaults that simply apply |
| Designing | Every state that the flow, the defaults and the exceptions make visible |
| Building | All of it, then every **Check** |
| Reviewing | The **Check** list, then departures with no recorded reason |

Numbers outside **Every screen**, such as 50 rows or 100 choices, are starting points. A number in the requirements replaces them.

## Check

- Run an automatic accessibility checker on every new screen, and do its main job with the keyboard only.
- Once per app, do the main job on a phone with the screen reader and the largest text, and once in black and white.
- Make something fail unexpectedly: it is recorded, with the reference the person saw and nothing private.
- In the report, say which checks ran, and which you couldn't run.
