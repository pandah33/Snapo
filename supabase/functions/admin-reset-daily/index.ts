/**
 * ADMIN-ONLY DAILY RESET ENDPOINT
 *
 * Strict server-side endpoint for resetting daily hand limits.
 *
 * SECURITY:
 * - Only users with role === "admin" can call this
 * - All non-admin requests are rejected with 403
 * - Role check performed server-side (never trust client)
 *
 * DOES:
 * - Reset hands_today to 0
 * - Reset last_hand_date to null
 *
 * DOES NOT:
 * - Modify streak count
 * - Modify streak dates
 * - Grant XP
 * - Affect learning/correctness tracking
 * - Affect analytics (admin actions are tagged)
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.89.0'
import { handleCorsPreflightRequest, createCorsResponse } from '../_shared/cors.ts'
import { safeLog, safeLogError, LogEvent } from '../_shared/logger.ts'

interface AdminResetResponse {
  success: boolean
  user_id?: string
  reset_at?: string
  message?: string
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
      safeLog(LogEvent.AUTH_MISSING, { endpoint: 'admin-reset-daily' })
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
      safeLogError(LogEvent.AUTH_INVALID, authError || new Error('No user'), { endpoint: 'admin-reset-daily' })
      return createCorsResponse(
        { success: false, error: 'Authentication failed' },
        401,
        origin
      )
    }

    // CRITICAL: Call database function which performs server-side role check
    // This function will reject non-admin users with an error
    const { data, error } = await supabaseClient.rpc('admin_reset_daily_limit')

    if (error) {
      safeLogError(LogEvent.ADMIN_UNAUTHORIZED, error, { endpoint: 'admin-reset-daily', userId: user.id })
      return createCorsResponse(
        { success: false, error: 'Failed to reset daily limit' },
        403,
        origin
      )
    }

    safeLog(LogEvent.ADMIN_ACTION, { endpoint: 'admin-reset-daily', userId: user.id, action: 'reset_daily' })

    // Success response from database function
    return createCorsResponse(data, 200, origin)
  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'admin-reset-daily' })
    return createCorsResponse(
      { success: false, error: 'Internal server error' },
      500,
      origin
    )
  }
})
