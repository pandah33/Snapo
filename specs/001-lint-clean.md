---
id: 001
title: Fix lint errors and enable lint in CI
status: in-review
owner: Yann
branch: chore/lint-clean
---

## Problem
`npm run lint` fails on `main` with 25 errors and 12 warnings, so lint can't gate PRs.
One error is a React hooks rule violation, which can cause real rendering bugs.

## Outcome
`npm run lint` exits 0 and runs in CI on every PR.

## Acceptance criteria
- [ ] AC1 — `react-hooks/rules-of-hooks` violation fixed without changing behaviour → verified by manual check of the affected screen, described in the PR
- [ ] AC2 — `npm run lint` exits 0 → verified by CI
- [ ] AC3 — CI workflow passes `lint: npm run lint` to the harness gate → verified by CI log
- [ ] AC4 — No rule is disabled. The three React Compiler advisory rules added in eslint-plugin-react-hooks v7
  (`set-state-in-effect`, `refs`, `purity`) are downgraded to warnings with a comment, because they flag
  render performance, not correctness, and fixing them safely needs UI tests

## Out of scope
- Fixing type errors (spec 002). Refactors beyond what each lint error needs.

## Risks / trade-offs
- Replacing `any` with real types may surface type errors; leave those for spec 002 if large.

## Follow-ups
- Fix the 9 React Compiler advisories (setState in effects, ref read during render, impure call in
  render) once UI tests exist, then set those rules back to `error`.
- 12 existing warnings (mostly fast-refresh exports in shadcn files, effect dependencies) are left as warnings.
- `supabase/functions/rate-limited-example` looks unused; decide whether to delete it.
