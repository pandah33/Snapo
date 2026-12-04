/**
 * ADMIN-ONLY STREAK & DAILY PROGRESS RESET ENDPOINT
 *
 * Strict server-side endpoint for resetting streak AND daily progress.
 *
 * SECURITY:
 * - Only users with role === "admin" can call this
 * - All non-admin requests are rejected with 403
 * - Role check performed server-side (never trust client)
 *
 * DOES:
 * - Reset hands_today to 0
 * - Reset last_hand_date to null
 * - Reset current_streak to 0
 * - Reset last_session_date to null
 *
 * DOES NOT:
 * - Modify best_streak (historical record)
 * - Modify total_xp (cumulative progress)
 * - Modify total_sessions (lifetime counter)
 * - Grant XP
 * - Affect learning/correctness tracking
 * - Affect analytics (admin actions are tagged)
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.89.0'
import { handleCorsPreflightRequest, createCorsResponse } from '../_shared/cors.ts'
import { safeLog, safeLogError, LogEvent } from '../_shared/logger.ts'

interface AdminResetStreakResponse {
  success: boolean
  user_id?: string
  reset_at?: string
  message?: string
  profile?: {
    hands_today: number
    last_hand_date: string | null
    current_streak: number
    best_streak: number
    last_session_date: string | null
    total_xp: number
  }
  error?: string
}

Deno.serve(async (req) => {
  const origin = req.headers.get('Origin')

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return handleCorsPreflightRequest(req)
  }

  try {
    // Extract JWT token from Authorization header
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      safeLog(LogEvent.AUTH_MISSING, { endpoint: 'admin-reset-streak' })
      return createCorsResponse(
        { success: false, error: 'Missing authorization header' },
        401,
        origin
      )
    }

    // Create Supabase client with user's JWT
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: authHeader },
        },
      }
    )

    // Verify user is authenticated
    const {
      data: { user },
      error: authError,
    } = await supabaseClient.auth.getUser()

    if (authError || !user) {
      safeLogError(LogEvent.AUTH_INVALID, authError || new Error('No user'), { endpoint: 'admin-reset-streak' })
      return createCorsResponse(
        { success: false, error: 'Authentication failed' },
        401,
        origin
      )
    }

    // CRITICAL: Call database function which performs server-side role check
    // This function will reject non-admin users with an error
    const { data, error } = await supabaseClient.rpc('admin_reset_streak_and_progress')

    if (error) {
      safeLogError(LogEvent.ADMIN_UNAUTHORIZED, error, { endpoint: 'admin-reset-streak', userId: user.id })
      return createCorsResponse(
        { success: false, error: 'Failed to reset streak and progress' },
        403,
        origin
      )
    }

    safeLog(LogEvent.ADMIN_ACTION, { endpoint: 'admin-reset-streak', userId: user.id, action: 'reset_streak' })

    // Success response from database function
    return createCorsResponse(data, 200, origin)
  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'admin-reset-streak' })
    return createCorsResponse(
      { success: false, error: 'Internal server error' },
      500,
      origin
    )
  }
})
