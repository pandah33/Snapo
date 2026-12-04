import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";
import { handleCorsPreflightRequest, createCorsResponse } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";

/**
 * GDPR: Delete Account Edge Function
 *
 * Permanently deletes a user's account and ALL associated data.
 *
 * Deletion cascade (via ON DELETE CASCADE):
 * - auth.users (deleted directly) cascades to:
 *   - profiles -> sessions, daily_completions, xp_awards, streak_transitions
 *   - game_hands
 *   - user_statistics
 *   - user_position_statistics
 *   - user_roles
 *
 * Tables NOT deleted (no user_id FK):
 * - rate_limits (ephemeral, keyed by identifier)
 * - auth_events (admin audit trail)
 */

// Add DELETE_ACCOUNT event to logger
const ACCOUNT_DELETE_START = 'ACCOUNT_DELETE_START';
const ACCOUNT_DELETE_SUCCESS = 'ACCOUNT_DELETE_SUCCESS';
const ACCOUNT_DELETE_ERROR = 'ACCOUNT_DELETE_ERROR';

serve(async (req) => {
  const origin = req.headers.get('Origin');

  if (req.method === 'OPTIONS') {
    return handleCorsPreflightRequest(req);
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return createCorsResponse({ error: 'Method not allowed' }, 405, origin);
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    // Create client with service role for admin operations
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    // Get user from auth token
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      safeLog(LogEvent.AUTH_MISSING, { endpoint: 'delete-account' });
      return createCorsResponse({ error: 'Unauthorized' }, 401, origin);
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      safeLogError(LogEvent.AUTH_INVALID, authError || new Error('No user'), { endpoint: 'delete-account' });
      return createCorsResponse({ error: 'Unauthorized' }, 401, origin);
    }

    const userId = user.id;

    safeLog(ACCOUNT_DELETE_START as LogEvent, {
      endpoint: 'delete-account',
      userId
    });

    // Verify user exists before deletion
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('id, created_at')
      .eq('id', userId)
      .single();

    if (profileError || !profile) {
      safeLogError(ACCOUNT_DELETE_ERROR as LogEvent, profileError || new Error('Profile not found'), {
        endpoint: 'delete-account',
        userId
      });
      return createCorsResponse({ error: 'User profile not found' }, 404, origin);
    }

    // Delete the auth user using admin API
    // This will cascade delete all user data due to ON DELETE CASCADE
    const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(userId);

    if (deleteError) {
      safeLogError(ACCOUNT_DELETE_ERROR as LogEvent, deleteError, {
        endpoint: 'delete-account',
        userId
      });
      return createCorsResponse({
        error: 'Failed to delete account',
        details: deleteError.message
      }, 500, origin);
    }

    safeLog(ACCOUNT_DELETE_SUCCESS as LogEvent, {
      endpoint: 'delete-account',
      userId
    });

    return createCorsResponse({
      success: true,
      message: 'Account and all associated data have been permanently deleted'
    }, 200, origin);

  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'delete-account' });
    return createCorsResponse({ error: 'Internal server error' }, 500, origin);
  }
});
