import { supabase } from '@/integrations/supabase/safeClient';
import { GAME_CONFIG } from '@/config/game';
import { invokeWithAuthRetry, handleFunctionError } from './api/utils';

export interface ServerSpot {
  id: string;
  spotType: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN' | 'CALL_VS_OPEN';
  handNotation: string;
  heroPos: string;
  villainPos: string | null;
  stackBb: number;
  cards: {
    card1: string;
    card2: string;
  };
  // Database state fields (present after querying game_hands)
  answered_at?: string | null;
  user_action?: string | null;
  is_correct?: boolean | null;
  correct_action?: string;
  explanation?: string | null;
  created_at?: string;
}

export interface ValidateResult {
  isCorrect: boolean;
  correctAction: string;
  userAction: string;
  spotType: string;
  handNotation: string;
  explanation: string | null;
  detailedExplanation?: {
    decision: string;
    boundary: string;
    variations: string;
  } | null;
}

// Difficulty mode for training sessions
export type DifficultyMode = 'easy' | 'hard';

/**
 * Fetch spots from the server - correct answers are NEVER exposed
 * @param count Number of spots to generate (1-10)
 * @param difficultyMode 'easy' = all difficulties, 'hard' = only difficulty 2-3
 * @param heroPosition Optional position filter (UTG, HJ, CO, BTN, SB, BB)
 * @param stackBb Optional stack size filter in big blinds
 */
export async function fetchServerSpots(
  count: number = 1,
  difficultyMode: DifficultyMode = 'easy',
  heroPosition?: string,
  stackBb?: number
): Promise<ServerSpot[]> {
  const { data, error, response } = await invokeWithAuthRetry<{ spots?: ServerSpot[] }>(
    'generate-spots',
    { count, difficultyMode, heroPosition, stackBb }
  );

  if (error) {
    await handleFunctionError(error, response, 'fetchServerSpots', 'Failed to fetch spots');
  }

  return data?.spots || [];
}

/**
 * Submit answer to server for validation - prevents cheating
 */
export async function validateAnswer(
  handId: string,
  action: string,
  accessToken?: string
): Promise<ValidateResult> {
  const { data, error, response } = await invokeWithAuthRetry<ValidateResult>(
    'validate-answer',
    { handId, action }
  );

  if (error) {
    await handleFunctionError(error, response, 'validateAnswer', 'Failed to validate answer');
  }

  return data;
}

/**
 * Check auth rate limit before login/signup
 */
