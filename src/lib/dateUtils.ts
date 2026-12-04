/**
 * Date utility functions for day key computation
 *
 * IMPORTANT: Server-side truth vs client-side utilities
 *
 * DATABASE (SERVER-SIDE TRUTH):
 * - Uses user-local timezone via get_user_current_date(user_id)
 * - Maintains hands_today counter in profiles table
 * - Determines day boundaries using profiles.timezone field
 * - Client MUST read from profiles.hands_today, not calculate independently
 *
 * CLIENT-SIDE (LIMITED USE):
 * - getUtcDayKey() returns UTC day for legacy features (e.g., session deletion)
 * - DO NOT use for daily hand tracking - that's server-side only
 * - For daily progress, always call getDailyProgress() which reads from database
 */

/**
 * Get the current UTC day key in ISO format (YYYY-MM-DD)
 *
 * WARNING: This uses UTC timezone, but the SERVER uses USER-LOCAL timezone
 * for daily hand tracking. Do NOT use this for daily progress calculations.
 *
 * Only use this for:
 * - Legacy session table queries
 * - Features that explicitly require UTC day boundaries
 *
 * For daily hand tracking, use getDailyProgress() instead.
 *
 * @returns UTC day key as ISO string (e.g., "2026-01-10")
 */
export function getUtcDayKey(): string {
  return new Date().toISOString().split('T')[0];
}
