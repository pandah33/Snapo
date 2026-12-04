import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

type SupabaseClient = ReturnType<typeof createClient>;
import { handleCorsPreflightRequest, createCorsResponse, getCorsHeaders } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";

// Rate limit configuration
const RATE_LIMIT_CONFIG = {
  maxRequests: 60,      // Max requests per window
  windowMinutes: 1,     // Window duration in minutes
};

interface RateLimitResult {
  allowed: boolean;
  current_count: number;
  reset_at: string;
}

async function checkRateLimit(
  supabase: SupabaseClient,
  identifier: string,
  endpoint: string
): Promise<{ allowed: boolean; currentCount: number; resetAt: Date }> {
  safeLog(LogEvent.REQUEST_START, { endpoint, operation: 'check_rate_limit' });

  const { data, error } = await supabase.rpc('check_rate_limit', {
    p_identifier: identifier,
    p_endpoint: endpoint,
    p_max_requests: RATE_LIMIT_CONFIG.maxRequests,
    p_window_minutes: RATE_LIMIT_CONFIG.windowMinutes,
  });

  if (error) {
    safeLogError(LogEvent.RATE_LIMIT_CHECK_ERROR, error, { endpoint });
    // On error, allow the request but log the issue
    return { allowed: true, currentCount: 0, resetAt: new Date() };
  }

  const result: RateLimitResult = data?.[0] || { allowed: true, current_count: 0, reset_at: new Date().toISOString() };

  return {
    allowed: result.allowed,
    currentCount: result.current_count,
    resetAt: new Date(result.reset_at),
  };
}

function getRateLimitHeaders(currentCount: number, resetAt: Date) {
  return {
    'X-RateLimit-Limit': RATE_LIMIT_CONFIG.maxRequests.toString(),
    'X-RateLimit-Remaining': Math.max(0, RATE_LIMIT_CONFIG.maxRequests - currentCount).toString(),
    'X-RateLimit-Reset': Math.floor(resetAt.getTime() / 1000).toString(),
  };
}

serve(async (req) => {
  const origin = req.headers.get('Origin');

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return handleCorsPreflightRequest(req);
  }

  try {
    // Get client identifier (user ID or anonymous)
    const authHeader = req.headers.get('Authorization');
    let identifier: string;

    // Create Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Try to get user ID from auth token, fallback to anonymous
    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const { data: { user } } = await supabase.auth.getUser(token);
      identifier = user?.id || 'anonymous';
    } else {
      identifier = 'anonymous';
    }

    const endpoint = 'rate-limited-example';

    // Check rate limit
    const { allowed, currentCount, resetAt } = await checkRateLimit(
      supabase,
      identifier,
      endpoint
    );

    const rateLimitHeaders = getRateLimitHeaders(currentCount, resetAt);

    if (!allowed) {
      safeLog(LogEvent.RATE_LIMIT_EXCEEDED, { endpoint });
      return new Response(
        JSON.stringify({
          error: 'Too Many Requests',
          message: `Rate limit exceeded. Try again after ${resetAt.toISOString()}`,
          retryAfter: Math.ceil((resetAt.getTime() - Date.now()) / 1000),
        }),
        {
          status: 429,
          headers: {
            ...getCorsHeaders(origin),
            ...rateLimitHeaders,
            'Retry-After': Math.ceil((resetAt.getTime() - Date.now()) / 1000).toString(),
            'Content-Type': 'application/json',
          },
        }
      );
    }

    // Your actual function logic here
    safeLog(LogEvent.REQUEST_SUCCESS, { endpoint });

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Request processed successfully',
        rateLimitInfo: {
          remaining: RATE_LIMIT_CONFIG.maxRequests - currentCount,
          limit: RATE_LIMIT_CONFIG.maxRequests,
          resetAt: resetAt.toISOString(),
        },
      }),
      {
        headers: {
          ...getCorsHeaders(origin),
          ...rateLimitHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (err) {
    const error = err as Error;
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'rate-limited-example' });
    return createCorsResponse({ error: 'Internal Server Error', message: error.message }, 500, origin);
  }
});