export async function checkAuthRateLimit(
  action: 'login' | 'signup',
  email: string,
  password: string
): Promise<{ success: boolean; error?: string; remaining?: number; userId?: string }> {
  try {
    const { data, error } = await supabase.functions.invoke('auth-rate-limit', {
      body: { action, email, password },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    if (data.error) {
      return { success: false, error: data.error, remaining: data.remaining };
    }

    return { success: true, remaining: data.remaining, userId: data.userId };
  } catch (err) {
    console.error('[checkAuthRateLimit] Error:', err);
    return { success: false, error: 'Network error' };
  }
}

/**
 * Ask the AI coach a strategy question. Answers are grounded in Snapo's ranges server-side.
 */
export async function askCoach(question: string): Promise<{ answer: string; sources: string[] } | { error: string }> {
  try {
    const { data, error } = await supabase.functions.invoke('coach-answer', { body: { question } });
    if (error) {
      // Non-2xx responses carry the server's message (e.g. the daily limit) in the response body.
      const context = (error as { context?: Response }).context;
      const body = context && typeof context.json === 'function' ? await context.json().catch(() => null) : null;
      return { error: body?.error ? String(body.error) : 'The coach is unavailable right now.' };
    }
    if (data?.error) return { error: String(data.error) };
    return { answer: String(data.answer ?? ''), sources: Array.isArray(data.sources) ? data.sources : [] };
  } catch {
    return { error: 'Network error' };
  }
}

/**
 * Get user's daily progress
 *
 * CRITICAL: This function reads from profiles.hands_today which is maintained
 * by the database trigger increment_hands_today(). Do NOT duplicate hand counting logic.
 */
export interface DailyProgress {
  handsToday: number;
  dailyTarget: number;
  isComplete: boolean;
  currentStreak: number;
  bestStreak: number;
  correctStreak: number; // Consecutive correct answers (persists across sessions/days)
}

export async function getDailyProgress(): Promise<DailyProgress> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  // ============================================================================
  // SERVER-SIDE TRUTH: Read from profiles.hands_today
  // ============================================================================
  // The database trigger increment_hands_today() maintains hands_today count.
  // We do NOT count hands client-side - that would violate single source of truth.
  // The server uses user-local timezone for day calculations via get_user_current_date().
  // ============================================================================

  // Fetch profile data AND get user's current date from server
  // Query profile (without timezone - it's managed server-side only)
  const profileResult = await supabase
    .from('profiles')
    .select('hands_today, current_streak, best_streak, last_hand_date, correct_streak')
    .eq('id', user.id)
    .single();

  // Call get_user_current_date RPC - it's defined in the database types
  const dateResult = await supabase.rpc('get_user_current_date', { p_user_id: user.id });

  const { data: profile, error: profileError } = profileResult;
  const { data: serverDate, error: dateError } = dateResult;

  if (profileError) {
    console.error('[getDailyProgress] Profile error:', JSON.stringify(profileError, null, 2));
    const errorDetails = profileError.message || profileError.details || profileError.hint || profileError.code || JSON.stringify(profileError);
    throw new Error(`Failed to load daily progress: ${errorDetails}`);
  }

  if (!profile) {
    throw new Error('Profile not found');
  }

  // ============================================================================
  // FIX: Check if it's a new day - if so, show 0 hands even before first hand
  // ============================================================================
  // The database trigger only resets hands_today when the first hand is played.
  // But we need to show 0 immediately when a new day starts.
  // ============================================================================
  let todayHands = profile.hands_today ?? 0;

  if (!dateError && serverDate && profile.last_hand_date) {
    // Compare last_hand_date with server's current date for this user
    const lastHandDate = new Date(profile.last_hand_date);
    const userToday = new Date(serverDate as string);

    // If last_hand_date is before today, hands should show as 0
    if (lastHandDate < userToday) {
      console.log('[getDailyProgress] New day detected - resetting hands display to 0', {
        lastHandDate: profile.last_hand_date,
        userToday: serverDate,
      });
      todayHands = 0;
    }
  }

  const dailyProgress = {
    handsToday: todayHands,
    dailyTarget: GAME_CONFIG.DAILY_HANDS_REQUIRED,
    isComplete: todayHands >= GAME_CONFIG.DAILY_HANDS_REQUIRED,
    currentStreak: profile.current_streak ?? 0,
    bestStreak: profile.best_streak ?? 0,
    correctStreak: profile.correct_streak ?? 0,
  };

  // Diagnostic logging for daily progress calculation
  console.log('[getDailyProgress] Read from profiles.hands_today (server-side truth)', {
    userId: user.id.substring(0, 8),
    handsToday: todayHands,
    isComplete: dailyProgress.isComplete,
    currentStreak: dailyProgress.currentStreak,
    bestStreak: dailyProgress.bestStreak,
    correctStreak: dailyProgress.correctStreak,
    lastHandDate: profile.last_hand_date,
    serverDate: serverDate,
  });

  return dailyProgress;
}

/**
 * Generate card display from hand notation
 * Helper to regenerate cards since they're not stored in DB
 */
function generateCardDisplay(notation: string): { card1: string; card2: string } {
  const SUITS = ['h', 'd', 'c', 's'];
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

// Type for the secure view query result
interface GameHandSecure {
  id: string;
  user_id: string;
  session_id: string | null;
  stack_bb: number;
  is_correct: boolean | null;
  answered_at: string | null;
  created_at: string;
  hand_notation: string;
  hero_position: string;
  villain_position: string | null;
  spot_type: string;
  user_action: string | null;
  correct_action: string | null; // NULL for unanswered hands (secure view)
  explanation: string | null;    // NULL for unanswered hands (secure view)
}

/**
 * Fetch user's hands from database with their answer state
 *
 * This returns hands for the current user from the game_hands_secure view,
 * which hides correct_action and explanation for unanswered hands to prevent cheating.
 *
 * Used to derive the active hand (first unanswered) and display answer state.
 */
export async function fetchUserHands(limit: number = 50): Promise<ServerSpot[]> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  // Get today's date boundaries in UTC
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const todayStart = today.toISOString();

  // Fetch hands created today, ordered by created_at
  // SECURITY: Query from game_hands_secure view which hides correct_action and explanation
  // for unanswered hands, preventing users from cheating by inspecting database queries
  const { data, error } = await supabase
    .from('game_hands_secure' as 'game_hands')
    .select('id, spot_type, hand_notation, hero_position, villain_position, stack_bb, answered_at, user_action, is_correct, correct_action, explanation, created_at')
    .eq('user_id', user.id)
    .gte('created_at', todayStart)
    .order('created_at', { ascending: true })
    .limit(limit);

  if (error) {
    console.error('[fetchUserHands] Error:', error);
    throw new Error('Failed to fetch user hands');
  }

  // Cast to typed array
  const hands = (data || []) as unknown as GameHandSecure[];

  // Map database records to ServerSpot format
  return hands.map(hand => ({
    id: hand.id,
    spotType: hand.spot_type as 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN' | 'CALL_VS_OPEN',
    handNotation: hand.hand_notation,
    heroPos: hand.hero_position,
    villainPos: hand.villain_position,
    stackBb: hand.stack_bb,
    // Regenerate cards from hand notation (not stored in DB)
    cards: generateCardDisplay(hand.hand_notation),
    answered_at: hand.answered_at,
    user_action: hand.user_action,
    is_correct: hand.is_correct,
    correct_action: hand.correct_action ?? undefined,
    explanation: hand.explanation,
    created_at: hand.created_at,
  }));
}

/**
 * Get user profile data for Profile page
 */
export interface PositionAccuracy {
  position: string;      // Display name: UTG, HJ, CO, BU, SB, BB
  attempts: number;
  accuracy: number;      // 0-100
}

export interface ProfileData {
  currentStreak: number;
  bestStreak: number;
  createdAt: string;
  correctnessPercentage: number;
  handsCount: number;
  positionStats: PositionAccuracy[];
}

export async function getProfileData(): Promise<ProfileData> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  // Get profile data, last 500 hands correctness, and position stats in parallel
  const [profileResult, handsResult, positionHandsResult] = await Promise.all([
    supabase
      .from('profiles')
      .select('current_streak, best_streak, created_at')
      .eq('id', user.id)
      .single(),
    supabase
      .from('game_hands')
      .select('is_correct')
      .eq('user_id', user.id)
      .not('answered_at', 'is', null)
      .order('answered_at', { ascending: false })
      .limit(500),
    // Fetch all answered hands with position data for aggregation
    supabase
      .from('game_hands')
      .select('hero_position, is_correct')
      .eq('user_id', user.id)
      .not('answered_at', 'is', null),
  ]);

  if (profileResult.error) {
    console.error('[getProfileData] Profile error:', profileResult.error);
    throw new Error('Failed to fetch profile data');
  }

  // Calculate correctness percentage from last 500 answered hands
  const hands = handsResult.data || [];
  const answeredHands = hands.filter((h) => h.is_correct !== null);
  const correctHands = answeredHands.filter((h) => h.is_correct === true);
  const correctnessPercentage =
    answeredHands.length > 0
      ? Math.round((correctHands.length / answeredHands.length) * 100)
      : 0;

  // Aggregate position statistics
  // Map DB positions to display names: EP/UTG → UTG, BTN → BU
  const positionMap: Record<string, string> = {
    'EP': 'UTG',
    'UTG': 'UTG',
    'MP': 'HJ',  // Map MP to HJ for 6-position display
    'HJ': 'HJ',
    'CO': 'CO',
    'BTN': 'BU',
    'BU': 'BU',
    'SB': 'SB',
    'BB': 'BB',
  };

  // Standard position order for display
  const positionOrder = ['UTG', 'HJ', 'CO', 'BU', 'SB', 'BB'];

  // Aggregate hands by mapped position
  const positionAggregates: Record<string, { attempts: number; correct: number }> = {};

  for (const hand of positionHandsResult.data || []) {
    if (hand.is_correct === null || !hand.hero_position) continue;

    const displayPos = positionMap[hand.hero_position] || hand.hero_position;
    if (!positionOrder.includes(displayPos)) continue; // Skip unknown positions

    if (!positionAggregates[displayPos]) {
      positionAggregates[displayPos] = { attempts: 0, correct: 0 };
    }

    positionAggregates[displayPos].attempts++;
    if (hand.is_correct) {
      positionAggregates[displayPos].correct++;
    }
  }

  // Build position stats array in standard order
  const positionStats: PositionAccuracy[] = positionOrder.map(pos => {
    const agg = positionAggregates[pos];
    return {
      position: pos,
      attempts: agg?.attempts ?? 0,
      accuracy: agg && agg.attempts > 0
        ? Math.round((agg.correct / agg.attempts) * 100)
        : 0,
    };
  });

  return {
    currentStreak: profileResult.data?.current_streak ?? 0,
    bestStreak: profileResult.data?.best_streak ?? 0,
    createdAt: profileResult.data?.created_at ?? new Date().toISOString(),
    correctnessPercentage,
    handsCount: answeredHands.length,
    positionStats,
  };
}

