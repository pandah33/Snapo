import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

type SupabaseClient = ReturnType<typeof createClient>;
import { GAME_CONFIG } from "../_shared/game-config.ts";
import { handleCorsPreflightRequest, createCorsResponse } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";
import { getCompleteRanges } from "../_shared/ranges-data.ts";

// Rate limit: 100 requests/minute per user
const RATE_LIMIT = { maxRequests: 100, windowMinutes: 1 };

const VALID_ACTIONS = ['open', 'fold', 'shove', 'call', '3bet'];

async function checkRateLimit(supabase: SupabaseClient, identifier: string, endpoint: string): Promise<boolean> {
  const { data, error } = await supabase.rpc('check_rate_limit', {
    p_identifier: identifier,
    p_endpoint: endpoint,
    p_max_requests: RATE_LIMIT.maxRequests,
    p_window_minutes: RATE_LIMIT.windowMinutes,
  });

  if (error) {
    safeLogError(LogEvent.RATE_LIMIT_CHECK_ERROR, error, { endpoint });
    return true;
  }

  return data?.[0]?.allowed ?? true;
}

serve(async (req) => {
  const origin = req.headers.get('Origin');

  if (req.method === 'OPTIONS') {
    return handleCorsPreflightRequest(req);
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get user from auth token
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      safeLog(LogEvent.AUTH_MISSING, { endpoint: 'validate-answer' });
      return createCorsResponse({ error: 'Unauthorized' }, 401, origin);
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      safeLogError(LogEvent.AUTH_INVALID, authError || new Error('No user'), { endpoint: 'validate-answer' });
      return createCorsResponse({ error: 'Unauthorized' }, 401, origin);
    }

    // Parse and validate input first (fast, local operation)
    const body = await req.json();
    const { handId, action } = body;

    if (!handId || typeof handId !== 'string') {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-answer', reason: 'invalid_handId' });
      return createCorsResponse({ error: 'Invalid handId' }, 400, origin);
    }

    if (!action || !VALID_ACTIONS.includes(action)) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-answer', reason: 'invalid_action' });
      return createCorsResponse({ error: 'Invalid action' }, 400, origin);
    }

    safeLog(LogEvent.REQUEST_START, { endpoint: 'validate-answer', userId: user.id });

    // Run ALL checks in parallel for maximum speed:
    // - Rate limit check
    // - Daily limit check
    // - Hand fetch (verify ownership + get data)
    const [rateLimitResult, limitResult, handResult] = await Promise.all([
      checkRateLimit(supabase, user.id, 'validate-answer'),
      supabase.rpc('check_daily_limit_reached', { p_user_id: user.id }),
      supabase
        .from('game_hands')
        .select('id, correct_action, user_action, spot_type, hand_notation, hero_position, villain_position, stack_bb, explanation')
        .eq('id', handId)
        .eq('user_id', user.id)
        .maybeSingle()
    ]);

    // Check rate limit result
    if (!rateLimitResult) {
      safeLog(LogEvent.RATE_LIMIT_EXCEEDED, { endpoint: 'validate-answer', userId: user.id });
      return createCorsResponse({ error: 'Rate limit exceeded' }, 429, origin);
    }

    const { data: limitReached, error: limitError } = limitResult;
    const { data: hand, error: fetchError } = handResult;

    if (limitError) {
      safeLogError(LogEvent.DAILY_LIMIT_CHECK_ERROR, limitError, { endpoint: 'validate-answer', userId: user.id });
      // Fail-closed: block request if we can't verify limits
      return createCorsResponse({ error: 'Unable to verify daily limit. Please try again.' }, 503, origin);
    }

    if (limitReached) {
      safeLog(LogEvent.DAILY_LIMIT_REACHED, { endpoint: 'validate-answer', userId: user.id });
      return createCorsResponse(
        { error: `Daily limit reached. You have completed your ${GAME_CONFIG.DAILY_HANDS_REQUIRED} hands for today. Come back tomorrow!` },
        403,
        origin
      );
    }

    if (fetchError) {
      safeLogError(LogEvent.DB_FETCH_ERROR, fetchError, { endpoint: 'validate-answer', userId: user.id });
      return createCorsResponse({ error: 'Failed to fetch hand' }, 500, origin);
    }

    if (!hand) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-answer', reason: 'hand_not_found' });
      return createCorsResponse({ error: 'Hand not found' }, 404, origin);
    }

    if (hand.user_action) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-answer', reason: 'already_answered' });
      return createCorsResponse({ error: 'Hand already answered' }, 400, origin);
    }

    // Validate the answer (server-side only!)
    const isCorrect = action === hand.correct_action;

    // Update the hand record
    const { error: updateError } = await supabase
      .from('game_hands')
      .update({
        user_action: action,
        is_correct: isCorrect,
        answered_at: new Date().toISOString(),
      })
      .eq('id', handId);

    if (updateError) {
      safeLogError(LogEvent.DB_UPDATE_ERROR, updateError, { endpoint: 'validate-answer', userId: user.id });
      return createCorsResponse({ error: 'Failed to update hand' }, 500, origin);
    }

    // ============================================================================
    // STREAK LOGIC IS HANDLED BY DATABASE TRIGGERS
    // ============================================================================
    // Streaks are NOT updated here. The database trigger `update_user_streak()`
    // (see migration 20260110000000_fix_streak_validation_50_hands.sql) handles
    // streak logic when a user completes 50 hands for a calendar day.
    //
    // This ensures ONE source of truth and prevents race conditions.
    // ============================================================================

    safeLog(isCorrect ? LogEvent.VALIDATION_SUCCESS : LogEvent.VALIDATION_FAILED, {
      endpoint: 'validate-answer',
      userId: user.id
    });

    // Look up detailed explanation from ranges data (avoids storing in DB)
    const ranges = getCompleteRanges();
    const matchingSpot = ranges.find(r =>
      r.hand_notation === hand.hand_notation &&
      r.hero_position === hand.hero_position &&
      r.villain_position === (hand.villain_position || '') &&
      r.spot_type === hand.spot_type &&
      r.stack_bb === hand.stack_bb
    );

    // Return result (NOW we can reveal the correct action since they've answered)
    return createCorsResponse({
      isCorrect,
      correctAction: hand.correct_action,
      userAction: action,
      spotType: hand.spot_type,
      handNotation: hand.hand_notation,
      explanation: hand.explanation || null,
      detailedExplanation: matchingSpot?.detailed_explanation || null,
    }, 200, origin);

  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'validate-answer' });
    return createCorsResponse({ error: 'Internal server error' }, 500, origin);
  }
});
