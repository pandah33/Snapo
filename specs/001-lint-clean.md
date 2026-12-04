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
- [ ] AC4 — No rule is disabled globally; any per-line disable has a comment explaining why

## Out of scope
- Fixing type errors (spec 002). Refactors beyond what each lint error needs.

## Risks / trade-offs
- Replacing `any` with real types may surface type errors; leave those for spec 002 if large.

## Follow-ups
- Decision during build: three React Compiler advisory rules from eslint-plugin-react-hooks v7
  (`set-state-in-effect`, `refs`, `purity`) are set to `warn`, not disabled. They flag render
  performance, not correctness, and fixing them safely needs UI tests.
- Lint runs with `--max-warnings 24` so the warning count can only go down.
- Fix the 12 React Compiler warnings (10 setState in effects, 1 ref read during render, 1 impure
  call in render) once UI tests exist, then set those rules back to `error`.
- 12 other warnings are left (9 fast-refresh exports, mostly in shadcn files; 3 effect dependencies).
- `@typescript-eslint/no-unused-vars` was already `off` before this spec; revisit separately.
- `supabase/functions/rate-limited-example` looks unused; decide whether to delete it.
- Two `// eslint-disable-line react-hooks/exhaustive-deps` in `src/pages/DailyTraining.tsx`
  (lines 207 and 418) predate this spec and have no reason comment. Known exceptions to AC4;
  document or fix them when DailyTraining is next touched.
