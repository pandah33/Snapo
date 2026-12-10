# Snapo — Database & State Architecture

**Last Updated**: 2026-03-05
**Purpose**: Complete description of how user progression is stored and enforced

---

## 1. Tables & Purpose

### 1.1 `profiles`
- **Purpose**: Primary user progression hub. Stores streak, daily limits, XP, timezone.
- **Written by**: Server only (DB triggers on `game_hands` + admin RPC functions)
- **Source of truth**: YES — Canonical source for all user progression state

### 1.2 `game_hands`
- **Purpose**: Individual hand records. Each row = one poker decision.
- **Written by**:
  - `generate-spots` Edge Function (INSERT preflop hands with `correct_action`)
  - `validate-answer` Edge Function (UPDATE preflop: `user_action`, `is_correct`, `answered_at`)
  - `validate-postflop-answer` Edge Function (INSERT postflop hands with `street='flop'`)
- **Source of truth**: YES — Authoritative record of all user decisions

### 1.3 `user_roles`
- **Purpose**: Role-based access control. Maps users to roles (admin/user).
- **Written by**: Database administrator only
- **Source of truth**: YES — Canonical source for admin identification

### 1.4 `user_statistics`
- **Purpose**: Aggregated performance metrics (overall and per-spot-type).
- **Written by**: `update_user_statistics()` trigger (auto-updated on game_hands changes)
- **Source of truth**: DERIVED — Calculated from `game_hands`

### 1.5 `user_position_statistics`
- **Purpose**: Position-specific accuracy breakdown (BTN, CO, HJ, etc.).
- **Written by**: `update_user_statistics()` trigger
- **Source of truth**: DERIVED — Calculated from `game_hands`

### 1.6 `sessions`
- **Purpose**: Session grouping. **Currently unused** — nothing writes to it.
- **Source of truth**: NO — Not used for progression

### 1.7 `rate_limits`
- **Purpose**: API rate limiting (100 req/min per user).
- **Written by**: `check_rate_limit()` RPC
- **Source of truth**: YES — Enforces rate limits server-side

### 1.8 `auth_events`
- **Purpose**: Authentication event logging.
- **Written by**: nothing since spec 006 (the `auth-rate-limit` Edge Function was removed); kept for history
- **Source of truth**: YES — Audit log

---

## 2. Schema Details

### 2.1 `profiles` Table

| Field | Type | Default | Purpose |
|-------|------|---------|---------|
| `id` | UUID (PK) | — | FK to auth.users |
| `username` | TEXT | — | Display name |
| `timezone` | TEXT | 'UTC' | User's local timezone (auto-synced from browser) |
| **Streak Fields** |
| `current_streak` | INTEGER | 0 | Consecutive days of preflop 50-hand completion |
| `best_streak` | INTEGER | 0 | Historical best (never decreases) |
| `last_session_date` | DATE | — | Last date user answered ANY hand |
| `last_completed_day` | DATE | — | Last date user completed 50 preflop hands (idempotency key) |
| **Daily Counter Fields** |
| `hands_today` | INTEGER | 0 | Preflop hands answered today (resets at local midnight) |
| `last_hand_date` | TIMESTAMPTZ | — | Timestamp of last preflop hand (for day rollover detection) |
| `postflop_hands_today` | INTEGER | 0 | Postflop hands answered today |
| `postflop_last_hand_date` | DATE | — | Date of last postflop hand |
| **XP Fields** |
| `xp` | INTEGER | 0 | Total XP earned (+100 per preflop daily completion) |
| `xp_awarded_today` | BOOLEAN | false | Whether XP was awarded today |
| `xp_awarded_at` | TIMESTAMPTZ | — | When XP was last awarded |
| **Other** |
| `correct_streak` | INTEGER | 0 | Consecutive correct answers in current session |
| `total_sessions` | INTEGER | 0 | Lifetime session count (minimal usage) |
| `created_at` | TIMESTAMPTZ | now() | Profile creation |
| `updated_at` | TIMESTAMPTZ | now() | Last modification |

