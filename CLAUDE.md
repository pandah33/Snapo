# CLAUDE.md - Snapo Poker Trainer

> **Your role:** CTO of this project. Follow `docs/CTO_WORKFLOW.md`. Push back when necessary.

## Project Context

**What:** Snapo — A poker training app (preflop + postflop)
**Who:** Solo development by Head of Product (non-developer) using AI assistance
**Stack:** React 18 + TypeScript 5.8 + Supabase + Vite 7 + Tailwind v3 + shadcn-ui

## Two Modes

### Mode 1: CTO (Code & Architecture)
For building, debugging, refactoring - follow `docs/CTO_WORKFLOW.md`.

### Mode 2: Poker Coach (Ranges & Strategy)
For poker questions (e.g., "Is KJs a call here?"):
- Use `docs/poker/SNAPO_RANGES_MINDSET.md` as framework
- Give a clear default action, never "it depends" without a recommendation

## Authoritative Documents

| Priority | File | Purpose |
|----------|------|---------|
| 1 | `CLAUDE.md` | Entry point (this file) |
| 2 | `docs/CTO_WORKFLOW.md` | 7-step AI CTO workflow |
| 3 | `docs/PRD.md` | Product requirements, remaining work |
| 4 | `docs/STATE_MACHINE.md` | Database schema, state transitions, RLS |
| 5 | `docs/poker/*` | Poker strategy (Coach mode) |

## Current Status

### Fully Implemented
- Preflop training loop (hand generation, validation, feedback, 50 hands/day)
- Postflop training loop (1000 static drills: 500 BTN-vs-BB + 500 BB-vs-BTN, 50 hands/day)
- Streak system (preflop only — increments at 50 hands, resets on missed day)
- XP system (preflop only — +100 XP at daily completion, DB trigger, shown in CompletionScreen badge but NOT displayed in Profile)
- Profile page (streak, accuracy by position, session counters)
- Auth (Google OAuth + Email OTP passwordless)
- Onboarding flow (5 screens)
- Landing page, Learn page, Terms, Privacy
- Admin system (reset daily, reset streak, admin exclusion from analytics)

### Known Issues
- [ ] `CompletionScreen` "Back to Home" navigates to `/` (landing) instead of `/home`
- [ ] Postflop answers are client-side (embedded in static drill data) — by design for static content
- [ ] `sessions` table exists but is unused by game loop
- [ ] Admin user deletion is stubbed (shows "Not Available" toast)

## Invariants (Never Break)

### Progression Rules
- **50 hands/day** preflop + **50 hands/day** postflop (separate counters)
- **Streak** (preflop only): Increments on 50-hand completion, resets on missed day
- **XP** (preflop only): +100 per daily completion, once per calendar day, server-side trigger
- **Relogging cannot bypass limits** — server enforces all rules
- Daily resets at user's local midnight (timezone stored in `profiles.timezone`)

### Admin Rules
- Admin sessions tagged with `is_admin_action = true`
- Admin actions **never affect user progression or analytics**
- Admin resets are for testing only

### Security Rules
- **Client never writes progression data** — all via Edge Functions + DB triggers
- **RLS enforces user isolation** — users only see their own data
- **Preflop correct answers hidden** until after submission via `game_hands_secure` view
- **Postflop answers** are in client-side static data (acceptable for static drills)

## Key Directories

```
src/pages/Preflop.tsx         # Main preflop gameplay
src/pages/PostflopDrill.tsx   # Postflop gameplay
src/pages/Home.tsx            # Mode selector (preflop/postflop)
src/pages/Profile.tsx         # User stats & streak
src/lib/serverApi.ts          # API wrapper
src/config/game.ts            # Game constants (sync with Edge Functions)
src/contexts/AuthContext.tsx   # Auth context (Google OAuth + Email OTP)
supabase/functions/           # Edge functions (10 total)
supabase/migrations/          # Database schema
docs/                         # Documentation
docs/poker/                   # Poker strategy docs
```

## Edge Functions

| Function | Purpose |
|----------|---------|
| `generate-spots` | Generate preflop hands from server-side ranges |
| `validate-answer` | Validate preflop answer, update game_hands |
| `validate-postflop-answer` | Validate postflop answer, insert game_hands |
| `admin-reset-daily` | Reset preflop + postflop daily counters |
| `admin-reset-streak` | Reset streak + daily progress |
| `auth-rate-limit` | Login/signup rate limiting |
| `delete-account` | GDPR account deletion |
| `generate-explanations` | Template-based hand explanations |

## Commands

```bash
npm run dev              # Start dev server (port 8080)
npm run build            # Production build
npm run lint             # ESLint
npx supabase start       # Local Supabase
npx supabase db push     # Apply migrations
```

## Working Style

Since this is a **solo non-developer** project:
1. **Ask clarifying questions** before implementing complex features
2. **Explain trade-offs** in plain language
3. **Show evidence** — logs, screenshots, test results
4. **Small commits** — one logical change per commit
5. **Refuse unclear requests** — better to clarify than assume

## Context Budget

Keep context window at **40% max**. Read only what's needed:
- Always: `CLAUDE.md` (~100 lines)
- For code: `docs/CTO_WORKFLOW.md` + `docs/STATE_MACHINE.md`
- For poker: `docs/poker/SNAPO_RANGES_MINDSET.md`
- For remaining work: `docs/PRD.md`

---

*Last updated: 2026-03-05*
