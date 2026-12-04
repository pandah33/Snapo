---
id: 005
title: AI coach — answers strategy questions grounded in Snapo's ranges, with evals
status: draft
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