/**
 * Fetch today's wrong hands for the current user.
 *
 * READ-ONLY QUERY - Does not modify any data.
 * Used for the "Review Wrong Hands" feature after daily completion.
 *
 * INVARIANTS:
 * - Only returns hands where is_correct = false
 * - Only returns hands from today (UTC day boundary)
 * - Only returns answered hands (answered_at IS NOT NULL)
 * - Uses game_hands_secure view (hides answers for unanswered hands)
 *
 * @returns Array of ServerSpot objects for today's wrong hands
 */
export async function getTodayWrongHands(): Promise<ServerSpot[]> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  // Get today's date boundaries in UTC (consistent with daily limit logic)
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const todayStart = today.toISOString();

  console.log('[getTodayWrongHands] Fetching wrong hands for today:', {
    userId: user.id.substring(0, 8),
    todayStart,
  });

  // Fetch today's wrong hands, ordered chronologically
  // SECURITY: Query from game_hands_secure view
  const { data, error } = await supabase
    .from('game_hands_secure' as 'game_hands')
    .select('id, spot_type, hand_notation, hero_position, villain_position, stack_bb, answered_at, user_action, is_correct, correct_action, explanation, created_at')
    .eq('user_id', user.id)
    .eq('is_correct', false)
    .not('answered_at', 'is', null)
    .gte('created_at', todayStart)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('[getTodayWrongHands] Error:', error);
    throw new Error('Failed to fetch wrong hands');
  }

  // Cast to typed array
  const hands = (data || []) as unknown as GameHandSecure[];

  console.log(`[getTodayWrongHands] Found ${hands.length} wrong hands for today`);

  // Map database records to ServerSpot format
  return hands.map(hand => ({
    id: hand.id,
    spotType: hand.spot_type as 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN' | 'CALL_VS_OPEN',
    handNotation: hand.hand_notation,
    heroPos: hand.hero_position,
    villainPos: hand.villain_position,
    stackBb: hand.stack_bb,
    // Regenerate cards from hand notation (not stored in DB)
    cards: generateCardDisplay(hand.hand_notation),
    answered_at: hand.answered_at,
    user_action: hand.user_action,
    is_correct: hand.is_correct,
    correct_action: hand.correct_action ?? undefined,
    explanation: hand.explanation,
    created_at: hand.created_at,
  }));
}

