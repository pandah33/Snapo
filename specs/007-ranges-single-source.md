---
id: 007
title: One source of truth for preflop ranges; fix 124 stale explanations
status: approved   # scope widened 2026-12-09 under the owner's standing delegation (see "Scope change")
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
- [x] AC1 — The 124 explanations agree with their action and with `SNAPO_PREFLOP_RANGES.md`
      → a check script reports 0 contradictions (explanation's stated range vs action)
- [x] AC2 — `snapo_complete_ranges.csv` is either deleted or regenerated from the JSON by the
      build script (owner picks, see question); no doc calls it the ground truth
- [x] AC3 — `ranges-data.ts` is regenerated from the JSON; its header shows the real total
- [x] AC4 — CI runs `scripts/audit-ranges.py` and a JSON ↔ `ranges-data.ts` consistency check
- [x] AC5 — No action changes: the diff of `correct_action` values is empty

## Out of scope
- Changing any range. `detailed_explanation` texts (781 spots), unless they contradict the action.

## Risks / trade-offs
- Explanations are rewritten by rule from the ranges doc; a sample is reviewed by the owner.

## Scope change (2026-12-09, decided under the owner's standing delegation)
The audit showed the problem is wider than 124 spots: short explanations are written per category from
old ranges, and 189 claims in the `detailed_explanation.variations` texts contradict the graded action
at the seat they name (e.g. "From HJ/CO, A9s becomes an open" while A9s is a fold from HJ).
AC1 therefore covers **all 4,225 short explanations and the boundary/variations of the 781 detailed
explanations**, generated from the graded actions. The hand-written `decision` texts are kept: none
states an action that contradicts the grade (checked by script). The CSV is deleted (default answer).

## Build notes
- `scripts/ranges/explain.ts` writes every text from the actions; `parseRange()` reads the range back so
  `tests/unit/ranges.test.ts` proves, for every spot, that the stated range equals the graded range.
- Notation: "AJs+" = that hand and every stronger one with the same high card in the category;
  "A2s–A5s" = inclusive run; connectors and gappers run by gap ("54s+").
- `node scripts/ranges/build.ts` regenerates the JSON texts and `ranges-data.ts` (header now shows the
  real total) and refuses to run if an action would change. `scripts/sync-ranges-data.ts` read the
  deleted CSV and is removed.
- AC4: the checks run in `npm test` (CI). The Python audit runs when `python3` is available (it is on
  GitHub's Ubuntu runners) and is skipped, not passed, otherwise. The audit covers 50bb open/defend;
  15bb shove ranges have no documented rules to audit against.
- Hands already dealt and stored in `game_hands` keep their old text; new hands get the new text.

### Judge round 1 (opus) → fixes
- Read-back test was not independent of the generator: added an oracle in the test that expands standard
  poker notation over all hands without importing explain.ts, checks every named hand's action in that
  situation and that no defended/opened hand is missing; plus golden strings. Mutations of hand order,
  hero/villain, verbs, "fold the rest" and "+" now fail.
- "+" only when the run really reaches the top (AA, or the kicker just below the high card); connector and
  gapper runs are spelled out ("98s–T9s"), so "+" never implies JTs when JTs differs.
- Trash categories renamed "weak suited/offsuit hands". `scripts/build-ranges-data.ts` removed: one
  generator, named in the `ranges-data.ts` header. Spec 005 now points to the JSON. 31 tests.
- Out of scope, for the owner: BB vs SB at 50bb 3-bets 98s/T9s but calls JTs — a range quirk to review.
