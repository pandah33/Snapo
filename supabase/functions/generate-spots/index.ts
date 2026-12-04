import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

type SupabaseClient = ReturnType<typeof createClient>;
import { GAME_CONFIG } from "../_shared/game-config.ts";
import { handleCorsPreflightRequest, createCorsResponse, getCorsHeaders } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";
import { COMPLETE_RANGES, RangeSpot, getRandomSpotFromRanges } from "../_shared/ranges-data.ts";

// Rate limit: 100 requests/minute per user
const RATE_LIMIT = { maxRequests: 100, windowMinutes: 1 };

// Card suits for display
const SUITS = ['h', 'd', 'c', 's'];

function generateCardDisplay(notation: string): { card1: string; card2: string } {
  const rank1 = notation[0];
  const rank2 = notation[1];
  const isSuited = notation.endsWith('s');
  const isPair = rank1 === rank2;

  const suit1 = SUITS[Math.floor(Math.random() * 4)];
  let suit2: string;

  if (isPair) {
    const availableSuits = SUITS.filter(s => s !== suit1);
    suit2 = availableSuits[Math.floor(Math.random() * 3)];
  } else if (isSuited) {
    suit2 = suit1;
  } else {
    const availableSuits = SUITS.filter(s => s !== suit1);
    suit2 = availableSuits[Math.floor(Math.random() * 3)];
  }

  return { card1: `${rank1}${suit1}`, card2: `${rank2}${suit2}` };
}

// Difficulty mode type
type DifficultyMode = 'easy' | 'hard';

// Map difficulty mode to filter levels
function getDifficultyLevels(mode: DifficultyMode): number[] | undefined {
  switch (mode) {
    case 'hard':
      return [2, 3]; // Only difficulty 2 and 3
    case 'easy':
    default:
      return undefined; // All difficulties (1, 2, 3)
  }
}

function generateSpot(difficultyMode: DifficultyMode = 'easy', heroPosition?: string, stackBb?: number): {
  spotType: string;
  handNotation: string;
  heroPos: string;
  villainPos: string | null;
  stackBb: number;
  correctAction: string;
  explanation: string;
  difficulty: number;
  cardType: string;
  cards: { card1: string; card2: string };
} {
  // Pick a random spot from the complete ranges data, filtered by difficulty mode + optional position/stack
  const difficultyLevels = getDifficultyLevels(difficultyMode);
  const spot = getRandomSpotFromRanges({ difficultyLevels, heroPosition, stackBb });
  const cards = generateCardDisplay(spot.hand_notation);

  return {
    spotType: spot.spot_type,
    handNotation: spot.hand_notation,
    heroPos: spot.hero_position,
    villainPos: spot.villain_position || null,
    stackBb: spot.stack_bb,
    correctAction: spot.correct_action,
    explanation: spot.explanation,
    difficulty: spot.difficulty,
    cardType: spot.card_type,
    cards,
  };
}