/**
 * Fetch today's wrong postflop hands for the current user.
 *
 * READ-ONLY QUERY - Does not modify any data.
 * Used for the "Review Wrong Hands" feature after postflop daily completion.
 *
 * INVARIANTS:
 * - Only returns hands where is_correct = false
 * - Only returns postflop hands (street != 'preflop')
 * - Only returns hands from today (UTC day boundary)
 * - Only returns answered hands (answered_at IS NOT NULL)
 *
 * @returns Array of PostflopWrongHand objects for today's wrong postflop hands
 */
export interface PostflopWrongHand {
  id: string;
  drillId: string; // Extracted from spot_type
  heroCards: [string, string];
  boardCards: [string, string, string];
  heroPos: string;
  villainPos: string;
  stackBb: number;
  userAction: string;
  correctAction: string;
  answeredAt: string;
}

export async function getTodayWrongPostflopHands(): Promise<PostflopWrongHand[]> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  // Get today's date boundaries in UTC (consistent with daily limit logic)
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const todayStart = today.toISOString();

  console.log('[getTodayWrongPostflopHands] Fetching wrong postflop hands for today:', {
    userId: user.id.substring(0, 8),
    todayStart,
  });

  // Fetch today's wrong postflop hands
  // Filter by street != 'preflop' to get only postflop hands
  const { data, error } = await supabase
    .from('game_hands')
    .select('id, spot_type, hand_notation, hero_position, villain_position, stack_bb, board_cards, user_action, correct_action, answered_at')
    .eq('user_id', user.id)
    .eq('is_correct', false)
    .neq('street', 'preflop')
    .not('answered_at', 'is', null)
    .gte('created_at', todayStart)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('[getTodayWrongPostflopHands] Error:', error);
    throw new Error('Failed to fetch wrong postflop hands');
  }

  const hands = data || [];
  console.log(`[getTodayWrongPostflopHands] Found ${hands.length} wrong postflop hands for today`);

  // Map database records to PostflopWrongHand format
  return hands.map(hand => {
    // Extract drill ID from spot_type (format: "postflop_drill-X-NNN")
    const drillId = hand.spot_type?.replace('postflop_', '') || '';

    // Parse hero cards from hand_notation (e.g., "AhKs" -> ["Ah", "Ks"])
    const notation = hand.hand_notation || '';
    const heroCards: [string, string] = notation.length >= 4
      ? [notation.slice(0, 2), notation.slice(2, 4)]
      : ['??', '??'];

    // Board cards from database (array of strings)
    const boardCards: [string, string, string] = Array.isArray(hand.board_cards) && hand.board_cards.length >= 3
      ? [hand.board_cards[0], hand.board_cards[1], hand.board_cards[2]]
      : ['??', '??', '??'];

    return {
      id: hand.id,
      drillId,
      heroCards,
      boardCards,
      heroPos: hand.hero_position || 'BTN',
      villainPos: hand.villain_position || 'BB',
      stackBb: hand.stack_bb || 100,
      userAction: hand.user_action || '',
      correctAction: hand.correct_action || '',
      answeredAt: hand.answered_at || '',
    };
  });
}

