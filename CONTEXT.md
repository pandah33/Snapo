# CONTEXT — Snapo

Living context (harness layer 2). Read at the start of every session; updated at the end
of any session that changed a decision, the state or the plan. Newest first.

## Now
- **State:** MVP feature-complete (preflop + postflop trainers, streaks, XP, profile,
  onboarding, admin tools). Not online. Public repo cleaned. Onboarded onto ai-dev-harness.
- **In progress:** `chore/harness-init` — harness setup (this change).
- **Next:**
  1. Spec 001 — fix lint errors, then turn lint on in CI.
  2. Spec 002 — regenerate Supabase types, fix type errors, then turn type-check on in CI.
  3. Spec 003 — remove Google sign-in, keep the email one-time code.
  4. Put the app back online: restore the paused Supabase project, relink Vercel to the
     public repo (owner approval needed for each step).
  5. AI coach: retrieval over Snapo's own ranges + eval suite (ranges are the ground truth,
     so answer accuracy can be measured automatically).

## Decisions
| Date | Decision | Why |
|------|----------|-----|
| 2026-12-04 | Process comes from ai-dev-harness; the old CTO workflow, its 8 skills and old plans are removed | One process across projects; old plans were already implemented (still in git history) |
| 2026-12-04 | CI starts with public hygiene + build only; lint and type-check join via specs 001–002 | CI must be green from day one without weakening checks |
| 2026-12-04 | Remove Google sign-in, keep email one-time code | Simpler and less risky |
| 2026-12-04 | Restore the paused Supabase project rather than create a new one | Keeps schema and history |
| 2026-12-04 | Next feature is an AI coach grounded in the ranges, with evals | Measurable accuracy; strong portfolio story |

## Open questions
- Should the AI coach use the Anthropic API directly from an Edge Function, or through a
  gateway? Decide in the coach spec.

## Log
- 2026-12-04 — Onboarded onto ai-dev-harness; lint (25 errors) and type-check (34 errors,
  mostly outdated generated Supabase types) found failing on `main`.
- 2026-12-04 — Public repo created from a single clean commit.