async function checkRateLimit(supabase: SupabaseClient, identifier: string, endpoint: string): Promise<boolean> {
  const { data, error } = await supabase.rpc('check_rate_limit', {
    p_identifier: identifier,
    p_endpoint: endpoint,
    p_max_requests: RATE_LIMIT.maxRequests,
    p_window_minutes: RATE_LIMIT.windowMinutes,
  });

  if (error) {
    safeLogError(LogEvent.RATE_LIMIT_CHECK_ERROR, error, { endpoint });
    return true; // Allow on error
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
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;

    // Get user from auth token
    const authHeader = req.headers.get('Authorization');

    if (!authHeader) {
      safeLog(LogEvent.AUTH_MISSING, { endpoint: 'generate-spots' });
      return createCorsResponse(
        { error: 'Unauthorized - No auth header' },
        401,
        origin
      );
    }

    const token = authHeader.replace('Bearer ', '');

    // Check if the token is the anon key (meaning no user JWT was sent)
    if (token === supabaseAnonKey) {
      safeLog(LogEvent.AUTH_INVALID, { endpoint: 'generate-spots', reason: 'anon_key' });
      return createCorsResponse(
        { error: 'Unauthorized - User not logged in' },
        401,
        origin
      );
    }

    // Use service role client to validate user token
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError) {
      safeLogError(LogEvent.AUTH_INVALID, authError, { endpoint: 'generate-spots' });
      return createCorsResponse(
        { error: `Unauthorized - ${authError.message}` },
        401,
        origin
      );
    }

    if (!user) {
      safeLog(LogEvent.AUTH_INVALID, { endpoint: 'generate-spots', reason: 'no_user' });
      return createCorsResponse(
        { error: 'Unauthorized - No user' },
        401,
        origin
      );
    }

    safeLog(LogEvent.AUTH_SUCCESS, { endpoint: 'generate-spots', userId: user.id });

    // Check rate limit
    const allowed = await checkRateLimit(supabase, user.id, 'generate-spots');
    if (!allowed) {
      safeLog(LogEvent.RATE_LIMIT_EXCEEDED, { endpoint: 'generate-spots', userId: user.id });
      return createCorsResponse(
        { error: 'Rate limit exceeded' },
        429,
        origin
      );
    }

    // Check if user has reached daily limit (LOCKED_TODAY is terminal)
    const { data: limitReached, error: limitError } = await supabase
      .rpc('check_daily_limit_reached', { p_user_id: user.id });

    if (limitError) {
      safeLogError(LogEvent.DAILY_LIMIT_CHECK_ERROR, limitError, { endpoint: 'generate-spots', userId: user.id });
      // Fail-closed: block request if we can't verify limits
      return createCorsResponse({ error: 'Unable to verify daily limit. Please try again.' }, 503, origin);
    }

    if (limitReached) {
      safeLog(LogEvent.DAILY_LIMIT_REACHED, { endpoint: 'generate-spots', userId: user.id });
      return createCorsResponse(
        {
          error: `Daily limit reached. You have completed your ${GAME_CONFIG.DAILY_HANDS_REQUIRED} hands for today. Come back tomorrow!`,
          limitReached: true
        },
        403,
        origin
      );
    }

    const requestBody = await req.json().catch(() => ({}));
    const { count = 1, difficultyMode = 'easy', heroPosition, stackBb } = requestBody;
    const spotCount = Math.min(Math.max(1, count), 10); // Limit 1-10 spots
    // Validate difficulty mode
    const validDifficultyMode: DifficultyMode = difficultyMode === 'hard' ? 'hard' : 'easy';
    // Validate heroPosition (optional - if provided, must be a valid position)
    const VALID_POSITIONS = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'];
    const validHeroPosition: string | undefined = heroPosition && VALID_POSITIONS.includes(heroPosition) ? heroPosition : undefined;
    // Validate stackBb (optional - if provided, must be a positive number)
    const validStackBb: number | undefined = typeof stackBb === 'number' && stackBb > 0 ? stackBb : undefined;

    // Log the raw request body and parsed params for debugging
    console.log('[generate-spots] Request body:', JSON.stringify(requestBody));
    console.log('[generate-spots] Params - difficulty:', validDifficultyMode, 'position:', validHeroPosition, 'stack:', validStackBb);

    safeLog(LogEvent.REQUEST_START, { endpoint: 'generate-spots', userId: user.id, spotCount, difficultyMode: validDifficultyMode, heroPosition: validHeroPosition, stackBb: validStackBb });

    const spots = [];
    const usedKeys = new Set<string>();

    for (let i = 0; i < spotCount; i++) {
      let spot;
      let attempts = 0;

      do {
        spot = generateSpot(validDifficultyMode, validHeroPosition, validStackBb);
        const key = `${spot.spotType}-${spot.handNotation}-${spot.heroPos}-${spot.villainPos || ''}`;
        if (!usedKeys.has(key)) {
          usedKeys.add(key);
          break;
        }
        attempts++;
      } while (attempts < 100);

      // Store in database (correct_action is stored server-side, never sent to client)
      const { data: handData, error: insertError } = await supabase
        .from('game_hands')
        .insert({
          user_id: user.id,
          spot_type: spot.spotType,
          hand_notation: spot.handNotation,
          hero_position: spot.heroPos,
          villain_position: spot.villainPos,
          stack_bb: spot.stackBb,
          correct_action: spot.correctAction, // NEVER expose this to client
          explanation: spot.explanation, // Custom explanation from ranges data
        })
        .select('id')
        .single();

      if (insertError) {
        safeLogError(LogEvent.DB_INSERT_ERROR, insertError, { endpoint: 'generate-spots', userId: user.id });
        continue;
      }

      // Return spot WITHOUT correct action
      spots.push({
        id: handData.id,
        spotType: spot.spotType,
        handNotation: spot.handNotation,
        heroPos: spot.heroPos,
        villainPos: spot.villainPos,
        stackBb: spot.stackBb,
        cards: spot.cards,
        // NOTE: correctAction is NOT included!
      });
    }

    safeLog(LogEvent.HAND_GENERATION_SUCCESS, { endpoint: 'generate-spots', userId: user.id, count: spots.length });

    return createCorsResponse({ spots }, 200, origin);

  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'generate-spots' });
    return createCorsResponse({ error: 'Internal server error' }, 500, origin);
  }
});
