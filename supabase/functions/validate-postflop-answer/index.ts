import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

type SupabaseClient = ReturnType<typeof createClient>;
import { GAME_CONFIG } from "../_shared/game-config.ts";
import { handleCorsPreflightRequest, createCorsResponse } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";

/**
 * validate-postflop-answer Edge Function
 *
 * Validates postflop drill answers and tracks daily progress.
 * Postflop has a separate 50 hands/day limit from preflop.
 * Updated: 2026-01-25
 *
 * Flow:
 * 1. Validate input and auth
 * 2. Check postflop daily limit (separate from preflop)
 * 3. Insert hand record into game_hands with street='flop'
 * 4. Trigger auto-increments postflop_hands_today
 * 5. Return validation result
 */

// Rate limit: 100 requests/minute per user
const RATE_LIMIT = { maxRequests: 100, windowMinutes: 1 };

const VALID_ACTIONS = ['check', 'bet-fold', 'bet-call', 'check-call', 'check-raise', 'check-fold'];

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
      safeLog(LogEvent.AUTH_MISSING, { endpoint: 'validate-postflop-answer' });
      return createCorsResponse({ error: 'Unauthorized' }, 401, origin);
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      safeLogError(LogEvent.AUTH_INVALID, authError || new Error('No user'), { endpoint: 'validate-postflop-answer' });
      return createCorsResponse({ error: 'Unauthorized' }, 401, origin);
    }

    // Parse and validate input
    const body = await req.json();
    const { handId, action, drillData } = body;

    if (!handId || typeof handId !== 'string') {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-postflop-answer', reason: 'invalid_handId' });
      return createCorsResponse({ error: 'Invalid handId' }, 400, origin);
    }

    if (!action || !VALID_ACTIONS.includes(action)) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-postflop-answer', reason: 'invalid_action' });
      return createCorsResponse({ error: 'Invalid action' }, 400, origin);
    }

    if (!drillData || !drillData.drillId || !drillData.correctAction) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-postflop-answer', reason: 'invalid_drillData' });
      return createCorsResponse({ error: 'Invalid drill data' }, 400, origin);
    }

    safeLog(LogEvent.REQUEST_START, { endpoint: 'validate-postflop-answer', userId: user.id });

    // Run rate limit and daily limit checks in parallel
    const [rateLimitResult, limitResult] = await Promise.all([
      checkRateLimit(supabase, user.id, 'validate-postflop-answer'),
      supabase.rpc('check_postflop_daily_limit_reached', { p_user_id: user.id }),
    ]);

    // Check rate limit result
    if (!rateLimitResult) {
      safeLog(LogEvent.RATE_LIMIT_EXCEEDED, { endpoint: 'validate-postflop-answer', userId: user.id });
      return createCorsResponse({ error: 'Rate limit exceeded' }, 429, origin);
    }

    const { data: limitReached, error: limitError } = limitResult;

    if (limitError) {
      safeLogError(LogEvent.DAILY_LIMIT_CHECK_ERROR, limitError, { endpoint: 'validate-postflop-answer', userId: user.id });
      return createCorsResponse({ error: 'Unable to verify daily limit. Please try again.' }, 503, origin);
    }

    if (limitReached) {
      safeLog(LogEvent.DAILY_LIMIT_REACHED, { endpoint: 'validate-postflop-answer', userId: user.id });
      return createCorsResponse(
        { error: `Daily postflop limit reached. You have completed your ${GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED} postflop hands for today. Come back tomorrow!` },
        403,
        origin
      );
    }

    // Check if this hand was already submitted (prevent double-submission)
    const { data: existingHand } = await supabase
      .from('game_hands')
      .select('id')
      .eq('id', handId)
      .maybeSingle();

    if (existingHand) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: 'validate-postflop-answer', reason: 'duplicate_hand' });
      return createCorsResponse({ error: 'Hand already submitted' }, 400, origin);
    }

    // Validate the answer
    const isCorrect = action === drillData.correctAction;

    // Insert the postflop hand record
    // The INSERT trigger will auto-increment postflop_hands_today
    const { error: insertError } = await supabase
      .from('game_hands')
      .insert({
        id: handId,
        user_id: user.id,
        street: 'flop', // Postflop drill - using 'flop' as the street
        spot_type: `postflop_${drillData.drillId}`,
        hand_notation: drillData.heroCards?.join('') || null,
        hero_position: drillData.heroPos || null,
        villain_position: drillData.villainPos || null,
        stack_bb: drillData.stackBb || null,
        board_cards: drillData.boardCards || [],
        correct_action: drillData.correctAction,
        user_action: action,
        is_correct: isCorrect,
        answered_at: new Date().toISOString(),
      });

    if (insertError) {
      safeLogError(LogEvent.DB_UPDATE_ERROR, insertError, { endpoint: 'validate-postflop-answer', userId: user.id });
      return createCorsResponse({ error: 'Failed to record hand' }, 500, origin);
    }

    safeLog(isCorrect ? LogEvent.VALIDATION_SUCCESS : LogEvent.VALIDATION_FAILED, {
      endpoint: 'validate-postflop-answer',
      userId: user.id
    });

    // Return result
    return createCorsResponse({
      isCorrect,
      correctAction: drillData.correctAction,
      userAction: action,
    }, 200, origin);

  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'validate-postflop-answer' });
    return createCorsResponse({ error: 'Internal server error' }, 500, origin);
  }
});