### 2.2 `game_hands` Table

| Field | Type | Default | Purpose |
|-------|------|---------|---------|
| `id` | UUID (PK) | gen_random_uuid() | Hand record ID |
| `user_id` | UUID | — | FK to auth.users |
| `session_id` | UUID | — | Session grouping (currently unused) |
| `street` | poker_street | 'preflop' | 'preflop' or 'flop' (postflop uses 'flop') |
| `spot_type` | TEXT | — | OPEN, SHOVE, DEFEND_VS_OPEN |
| `hand_notation` | TEXT | — | e.g., "AKo", "22" |
| `hero_position` | TEXT | — | BTN, CO, HJ, SB, BB, UTG |
| `villain_position` | TEXT | — | Nullable for OPEN spots |
| `stack_bb` | DECIMAL | — | Effective stack in big blinds |
| `num_players` | INTEGER | 9 | Number of players |
| `facing_action` | facing_action_type | 'none' | Action hero faces |
| `facing_amount_bb` | DECIMAL | — | Size of facing action |
| `correct_action` | player_action | — | Server-side correct answer |
| `correct_sizing_bb` | DECIMAL | — | Correct sizing |
| `user_action` | player_action | — | User's submitted answer |
| `user_sizing_bb` | DECIMAL | — | User's sizing |
| `is_correct` | BOOLEAN | — | Whether answer matched |
| `explanation` | TEXT | — | Educational feedback |
| `board_cards` | TEXT[] | [] | Board cards (postflop) |
| `pot_bb` | DECIMAL | — | Pot size in BB (postflop) |
| `is_admin_action` | BOOLEAN | false | Tags admin test sessions |
| `created_at` | TIMESTAMPTZ | now() | Hand creation |
| `answered_at` | TIMESTAMPTZ | — | When user answered |

### 2.3 `game_hands_secure` (View)
Same as `game_hands` but hides `correct_action`, `correct_sizing_bb`, `explanation` when `answered_at IS NULL`. Prevents client from seeing preflop answers before submission.

---

## 3. Triggers & Logic

