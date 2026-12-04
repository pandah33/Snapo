---
id: 004
title: Simplify the preflop flow — position selector, one hand at a time, 50bb only
status: draft
owner: Yann
branch: feat/preflop-simplify-flow
---

> Imported from the previous workflow (docs/issues). Acceptance criteria to be written before approval.


**Type:** improvement | **Priority:** normal | **Effort:** medium

## TL;DR
Rework preflop training to load hands one-by-one with a position selector (like postflop's spot selector), locked to 50bb stacks.

## Current State
- Hands pre-generated in batches (3 initially, refilled when buffer runs low)
- Position and stack size randomly assigned — no user control
- Mixed stack sizes (25/50/100bb) in the same session

## Expected Outcome
- **One hand at a time:** Generate → answer → next
- **Position selector at top:** UTG, HJ, CO, BTN, SB, BB (like postflop's spot picker)
- **Default start:** UTG
- **50bb only:** No stack mixing for now
- Daily 50-hand requirement unchanged

## Relevant Files
- `src/pages/Preflop.tsx` — main page, batch loading logic
- `supabase/functions/generate-spots/index.ts` — server-side generation, needs position/stack filtering
- `supabase/functions/_shared/ranges-data.ts` — ranges DB, already has position + stack fields

## Notes
- Ranges data already has `hero_position` and `stack_bb` fields, so filtering server-side should be straightforward
- The postflop spot selector pattern (`src/pages/Postflop.tsx`) can be referenced for UI consistency
- Removing batch pre-generation simplifies the flow and mental model for the user
