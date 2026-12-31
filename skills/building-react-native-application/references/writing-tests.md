# Writing Tests

## Overview

Use when a row below matches. Most files get no test: a new screen, component or hook is not a reason to write one. Tests of a whole flow through the running app are outside this skill.

## Guidelines

| Write | Only when |
| --- | --- |
| A test of a function | A plain function decides something: an amount, a date, a permission |
| A test of a part | A part in `src/ui/` or `src/common/` has behavior we wrote ourselves, and several features rely on it |
| A test for a bug | The bug was in one of the two above. The test fails first, then the fix makes it pass |

- Before writing, name the mistake it would catch that types, lint and a whole flow would miss. When there is none, write no test.
- A decision inside a component moves out into a plain function, and that function is tested.
- `orderTotal.test.ts` sits beside `orderTotal.ts`, not in the `__tests__` folder of Expo's guide.
- Use [`jest-expo`](https://docs.expo.dev/develop/unit-testing.md), and [React Native Testing Library](https://callstack.github.io/react-native-testing-library/) for a part.

## Check

- Break the rule in the code on purpose: the test fails.