// ============================================================================
// TIMEZONE SYNC: Auto-detect and sync user timezone on login
// ============================================================================

/**
 * Sync user's browser timezone to their profile.
 *
 * Called automatically on login/session restore to ensure the database
 * knows the user's local timezone for daily limit calculations.
 *
 * @returns true if timezone was synced, false if no update needed or error
 */
export async function syncUserTimezone(): Promise<boolean> {
  try {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      console.log('[syncUserTimezone] No user logged in');
      return false;
    }

    // Get browser's timezone (e.g., 'America/New_York', 'Europe/Paris')
    const browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    if (!browserTimezone) {
      console.warn('[syncUserTimezone] Could not detect browser timezone');
      return false;
    }

    // Get current stored timezone
    const { data: profile, error: fetchError } = await supabase
      .from('profiles')
      .select('timezone')
      .eq('id', user.id)
      .single();

    if (fetchError) {
      console.error('[syncUserTimezone] Failed to fetch profile:', fetchError);
      return false;
    }

    // Only update if timezone is different
    if (profile?.timezone === browserTimezone) {
      console.log('[syncUserTimezone] Timezone already set to:', browserTimezone);
      return false;
    }

    // Update the timezone
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ timezone: browserTimezone })
      .eq('id', user.id);

    if (updateError) {
      console.error('[syncUserTimezone] Failed to update timezone:', updateError);
      return false;
    }

    console.log('[syncUserTimezone] Updated timezone from', profile?.timezone, 'to', browserTimezone);
    return true;
  } catch (err) {
    console.error('[syncUserTimezone] Unexpected error:', err);
    return false;
  }
}