### 3.1 Preflop Daily Counter: `increment_hands_today()`
- **Fires**: BEFORE UPDATE on `game_hands` (when `user_action` transitions from NULL to set)
- **Logic**:
  - If `last_hand_date < today` (user's timezone) → Reset `hands_today = 1`
  - If `last_hand_date = today` → `hands_today += 1`
- **Admin**: Tags hand with `is_admin_action = true` if user is admin

### 3.2 Postflop Daily Counter: `increment_postflop_hands_on_insert()`
- **Fires**: BEFORE INSERT on `game_hands` (when `street != 'preflop'` and `user_action IS NOT NULL`)
- **Logic**:
  - If `postflop_last_hand_date < today` → Reset `postflop_hands_today = 1`
  - If `postflop_last_hand_date = today` → `postflop_hands_today += 1`

### 3.3 Streak & XP: `update_user_streak()`
- **Fires**: AFTER UPDATE on `game_hands` (preflop only)
- **Conditions** (ALL must be true):
  - `user_action IS NOT NULL`
  - User is NOT admin
  - `hands_today >= 50`
  - `last_completed_day < today`
- **Streak logic**:
  - First time (`last_completed_day IS NULL`) → `current_streak = 1`
  - Yesterday completed → `current_streak += 1`
  - Missed day(s) → `current_streak = 1` (reset)
  - `best_streak = GREATEST(current_streak, best_streak)`
- **XP**: Awards +100 XP (idempotent via `xp_awarded_today`)

### 3.4 Statistics: `update_user_statistics()`
- **Fires**: On `game_hands` changes
- **Skips**: Admin users
- **Updates**: `user_statistics` and `user_position_statistics` tables

### 3.5 Daily Limit Checks
- `check_daily_limit_reached(user_id)` → Returns true if `hands_today >= 50`
- `check_postflop_daily_limit_reached(user_id)` → Returns true if `postflop_hands_today >= 50`
- Both use `get_user_current_date(user_id)` for timezone-aware date comparison

### 3.6 Timezone
- User timezone stored in `profiles.timezone`, auto-synced from browser on login
- All date comparisons use `get_user_current_date(user_id)` which converts to user's local timezone
- Daily counters reset at user's local midnight (no cron job — automatic on first hand of new day)

---

## 4. Admin Isolation

### How Admin Users Are Identified
- `user_roles` table maps `user_id → role`
- `has_role(_role, _user_id)` RPC (SECURITY DEFINER)
- Checked in: DB triggers, admin RPC functions, client-side `useUserRole()` hook

### Admin vs Normal User Behavior
| Behavior | Normal User | Admin |
|----------|-------------|-------|
| Streak updates | YES | NO (trigger exits early) |
| XP awards | YES | NO |
| Statistics tracking | YES | NO (trigger exits early) |
| Daily counter increments | YES | YES (allows testing) |
| `is_admin_action` flag | false | true |
| Analytics view inclusion | YES | NO (filtered out) |

### Admin RPC Functions
- `admin_reset_daily_limit()` → Resets both preflop + postflop daily counters
- `admin_reset_streak_and_progress()` → Resets streak + daily progress (preserves `best_streak` and `xp`)

---

## 5. Invariants

| # | Invariant | Enforcement |
|---|-----------|-------------|
| 1 | Daily counter resets at user's local midnight | `increment_hands_today()` trigger + `get_user_current_date()` |
| 2 | Streak only awarded on 50-hand preflop completion | `update_user_streak()` trigger (idempotent via `last_completed_day`) |
| 3 | Best streak never decreases | `GREATEST()` in trigger |
| 4 | XP once per calendar day | Idempotent via `xp_awarded_today` |
| 5 | Relog cannot bypass limits | All state in database, not session |
| 6 | Admin actions excluded from analytics | Multi-layer: trigger skip + `is_admin_action` flag + analytics view filter |
| 7 | Preflop correct answers hidden pre-submission | `game_hands_secure` view + `generate-spots` omits from response |

---

## 6. Edge Functions

| Function | Method | Purpose |
|----------|--------|---------|
| `generate-spots` | POST | Generate preflop hand from server-side ranges, store in DB |
| `validate-answer` | POST | Validate preflop answer, update game_hands, trigger counters |
| `validate-postflop-answer` | POST | Validate postflop answer, insert game_hands record |
| `admin-reset-daily` | POST | Reset preflop + postflop daily counters (admin only) |
| `admin-reset-streak` | POST | Reset streak + daily progress (admin only) |
| `delete-account` | POST | GDPR account deletion |
| `generate-explanations` | POST | Template-based hand explanations |

All production functions enforce: JWT auth, rate limit (100 req/min), daily limit check, service role key.

---

## 7. Migrations (Chronological)

| Migration | Purpose |
|-----------|---------|
| `20260106000000_add_user_statistics.sql` | Statistics tables and triggers |
| `20260106000001_add_streak_tracking.sql` | Initial streak system |
| `20260109000000_add_xp_and_daily_tracking.sql` | XP fields and daily counter |
| `20260109000001_add_admin_daily_reset.sql` | Admin isolation and reset |
| `20260109000002_add_xp_awarded_date.sql` | XP idempotency field |
| `20260110000000_add_admin_reset_streak.sql` | Admin streak reset |
| `20260110000000_fix_streak_validation_50_hands.sql` | Refactor streak to 50-hand requirement |
| `20260110000001_fix_has_role_parameter_order.sql` | Fix admin role check |
| `20260110000003_add_user_timezone_and_enforce_daily_limit.sql` | User timezone support |
| `20260124000006_*` (and later) | Postflop support, correct_streak, board_cards, etc. |

---

*Last updated: 2026-03-05*
