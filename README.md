# Snapo — daily poker training, one decision at a time

Snapo is a mobile-first web app that trains poker decisions the way language apps train vocabulary: short daily sessions, instant feedback, streaks.

I built it as a side project, as a Head of Product working with AI coding agents. The repo is as much about **how** it is built (the agent workflow and its guardrails) as about the app itself.

---

## The problem

Most poker study tools are built for grinders: dense solver outputs, hour-long sessions, no habit loop. Recreational tournament players want to get better, but they don't open a solver.

**Bet:** a daily 50-hand drill with clear, opinionated answers ("open / fold / 3-bet", never "it depends") builds better instincts than occasional deep study.

## What the app does

- **Preflop trainer**: hands generated server-side from validated ranges (open, defend vs open, short-stack shove) across the six positions, with easy and hard modes.
- **Postflop trainer**: 1,000 curated drills (BTN vs BB and BB vs BTN).
- **Instant feedback**: the correct action and a short explanation after every hand, plus a review of the hands you missed at the end of the session.
- **Habit loop**: 50 hands a day, streaks, XP, and accuracy by position.
- **Learn section**: range charts and the "ranges mindset" behind them.

## Product decisions worth noting

| Decision | Why |
|---|---|
| Correct preflop answers never reach the client before you answer | Otherwise the trainer can be "solved" from the browser; validation happens in server functions |
| Daily limit enforced server-side, reset at the user's local midnight | Logging out and back in can't game streaks; the habit stays honest |
| Opinionated single answer per spot | Learners need a default action; nuance comes later |
| Static postflop drills, client-side answers | Accepted trade-off: the content is fixed, so speed matters more than secrecy |
| Admin actions excluded from analytics | Testing never pollutes real progression data |

## Data & ranges

- `src/data/completeRanges.json`: about 4,200 preflop decisions (hand × position × spot × stack), the single source for grading, explanations and the coach.
- `scripts/audit-ranges.py` and `scripts/fix-ranges.py`: consistency checks on the ranges (no holes, no contradictions between positions).
- `docs/poker/`: the strategy behind the data (white paper, ranges mindset, 3-bet and 4-bet guides, postflop references).

## Architecture

```
React 18 + TypeScript + Vite + Tailwind/shadcn   (mobile-first SPA)
        │
        ▼
Supabase
  ├─ Postgres + Row Level Security   (each user sees only their own data)
  ├─ DB triggers                     (streaks / XP: the client never writes progression)
  └─ Edge Functions                  (generate-spots, validate-answer, validate-postflop-answer,
                                      generate-explanations, auth rate-limit, GDPR delete-account…)
```

`docs/STATE_MACHINE.md` describes the schema, state transitions and security rules. `docs/PRD.md` covers scope and what remains.

## How it's built: the AI workflow

I'm a product person, not a full-time engineer. Snapo is built with AI agents inside
**[ai-dev-harness](https://github.com/pandah33/ai-dev-harness)**, a reusable harness I use across projects:

- **Specs first**: every change starts as a spec in `specs/` with testable acceptance criteria.
- **Builder and judges**: one agent implements the spec; independent judge agents review the
  diff against the spec, for code quality, and for anything going public.
- **Guardrails**: no direct pushes to `main`, a public-hygiene scan on every commit, and a
  shared CI gate on every pull request.
- **Living context**: `CLAUDE.md` holds the project's invariants, `CONTEXT.md` its current
  state and decisions.
- **Project tests**: SQL acceptance tests and database regression guards in `tests/`.

## Roadmap

- [ ] **AI coach with retrieval and evals.** Answer free-form questions ("AJo on the CO facing a 3-bet?") grounded in Snapo's own ranges, then measure answer accuracy against those ranges with an automated eval suite.
- [x] **Simpler sign-in.** Email one-time code only.
- [ ] **Public deployment.**
- [ ] **Full CI gate.** Lint and type-check in CI (specs 001 and 002), then end-to-end tests.

## Run locally

```bash
npm install
cp .env.example .env   # set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev            # http://localhost:8080
```

Backend: `npx supabase start`, then `npx supabase db push`.

---

*Snapo is a training tool for poker strategy. It involves no real money.*