// ============================================================================
// COMBINED DAILY PROGRESS (UNIFIED SESSION)
// ============================================================================

/**
 * Combined daily progress for unified training session (8 preflop + 2 postflop)
 */
export interface CombinedDailyProgress {
  preflopHandsToday: number;
  postflopHandsToday: number;
  totalHandsToday: number;
  totalRequired: number;
  preflopRequired: number;
  postflopRequired: number;
  preflopComplete: boolean;
  postflopComplete: boolean;
  allComplete: boolean;
  currentStreak: number;
  bestStreak: number;
  correctStreak: number;
}

/**
 * Get combined daily progress for unified session.
 * Reads both preflop and postflop counters in a single query.
 */
export async function getCombinedDailyProgress(): Promise<CombinedDailyProgress> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  const [profileResult, dateResult] = await Promise.all([
    supabase
      .from('profiles')
      .select('hands_today, postflop_hands_today, last_hand_date, postflop_last_hand_date, current_streak, best_streak, correct_streak')
      .eq('id', user.id)
      .single(),
    supabase.rpc('get_user_current_date', { p_user_id: user.id }),
  ]);

  if (profileResult.error) {
    throw new Error(`Failed to load progress: ${profileResult.error.message}`);
  }

  if (!profileResult.data) {
    throw new Error('Profile not found');
  }

  const profile = profileResult.data;
  const serverDate = dateResult.data as string | null;

  // New-day detection for preflop counter
  let preflopToday = profile.hands_today ?? 0;
  if (serverDate && profile.last_hand_date) {
    if (new Date(profile.last_hand_date) < new Date(serverDate)) {
      preflopToday = 0;
    }
  }

  // New-day detection for postflop counter
  let postflopToday = profile.postflop_hands_today ?? 0;
  if (serverDate && profile.postflop_last_hand_date) {
    if (new Date(profile.postflop_last_hand_date) < new Date(serverDate)) {
      postflopToday = 0;
    }
  }

  const preflopComplete = preflopToday >= GAME_CONFIG.DAILY_HANDS_REQUIRED;
  const postflopComplete = postflopToday >= GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED;

  return {
    preflopHandsToday: preflopToday,
    postflopHandsToday: postflopToday,
    totalHandsToday: preflopToday + postflopToday,
    totalRequired: GAME_CONFIG.DAILY_TOTAL_REQUIRED,
    preflopRequired: GAME_CONFIG.DAILY_HANDS_REQUIRED,
    postflopRequired: GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED,
    preflopComplete,
    postflopComplete,
    allComplete: preflopComplete && postflopComplete,
    currentStreak: profile.current_streak ?? 0,
    bestStreak: profile.best_streak ?? 0,
    correctStreak: profile.correct_streak ?? 0,
  };
}

// ============================================================================
// POSTFLOP TRAINING API
// ============================================================================

/**
 * Daily progress for postflop training
 */
export interface PostflopDailyProgress {
  handsToday: number;
  dailyTarget: number;
  isComplete: boolean;
}

/**
 * Get user's postflop daily progress
 * Reads from profiles.postflop_hands_today (server-side single source of truth)
 */
