---
id: 007
title: One source of truth for preflop ranges; fix 124 stale explanations
status: draft
risk: normal
owner: Yann
branch: fix/ranges-single-source
---

## Problem
Preflop ranges exist in three copies:
- `src/data/completeRanges.json`: used by the app, and copied into
  `supabase/functions/_shared/ranges-data.ts`, which grades answers;
- `src/data/snapo_complete_ranges.csv`: described as "the ground truth" in `CLAUDE.md` and the README.

`scripts/audit-ranges.py` checks the JSON against `docs/poker/SNAPO_PREFLOP_RANGES.md` and finds
0 action mismatches. The CSV disagrees with the JSON on 124 of 4,225 spots: it is a stale export,
written before `scripts/fix-ranges.py` corrected those actions in the JSON.

The fix also left the `explanation` text unchanged on those 124 spots. Players can be graded
correctly and then read an explanation that contradicts the answer. Example: A5s from UTG at 50bb
is graded "open" (correct per the ranges doc), but the explanation says "UTG at 50bb: open Ax
suited AJs+ only".

## Outcome
One source of truth (the JSON), explanations that agree with the graded action, and CI that
catches drift.

## Acceptance criteria
- [ ] AC1 — The 124 explanations agree with their action and with `SNAPO_PREFLOP_RANGES.md`
      → a check script reports 0 contradictions (explanation's stated range vs action)
- [ ] AC2 — `snapo_complete_ranges.csv` is either deleted or regenerated from the JSON by the
      build script (owner picks, see question); no doc calls it the ground truth
- [ ] AC3 — `ranges-data.ts` is regenerated from the JSON; its header shows the real total
- [ ] AC4 — CI runs `scripts/audit-ranges.py` and a JSON ↔ `ranges-data.ts` consistency check
- [ ] AC5 — No action changes: the diff of `correct_action` values is empty

## Out of scope
- Changing any range. `detailed_explanation` texts (781 spots), unless they contradict the action.

## Risks / trade-offs
- Explanations are rewritten by rule from the ranges doc; a sample is reviewed by the owner.

## Question for the owner (with a default)
1. Delete the CSV, or keep it as a generated export? **Default: delete** (nothing reads it;
   two copies caused this bug).
