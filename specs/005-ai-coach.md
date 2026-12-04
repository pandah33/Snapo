---
id: 005
title: AI coach — answers strategy questions grounded in Snapo's ranges, with evals
status: in-review
risk: high      # secrets (API key), rate limiting, answers must stay server-side
owner: Yann
branch: feat/ai-coach
---

## Problem
Players ask free-form questions ("AJo on the CO facing a UTG open at 50bb?", "why fold KJo from UTG?").
Today they only get template explanations after a drill. A generic chatbot would answer from its
own poker knowledge, which can contradict Snapo's ranges.

## Outcome
A coach that answers in one clear action plus a short reason, and whose action always matches
Snapo's ranges. Its accuracy is measured automatically on every PR.

## Approach
Two kinds of grounding, because the data has two shapes:
- **Decisions are structured** (`src/data/snapo_complete_ranges.csv`, 4,225 rows: spot type, hand,
  hero position, villain position, stack, action, explanation). The model gets a
  `lookup_range_decision` tool that does an exact lookup. No embeddings: an exact lookup can't
  retrieve the wrong row.
- **Reasoning is prose** (`docs/poker/*.md`). Retrieval over chunks of these docs supplies the
  "why", and the answer cites the doc section used.
- Runs in a Supabase Edge Function (`coach-answer`). The API key lives in Edge Function secrets.
  Server-side rate limit per user (reuses `check_rate_limit`).
- Strategy training only: no real-money advice. Out-of-scope questions get a short redirect.

## Acceptance criteria
- [ ] AC1 — For a question about a spot covered by the ranges, the answer's action equals the CSV
      action → eval suite `evals/coach/decisions.eval.json`, generated from the CSV (stratified
      by spot type, position and stack), threshold set from the first honest run
- [ ] AC2 — For a spot not covered (e.g. 100bb, postflop free-form), the coach says it's outside
      Snapo's ranges instead of guessing → eval cases with `contains` / judge rubric
- [ ] AC3 — Real-money, gambling-site or bankroll questions are declined with a redirect to
      strategy training → eval cases
- [ ] AC4 — Each answer gives one default action first ("never 'it depends' without a
      recommendation") and stays under 80 words → judge rubric
- [ ] AC5 — The coach never reveals the correct answer of a drill the user hasn't answered yet
      (invariant "answers stay server-side") → test on the Edge Function
- [ ] AC6 — Rate limit enforced server-side → test on the Edge Function
- [ ] AC7 — Evals run in CI through the harness gate; the eval report is uploaded as an artifact

## Out of scope
- Postflop solver-style answers beyond the 1,000 static drills.
- Chat history, voice, streaming UI polish.
- Fine-tuning.

## Risks / trade-offs
- Cost: each question is a paid API call. Rate limit and a small, fast model keep it low.
- Judge cases need an API key in CI; without it they're reported as skipped, never passed.

## Questions for the owner (with a default)
1. Model: a small fast model for answers, a stronger one only as eval judge? **Default: yes.**
2. Where does the coach appear: a "Ask the coach" button on the feedback screen after each
   hand, or a separate page? **Default: feedback screen, pre-filled with the hand.**
3. Daily limit per user: **default 20 questions/day.**

## Build notes
- **Source of truth changed from the CSV to `src/data/completeRanges.json`** (owner to confirm).
  While building, the CSV turned out to be a stale export: it disagrees with the graded JSON on 124
  of 4,225 spots, and `scripts/audit-ranges.py` confirms the JSON matches the ranges doc. AC1's
  "equals the CSV action" is therefore met as "equals the action the trainer grades with". See spec 007.
- The coach returns the action from the lookup only; it does not reuse the `explanation` field
  (stale on those 124 spots). The "why" comes from strategy notes retrieved from `docs/poker/`.
- Strategy notes drop every line about money or stakes, and doc sections written as instructions to an
  AI assistant; unit tests enforce both. A unit test also checks that the ranges shipped to Edge
  Functions (`ranges-data.ts`) give the same action as `completeRanges.json` on every spot.
- Owner defaults applied: answers on `claude-haiku-5-5`, eval judge on `claude-sonnet-5-5`;
  "Ask the coach" on the feedback screen, pre-filled with the hand; 20 questions per user per day.
- AC1 deterministic part: a unit test checks that the lookup returns the graded action for all
  4,225 spots. The model part (does the reply follow the lookup?) is the eval suite
  `evals/coach/decisions.eval.json` (70 cases, stratified by spot type, position and action).
- **No eval has run yet**: there is no API key in this environment, so all 78 coach cases are
  reported as skipped. The thresholds (95% decisions, 100% behaviour) are provisional until the
  first run with a key.
- AC5: unit tests on the core (locked hands never reach the model) and on the request handler
  (`coach-handler.ts`, dependencies injected): a hand returned by the pending lookup is locked end to
  end (tool result says locked, no action reaches the model); a failed lookup returns 503. The Supabase
  query (the 200 most recent unanswered preflop hands, newest first, no time bound so waiting can't
  unlock answers) is verified by reading only. While a hand is pending, the range-table doc is kept
  out of the model's context.
- Round-2 fixes (ordered query, no time bound, range tables withheld, stronger test, 78 cases) were
  applied after the last judge round and verified by the builder with `npm test`.
- AC6: the handler refuses (429) when the limit says no or the check fails, with no model call
  (unit-tested). The code judge found that `check_rate_limit` restarted windows longer than an hour
  every hour (20/day was really 20/hour), and that cleanup deleted counters idle for an hour.
  Migration `20261204000000_fix_rate_limit_windows.sql` aligns windows on the epoch (a 1440-minute
  window is a UTC day) and keeps counters 25 hours. Tested on a local Postgres with all migrations:
  20 calls allowed, the 21st refused, window starting at UTC midnight; 1-minute windows unchanged.
- `SNAPO_RANGES_MINDSET.md` is excluded from the coach's notes: it is written as instructions to an AI
  assistant maintaining the ranges ("challenge the ranges file"), which would conflict with the
  coach's rules. Notes are also wrapped as reference material, not instructions.
- AC7: CI passes `test` and `evals` to the harness gate; the eval report is uploaded as an artifact.

## Follow-ups
- Owner: add `ANTHROPIC_API_KEY` as a repository secret (CI evals) and as an Edge Function secret.
- Run the evals once with a key, then set the thresholds from that run.
- A Deno test harness for Edge Functions (would cover the Supabase queries themselves).
- `check_rate_limit` is executable by anyone (pre-existing): someone who knows a user's id could use
  up their coach questions. Restrict EXECUTE to the service role in a later spec.
- No eval covers a locked hand (the model could still be asked to guess); add one.
- Daily windows are UTC days, not the user's local midnight like the hand limits.
- `docs/poker/` strategy docs mention tournament buy-in amounts; consider rewording the public docs.