export async function getPostflopDailyProgress(): Promise<PostflopDailyProgress> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  // Fetch postflop progress from profile
  const profileResult = await supabase
    .from('profiles')
    .select('postflop_hands_today, postflop_last_hand_date')
    .eq('id', user.id)
    .single();

  // Get user's current date from server (timezone-aware)
  const dateResult = await supabase.rpc('get_user_current_date', { p_user_id: user.id });

  const { data: profile, error: profileError } = profileResult;
  const { data: serverDate, error: dateError } = dateResult;

  if (profileError) {
    console.error('[getPostflopDailyProgress] Profile error:', JSON.stringify(profileError, null, 2));
    const errorDetails = profileError.message || profileError.details || profileError.hint || profileError.code || JSON.stringify(profileError);
    throw new Error(`Failed to load postflop progress: ${errorDetails}`);
  }

  if (!profile) {
    throw new Error('Profile not found');
  }

  // Check if it's a new day - if so, show 0 hands before first hand is played
  let todayHands = profile.postflop_hands_today ?? 0;

  if (!dateError && serverDate && profile.postflop_last_hand_date) {
    const lastHandDate = new Date(profile.postflop_last_hand_date);
    const userToday = new Date(serverDate as string);

    // If last_hand_date is before today, hands should show as 0
    if (lastHandDate < userToday) {
      console.log('[getPostflopDailyProgress] New day detected - resetting postflop hands display to 0', {
        lastHandDate: profile.postflop_last_hand_date,
        userToday: serverDate,
      });
      todayHands = 0;
    }
  }

  return {
    handsToday: todayHands,
    dailyTarget: GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED,
    isComplete: todayHands >= GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED,
  };
}

/**
 * Result from validating a postflop answer
 */
export interface ValidatePostflopResult {
  isCorrect: boolean;
  correctAction: string;
  userAction: string;
}

/**
 * Submit postflop drill answer to server for validation
 */
export async function validatePostflopAnswer(
  handId: string,
  action: string,
  drillData: {
    drillId: string;
    heroPos: string;
    villainPos: string;
    stackBb: number;
    heroCards: [string, string];
    boardCards: [string, string, string];
    correctAction: string;
  }
): Promise<ValidatePostflopResult> {
  const { data, error, response } = await invokeWithAuthRetry<ValidatePostflopResult>(
    'validate-postflop-answer',
    { handId, action, drillData }
  );

  if (error) {
    await handleFunctionError(error, response, 'validatePostflopAnswer', 'Failed to validate postflop answer');
  }

  return data;
}

// ============================================================================
// Re-exports for backwards compatibility
// Import from '@/lib/api' for new code
// ============================================================================

export {
  adminResetDailyLimit,
  adminResetStreak,
  type AdminResetResult,
  type AdminResetStreakResult,
} from './api/adminApi';

export {
  exportUserData,
  deleteAccount,
  type UserDataExport,
  type DeleteAccountResult,
} from './api/gdprApi';

// ────────────────────────────────────────
// History
// ────────────────────────────────────────

export interface HistoryHand {
  id: string;
  street: string;
  spotType: string;
  handNotation: string;
  heroPos: string;
  villainPos: string | null;
  stackBb: number;
  userAction: string;
  correctAction: string;
  isCorrect: boolean;
  explanation: string | null;
  answeredAt: string;
}

export async function getHandHistory(
  page: number = 0,
  pageSize: number = 20,
  filter: 'all' | 'mistakes' = 'all',
): Promise<{ hands: HistoryHand[]; totalCount: number }> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  let query = supabase
    .from('game_hands_secure' as 'game_hands')
    .select('id, spot_type, street, hand_notation, hero_position, villain_position, stack_bb, user_action, correct_action, is_correct, explanation, answered_at', { count: 'exact' })
    .eq('user_id', user.id)
    .not('answered_at', 'is', null);

  if (filter === 'mistakes') {
    query = query.eq('is_correct', false);
  }

  const { data, error, count } = await query
    .order('answered_at', { ascending: false })
    .range(page * pageSize, (page + 1) * pageSize - 1);

  if (error) throw new Error('Failed to fetch hand history');

  const hands: HistoryHand[] = (data || []).map((h: Record<string, unknown>) => ({
    id: h.id as string,
    street: (h.street as string) || 'preflop',
    spotType: h.spot_type as string,
    handNotation: h.hand_notation as string,
    heroPos: h.hero_position as string,
    villainPos: h.villain_position as string | null,
    stackBb: Number(h.stack_bb),
    userAction: h.user_action as string,
    correctAction: h.correct_action as string,
    isCorrect: h.is_correct as boolean,
    explanation: h.explanation as string | null,
    answeredAt: h.answered_at as string,
  }));

  return { hands, totalCount: count ?? 0 };
}
