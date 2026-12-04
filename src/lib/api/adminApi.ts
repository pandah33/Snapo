/**
 * Admin API - Server functions for admin-only operations
 *
 * SECURITY: All functions in this file require admin role.
 * Role checks are performed server-side (never trust client).
 */

import { invokeWithAuthRetry, handleResultError, type ApiResult } from './utils';

// ============================================================================
// Admin API Functions
// ============================================================================

/**
 * ADMIN-ONLY: Reset daily hand limit
 *
 * SECURITY:
 * - Only users with role === "admin" can call this
 * - All non-admin calls are rejected server-side with 403
 * - Role check performed server-side (never trust client)
 */
export interface AdminResetResult extends ApiResult {
  message?: string;
}

export async function adminResetDailyLimit(): Promise<AdminResetResult> {
  try {
    const { data, error, response } = await invokeWithAuthRetry<AdminResetResult>(
      'admin-reset-daily',
      {}
    );

    if (error) {
      return handleResultError<AdminResetResult>(
        error,
        response,
        'adminResetDailyLimit',
        'Failed to reset daily limit'
      );
    }

    return data || { success: false, error: 'No response from server' };
  } catch (err) {
    console.error('[adminResetDailyLimit] Unexpected error:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

/**
 * ADMIN-ONLY: Reset streak and daily progress
 *
 * SECURITY:
 * - Only users with role === "admin" can call this
 * - All non-admin calls are rejected server-side with 403
 * - Role check performed server-side (never trust client)
 *
 * RESETS:
 * - hands_today to 0
 * - last_hand_date to null
 * - current_streak to 0
 * - last_session_date to null
 *
 * DOES NOT RESET:
 * - best_streak (historical record)
 * - total_xp (cumulative progress)
 * - total_sessions (lifetime counter)
 */
export interface AdminResetStreakResult extends ApiResult {
  message?: string;
  profile?: {
    hands_today: number;
    last_hand_date: string | null;
    current_streak: number;
    best_streak: number;
    last_session_date: string | null;
    total_xp: number;
  };
}

export async function adminResetStreak(): Promise<AdminResetStreakResult> {
  try {
    const { data, error, response } = await invokeWithAuthRetry<AdminResetStreakResult>(
      'admin-reset-streak',
      {}
    );

    if (error) {
      return handleResultError<AdminResetStreakResult>(
        error,
        response,
        'adminResetStreak',
        'Failed to reset streak and progress'
      );
    }

    return data || { success: false, error: 'No response from server' };
  } catch (err) {
    console.error('[adminResetStreak] Unexpected error:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}
