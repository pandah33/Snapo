# Snapo PRD (Product Requirements Document)

**Status:** MVP Feature-Complete
**Last Updated:** 2026-03-05

---

## Executive Summary

Snapo is a poker training web app helping players improve preflop and postflop decisions through daily practice sessions with instant feedback. TikTok-style swipe interface, streak tracking, and gamified progression.

---

## What's Implemented

### Core Gameplay — Preflop
- [x] Hand generation from server (`generate-spots` Edge Function)
- [x] Spot types: OPEN, DEFEND_VS_OPEN, SHOVE
- [x] Server-side answer validation (correct answers never sent to client)
- [x] Live feedback with correct action + explanation
- [x] 6-position selector (UTG, HJ, CO, BTN, SB, BB)
- [x] Difficulty selector (easy/hard mode, saved to localStorage)
- [x] 50 hands/day daily limit (server-enforced)
- [x] Completion screen with wrong hands review
- [x] In-session correct streak animation (3/5/10/15+ consecutive correct)

### Core Gameplay — Postflop
- [x] 1000 static drills (500 BTN-vs-BB + 500 BB-vs-BTN)
- [x] Data files: `postflopDrillsData.ts` (245KB) + `postflopBBDrillsData.ts` (258KB)
- [x] Perspective filter (BTN vs BB / BB vs BTN / All)
- [x] 3-action choices per perspective
- [x] Server validation via `validate-postflop-answer` Edge Function
- [x] 50 hands/day postflop limit (separate from preflop, server-enforced)
- [x] Completion screen with correct count + wrong hands review
- [x] Postflop table visualization with board cards

### Progression System
- [x] Daily streak tracking (preflop only — increments at 50 hands, resets on missed day)
- [x] Best streak tracking (never decreases)
- [x] XP awards (preflop only — +100 XP at daily completion, DB trigger)
- [x] Daily counters reset at user's local midnight (timezone-aware)
- [x] Server-side state machine enforcement (client never writes progression)

### User Interface
- [x] Mode selector home page (Preflop / Postflop)
- [x] Profile page with streak card, accuracy by position, session counters
- [x] Landing page with CTA
- [x] Onboarding flow (5 screens for new users)
- [x] Learn page with complete preflop ranges reference
- [x] Terms & Privacy pages

### Authentication
- [x] ~~Google OAuth login~~ (removed in spec 003: email one-time code only)
- [x] Email OTP passwordless login (6-digit code)
- [x] Session management with JWT refresh
- [x] Rate limiting on auth endpoints
- [x] Auto timezone sync on login
- [x] Protected routes (redirect to `/auth` if unauthenticated)

### Admin System
- [x] Admin role detection (server-side `has_role()`)
- [x] Admin reset daily counters (Cmd+Shift+R keyboard shortcut)
- [x] Admin reset streak
- [x] Admin session tagging (`is_admin_action = true`)
- [x] Admin exclusion from analytics and streak updates

### Technical Infrastructure
- [x] Database schema with 8+ migrations and triggers
- [x] RLS policies for user data isolation
- [x] 8 production Edge Functions
- [x] Secure view (`game_hands_secure`) hiding correct answers
- [x] Rate limiting (100 req/min per user)
- [x] GDPR account deletion + data export

---

## Known Issues & Improvements

### Bugs
- [ ] `CompletionScreen` "Back to Home" navigates to `/` (landing page) instead of `/home` (mode selector)
- [ ] XP is awarded by DB trigger but NOT displayed in Profile page (only shown as badge in CompletionScreen)
- [ ] Admin user deletion in Admin page is stubbed (shows "Not Available" toast)
- [ ] `sessions` table exists but nothing writes to it (game_hands.session_id always NULL)

### UX Improvements
- [ ] Language consistency (some French, some English strings remain mixed)
- [ ] Postflop could benefit from server-side answer hiding (currently client-side static data)
- [ ] Settings persistence (sound on/off, theme — currently not persisted)
- [ ] PWA / mobile install support

### Nice-to-Have (Post-MVP)
- [ ] Social features (leaderboards, challenges)
- [ ] Advanced analytics (win rate trends, detailed breakdowns)
- [ ] Multiple stack size variations
- [ ] Custom training sessions (pick specific spot types)
- [ ] Full i18n localization framework
- [ ] Results/history page for past sessions

---

## Architecture Overview

```
Client (React + Vite)
  └─ src/pages/Preflop.tsx          → Main preflop game loop
  └─ src/pages/PostflopDrill.tsx    → Main postflop game loop
  └─ src/lib/serverApi.ts           → All API calls
  └─ src/config/game.ts             → Game constants

Server (Supabase)
  └─ Edge Functions
     ├─ generate-spots              → Preflop hand generation
     ├─ validate-answer             → Preflop answer validation
     ├─ validate-postflop-answer    → Postflop answer validation
     ├─ admin-reset-daily           → Reset daily counters
     ├─ admin-reset-streak          → Reset streak + progress
     ├─ auth-rate-limit             → Auth rate limiting
     ├─ delete-account              → GDPR deletion
     └─ generate-explanations       → Template-based explanations
  └─ Database
     ├─ profiles                    → Progression hub (streak, XP, daily counters)
     ├─ game_hands                  → Individual hand records
     ├─ user_roles                  → Role-based access (admin/user)
     ├─ user_statistics             → Aggregated performance metrics
     ├─ user_position_statistics    → Position-specific accuracy
     ├─ rate_limits                 → API rate limiting
     └─ auth_events                 → Auth audit log
  └─ Triggers
     ├─ increment_hands_today()     → Preflop daily counter
     ├─ increment_postflop_hands_on_insert() → Postflop daily counter
     ├─ update_user_streak()        → Streak + XP (preflop only)
     └─ update_user_statistics()    → Stats aggregation
```

---

## Game Constants

| Constant | Value | Location |
|----------|-------|----------|
| `DAILY_HANDS_REQUIRED` | 50 | `src/config/game.ts` + Edge Functions |
| `DAILY_POSTFLOP_HANDS_REQUIRED` | 50 | `src/config/game.ts` + Edge Functions |
| `XP_PER_DAILY_COMPLETION` | 100 | `src/config/game.ts` |

**Sync rule:** `src/config/game.ts` must stay in sync with `supabase/functions/_shared/game-config.ts`

---

*Last updated: 2026-03-05*
