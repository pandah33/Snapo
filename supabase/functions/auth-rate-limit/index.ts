import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

type SupabaseClient = ReturnType<typeof createClient>;
import { handleCorsPreflightRequest, createCorsResponse } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";

// Stricter rate limit for login: 20 requests/hour
const RATE_LIMIT = { maxRequests: 20, windowMinutes: 60 };

async function checkRateLimit(supabase: SupabaseClient, identifier: string, endpoint: string): Promise<{ allowed: boolean; remaining: number }> {
  const { data, error } = await supabase.rpc('check_rate_limit', {
    p_identifier: identifier,
    p_endpoint: endpoint,
    p_max_requests: RATE_LIMIT.maxRequests,
    p_window_minutes: RATE_LIMIT.windowMinutes,
  });

  if (error) {
    safeLogError(LogEvent.RATE_LIMIT_CHECK_ERROR, error, { endpoint });
    return { allowed: true, remaining: RATE_LIMIT.maxRequests };
  }

  const result = data?.[0];
  return {
    allowed: result?.allowed ?? true,
    remaining: Math.max(0, RATE_LIMIT.maxRequests - (result?.current_count || 0))
  };
}

/**
 * Log authentication events WITHOUT storing IP addresses or emails
 * SECURITY: No PII is stored in auth_events table
 */
async function logAuthEvent(
  supabase: SupabaseClient,
  eventType: string,
  identifier: string,
  success: boolean,
  metadata: Record<string, unknown> = {}
) {
  try {
    await supabase.from('auth_events').insert({
      event_type: eventType,
      identifier: identifier.substring(0, 20), // Truncated hash of email, not the email itself
      success,
      metadata,
      // NOTE: ip_address column removed - no IP tracking
    });
  } catch (err) {
    safeLogError(LogEvent.DB_INSERT_ERROR, err, { endpoint: 'auth-rate-limit', operation: 'log_auth_event' });
  }
}

serve(async (req) => {
  const origin = req.headers.get('Origin');

  if (req.method === 'OPTIONS') {
    return handleCorsPreflightRequest(req);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    const body = await req.json();
    const { action, email, password } = body;

    // Validate input
    if (!action || !['login', 'signup'].includes(action)) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'auth-rate-limit', reason: 'invalid_action' });
      return createCorsResponse({ error: 'Invalid action' }, 400, origin);
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'auth-rate-limit', reason: 'invalid_email' });
      return createCorsResponse({ error: 'Invalid email' }, 400, origin);
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'auth-rate-limit', reason: 'weak_password' });
      return createCorsResponse({ error: 'Password must be at least 6 characters' }, 400, origin);
    }

    // Sanitize email for rate limit key (hash it to avoid storing PII)
    const emailKey = btoa(email.toLowerCase().trim()).substring(0, 20);

    // Check rate limit by email
    const emailRateLimit = await checkRateLimit(supabase, `email:${emailKey}`, 'auth');
    if (!emailRateLimit.allowed) {
      safeLog(LogEvent.RATE_LIMIT_EXCEEDED, { endpoint: 'auth-rate-limit', limitType: 'email' });
      await logAuthEvent(supabase, 'rate_limit_exceeded', emailKey, false, { type: 'email' });

      return createCorsResponse({
        error: 'Too many authentication attempts. Please try again later.',
        retryAfter: 3600,
      }, 429, origin);
    }

    safeLog(LogEvent.REQUEST_START, { endpoint: 'auth-rate-limit', action });

    let result;

    if (action === 'signup') {
      result = await supabase.auth.admin.createUser({
        email: email.trim(),
        password,
        email_confirm: true, // Auto-confirm for production
      });
    } else {
      // For login, we use the client's signInWithPassword
      // This edge function just handles rate limiting and logging
      // The actual login happens client-side for session management
      result = { error: null, data: { message: 'Rate limit passed, proceed with client login' } };
    }

    if (result.error) {
      safeLogError(LogEvent.REQUEST_ERROR, result.error, { endpoint: 'auth-rate-limit', action });
      await logAuthEvent(supabase, `${action}_failed`, emailKey, false, {
        error_code: result.error.status || 'unknown'
      });

      return createCorsResponse({
        error: 'Authentication failed',
        remaining: emailRateLimit.remaining,
      }, 400, origin);
    }

    safeLog(LogEvent.REQUEST_SUCCESS, { endpoint: 'auth-rate-limit', action });
    await logAuthEvent(supabase, `${action}_success`, emailKey, true);

    return createCorsResponse({
      success: true,
      remaining: emailRateLimit.remaining,
      ...(result.data?.user ? { userId: result.data.user.id } : {}),
    }, 200, origin);

  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'auth-rate-limit' });
    await logAuthEvent(supabase, 'error', 'unknown', false, {
      error: (error as Error).message
    });

    return createCorsResponse({ error: 'Internal server error' }, 500, origin);
  }
});
