# Running Background Work

## Overview

Use when an act takes longer than about 10 seconds at full size (an export, a video, processing all), or starts by the clock (every night, three days before).

## Guidelines

### The flow

1. Save the person's decision at once, and say that the work has started.
2. Do the work in pieces. Show how many are done, and let people leave and come back.
3. A piece fails → try it again a few times with longer waits, then set it aside and go on.
4. End as done, done with problems, failed, or canceled. Say how many were done, what failed, and why. Tell the person who started it.

### Defaults

| Default | Because |
| --- | --- |
| It does only what its starter may do, checked again when it runs | Their access may be gone by then |
| Starting it again while it runs shows the one running | People press again when nothing seems to happen |
| The work is split into pieces that each finish quickly, and doing a piece twice gives the same result as once | A piece that fails costs only itself, and pieces do get repeated after a crash |

### By the clock

| Default | Because |
| --- | --- |
| Twice for the same day does nothing the second time, and two runs never overlap | Schedules do fire twice ([Kubernetes](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/)) |
| After missed days, it catches up | The day it didn't run is the day someone needed it |
| Say whose time zone and which day it means | "Midnight" differs between places |
| It works over whatever is due now, not what was due when it was set up | Dates and records change in between |
| Something outside it notices when it hasn't run | Work that stopped sends no error |
| People can see when it last ran and when it runs next, where they rely on it | They stop checking by hand |

### Exceptions

| When | Instead |
| --- | --- |
| It is always short, at full size too | Do it in the save |
| The answer can be worked out when someone looks (overdue, expired) | No schedule |
| Catching up would be wrong (yesterday's reminder) | Skip what is too late, and record that it was skipped |

## Check

- Start it, close the app, come back: the progress is right.
- Stop it in the middle and let it resume: nothing is missing or doubled.
- Make one piece fail for good: the rest finish, and the failure is named.
- Run it at full size: it ends, within the time promised.
- Run scheduled work twice for one day: the second run changes nothing. Skip two days, then run it: both are done.
- Switch the schedule off: someone is told within the longest gap you allow.
