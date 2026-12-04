---
id: 002
title: Regenerate Supabase types, fix type errors, enable type-check in CI
status: draft
owner: Yann
branch: chore/types-clean
---

## Problem
`npx tsc --noEmit -p tsconfig.app.json` reports 34 errors on `main`. Most come from
`src/integrations/supabase/types.ts` being older than the database schema (columns such as
`postflop_hands_today` and `street` are missing), mainly in `src/lib/serverApi.ts`.

## Outcome
Type-check passes and runs in CI, so schema drift is caught before merge.

## Acceptance criteria
- [ ] AC1 — `types.ts` regenerated from the migrations in `supabase/migrations/` (local Supabase, no hosted project ID in the repo)
- [ ] AC2 — `npx tsc --noEmit -p tsconfig.app.json` exits 0 → verified by CI
- [ ] AC3 — CI passes `typecheck:` to the harness gate → verified by CI log
- [ ] AC4 — No `// @ts-ignore` added; any cast has a comment explaining why

## Out of scope
- Schema changes. Behaviour changes in `serverApi.ts`.

## Risks / trade-offs
- If migrations and the hosted database differ, the regenerated types follow the
  migrations (the repo's source of truth) and the gap is logged as a follow-up.
