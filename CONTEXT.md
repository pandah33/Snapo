# CONTEXT — Snapo

Living context (harness layer 2). Read at the start of every session; updated at the end
of any session that changed a decision, the state or the plan. Newest first.

## Now
- **State:** MVP feature-complete (preflop + postflop trainers, streaks, XP, profile,
  onboarding, admin tools). Not online. Public repo cleaned. Onboarded onto ai-dev-harness.
- **In progress:** specs 001–003 and 005 (AI coach) in review; 006 and 007 drafted.
- **Next:**
  1. Put the app back online (owner approval needed for each infrastructure step).
  2. First coach eval run with an API key; set thresholds from it. Until then CI is green with all
     78 coach cases skipped: that is not evidence of accuracy.

## Decisions
| Date | Decision | Why |
|------|----------|-----|
| 2026-12-04 | Process comes from ai-dev-harness; the old CTO workflow, its 8 skills and old plans are removed | One process across projects; old plans were already implemented (still in git history) |
| 2026-12-04 | CI starts with public hygiene + build only; lint and type-check join via specs 001–002 | CI must be green from day one without weakening checks |
| 2026-12-04 | Remove Google sign-in, keep email one-time code | Simpler and less risky |
| 2026-12-04 | Next feature is an AI coach grounded in the ranges, with evals | Measurable accuracy; strong portfolio story |

## Open questions
- Should the AI coach use the Anthropic API directly from an Edge Function, or through a
  gateway? Decide in the coach spec.

## Log
- 2026-12-04 — Spec 005: AI coach built (exact range lookup + strategy retrieval, Edge Function, feedback-screen panel, 78 eval cases not run yet).
- 2026-12-04 — Spec 003: Google sign-in removed; email one-time code only.
- 2026-12-04 — Spec 002: Supabase types brought up to date with migrations (34 type errors → 0), type-check on in CI.
- 2026-12-04 — Spec 001: lint errors fixed (25 → 0), lint on in CI; 3 React Compiler advisory rules kept as warnings.
- 2026-12-04 — Onboarded onto ai-dev-harness; lint (25 errors) and type-check (34 errors,
  mostly outdated generated Supabase types) found failing on `main`.
- 2026-12-04 — Public repo created from a single clean commit.
