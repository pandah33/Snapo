---
id: 002
title: Regenerate Supabase types, fix type errors, enable type-check in CI
status: in-review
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

## Build notes
- How the types were produced: the 9 migrations in `supabase/migrations/` were applied to a
  throwaway local Postgres 16 (with minimal `auth` stubs: `auth.users`, `auth.uid()`, roles).
  `types.ts` was then corrected column by column against `information_schema`, in the generator's
  format, and a script compared every Row / Insert / Update field of every table and view with the
  database: 0 mismatches. The Supabase CLI generator could not run here (it needs Docker). AC1 asks
  for a Supabase-generated file: the owner decides whether this is acceptable or whether to
  regenerate with `npx supabase gen types` on a machine with Docker and diff the result.
- Added: 8 columns on `game_hands` and `game_hands_secure` (street, num_players, facing_action,
  facing_amount_bb, board_cards, pot_bb, user_sizing_bb, correct_sizing_bb), 7 on `profiles`
  (username, last_completed_day, xp, xp_awarded_today, xp_awarded_at, postflop_hands_today,
  postflop_last_hand_date); enums `poker_street`, `facing_action_type`, `player_action`; function
  `check_postflop_daily_limit_reached`.
- Corrected older drift: `correct_action` / `user_action` typed as `player_action` instead of `string`;
  6 `profiles` columns that are NOT NULL no longer typed `| null`; `user_roles.role` required on insert;
  `game_hands_secure.correct_sizing_bb` not writable (`never`), like the other masked answer columns;
  `app_role` no longer lists `moderator`, which the migrations don't define and no code uses;
  removed 3 declared relationships (`game_hands`/`game_hands_secure` → `sessions`, `sessions` →
  `profiles`) whose foreign keys the migrations never create (all real foreign keys point to
  `auth.users`, which the generator doesn't list).

## Follow-ups
- Add a CI step that regenerates types and fails on drift.
