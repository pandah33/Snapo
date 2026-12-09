# CLAUDE.md — Snapo

> This project uses **[ai-dev-harness](https://github.com/pandah33/ai-dev-harness)**.
> Process rules (specs, builder and judge agents, git workflow, public hygiene, evals)
> come from the plugin. This file holds only what is specific to Snapo.
> Living state, decisions and next steps: `CONTEXT.md`.

## What
Snapo is a poker strategy trainer: short daily sessions (50 decisions a day), one clear
answer per spot, instant feedback and streaks. Strategy training only — no real money.

## Stack
React 18 + TypeScript + Vite + Tailwind / shadcn-ui (mobile-first web app) ·
Supabase (Postgres + row-level security, DB triggers, Edge Functions) · Vercel.

## Commands
| Step | Command | In CI |
|------|---------|-------|
| Install | `npm ci` | yes |
| Dev server | `npm run dev` (port 8080) | — |
| Build | `npm run build` | yes |
| Lint | `npm run lint` | yes |
| Type-check | `npx tsc --noEmit -p tsconfig.app.json` | yes |
| Unit tests | `npm test` (Node's built-in runner, TypeScript run directly) | yes |
| Evals | `node <harness>/scripts/run-evals.mjs evals` (coach suites need `ANTHROPIC_API_KEY`) | yes |
| Rebuild ranges explanations | `node scripts/ranges/build.ts` | — |
| Rebuild coach data | `node scripts/build-strategy-chunks.mjs` · `node scripts/build-coach-evals.mjs` | — |
| Public check | `node <harness>/scripts/check-public.mjs --all` | yes |
| DB regression guards | `node tests/regression-guards.js` (needs a `.env` pointing to a Supabase project) | no |
| Local Supabase | `npx supabase start` · `npx supabase db push` | — |

## Invariants (never break)
- **Answers stay server-side.** Correct preflop answers never reach the client before the
  user answers (`game_hands_secure` view). Postflop answers ship in static drill data, by design.
- **The client never writes progression data.** Edge Functions + DB triggers only.
- **Daily limits are server-side.** 50 preflop + 50 postflop hands a day, separate counters,
  reset at the user's local midnight (`profiles.timezone`). Relogging can't bypass them.
- **Streak and XP (preflop only)** change only through DB triggers: streak +1 on completing
  50 hands, reset on a missed day; +100 XP once per calendar day.
- **Row-level security** on every table: users only see their own data.
- **Admin actions** (`is_admin_action = true`) never affect user progression or analytics.

## Map
| Path | Purpose |
|------|---------|
| `src/pages/Preflop.tsx`, `PostflopDrill.tsx` | Training loops |
| `src/pages/Home.tsx`, `Profile.tsx` | Mode selector, stats and streak |
| `src/lib/serverApi.ts` | Client wrapper around Edge Functions |
| `src/config/game.ts` | Game constants — keep in sync with Edge Functions |
| `src/contexts/AuthContext.tsx`, `src/pages/Auth.tsx` | Auth (email one-time code only) |
| `src/data/completeRanges.json` | Preflop ranges used for grading and by the coach (audited by `scripts/audit-ranges.py`; copied into `supabase/functions/_shared/ranges-data.ts`). Explanations are generated from the actions: `node scripts/ranges/build.ts` |
| `supabase/functions/_shared/coach-core.ts`, `coach-handler.ts` | AI coach: exact range lookup tool, strategy retrieval, model loop; request handling (testable) |
| `supabase/functions/` | Edge Functions: `coach-answer`, `generate-spots`, `validate-answer`, `validate-postflop-answer`, `generate-explanations`, `delete-account`, admin resets |
| `supabase/migrations/` | Database schema |
| `docs/PRD.md` | Product requirements |
| `docs/STATE_MACHINE.md` | Schema, state transitions, row-level security |
| `docs/poker/` | Strategy framework (ranges mindset, 3-bet / 4-bet, postflop) |
| `specs/` | Feature specs (harness layer 3) |
| `tests/` | SQL acceptance tests and DB regression guards |

## Strategy questions
For questions like "is KJs a call here?", use `docs/poker/SNAPO_RANGES_MINDSET.md` and the
ranges JSON. Always give a clear default action — never "it depends" without a recommendation.

## Models
Model ceiling: opus (see the harness `rules/50-model-routing.md`). Coach answers: `claude-haiku-5-5`
(override with `COACH_MODEL`); coach eval judge: `claude-sonnet-5-5`.

## Environment
Variables are listed in `.env.example`. Never commit real values or a project ID.
Edge Function secrets: `ANTHROPIC_API_KEY` (coach), optional `COACH_MODEL`.
