---
doc_type: mockup-flow
generated_by: building-mockup
author: f487be74-87d9-4e76-8fc3-097325566acb
app: "[App name]"
audience: "[Who uses it, e.g. clinic receptionists in Metro Manila]"
form: "[phone | desktop | website]"
viewport: "[390x844 | 1440x900 | 1440x900 390x844]"
---

# Flow — [App name]

[The job in one line, e.g. A patient books a cleaning in three taps.]

| # | Screen | Action | Target | Hold |
| --- | --- | --- | --- | --- |
| 1 | screens/01-[name].html | [tap "Book"] | [#book (x 72%, y 88%)] | [0.5 s] |
| 2 | screens/02-[name].html | [fields fill: name, date, time] | [#name (x 50%, y 30%), #date (x 50%, y 42%), #time (x 50%, y 54%)] | [0.5 s] |
| 3 | screens/03-[name].html | — | — | [1.5 s] |

<!-- A website's Target names the id and its section: #pick-ceramic in #packages. Its Action may be: scroll to #packages. -->

<!-- Only when the input names glimpses (an app or web app): -->
## Glimpses

| # | Screen | Module | Shows |
| --- | --- | --- | --- |
| g1 | screens/g1-[name].html | [module the flow doesn't reach] | [its object and the state that tells] |
