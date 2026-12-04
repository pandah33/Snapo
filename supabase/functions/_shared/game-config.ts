/**
 * Snapo Game Configuration for Edge Functions
 *
 * This is the single source of truth for game constants used by Supabase Edge Functions.
 *
 * ⚠️ IMPORTANT: Must be kept in sync with src/config/game.ts
 * ⚠️ If you change DAILY_HANDS_REQUIRED or DAILY_POSTFLOP_HANDS_REQUIRED, you must also update:
 *    1. src/config/game.ts - Client-side config
 *    2. Database migrations (create new migration to update hardcoded values)
 *       - check_daily_limit_reached() function
 *       - check_postflop_daily_limit_reached() function
 *       - update_user_streak() trigger function
 */

export const GAME_CONFIG = {
  // Daily preflop hands (8 hands/day in unified session)
  DAILY_HANDS_REQUIRED: 8,

  // Daily postflop hands (2 hands/day in unified session)
  DAILY_POSTFLOP_HANDS_REQUIRED: 2,

  // Total daily hands (8 preflop + 2 postflop)
  DAILY_TOTAL_REQUIRED: 10,

  // XP awarded for completing daily set
  XP_PER_DAILY_COMPLETION: 100,
} as const;
