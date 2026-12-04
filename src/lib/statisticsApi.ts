/**
 * Statistics API
 *
 * Helper functions to query user statistics from the database.
 * Uses the game_hands table to calculate statistics dynamically.
 */

import { supabase } from "@/integrations/supabase/safeClient";
import type {
  UserStatsResponse,
  OverallStats,
  SpotTypeStats,
  PositionStats,
  StreakStats
} from "@/types/statistics";

// ============================================================================
// GET USER STATISTICS
// ============================================================================

/**
 * Get all statistics for the current user
 * Returns overall stats, stats by spot type, and stats by position
 *
 * ANALYTICS NOTE: Uses game_hands_analytics view to exclude admin reset sessions
 */
export async function getUserStatistics(): Promise<UserStatsResponse | null> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    console.error("No authenticated user");
    return null;
  }

  // Fetch all game hands for the user
  const { data: hands, error: handsError } = await supabase
    .from('game_hands')
    .select('*')
    .eq('user_id', user.id);

  if (handsError) {
    console.error("Error fetching game hands:", handsError);
    return null;
  }

  // Fetch streak data from profiles
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('current_streak, best_streak, last_session_date')
    .eq('id', user.id)
    .single();

  if (profileError && profileError.code !== 'PGRST116') {
    console.error("Error fetching profile/streak data:", profileError);
  }

  // Calculate overall stats
  const answeredHands = hands?.filter(h => h.is_correct !== null) || [];
  const correctHands = answeredHands.filter(h => h.is_correct === true);
  const wrongHands = answeredHands.filter(h => h.is_correct === false);

  const overall: OverallStats = {
    totalAttempts: answeredHands.length,
    correctAnswers: correctHands.length,
    wrongAnswers: wrongHands.length,
    accuracyPercentage: answeredHands.length > 0 
      ? (correctHands.length / answeredHands.length) * 100 
      : 0
  };

  // Calculate stats by spot type
  const spotTypes = ['OPEN', 'SHOVE', 'DEFEND_VS_OPEN'] as const;
  const bySpotType: SpotTypeStats[] = spotTypes.map(spotType => {
    const spotHands = answeredHands.filter(h => h.spot_type === spotType);
    const spotCorrect = spotHands.filter(h => h.is_correct === true);
    const spotWrong = spotHands.filter(h => h.is_correct === false);
    
    return {
      spotType,
      totalAttempts: spotHands.length,
      correctAnswers: spotCorrect.length,
      wrongAnswers: spotWrong.length,
      accuracyPercentage: spotHands.length > 0 
        ? (spotCorrect.length / spotHands.length) * 100 
        : 0
    };
  }).filter(s => s.totalAttempts > 0);

  // Calculate stats by position
  const positions = [...new Set(answeredHands.map(h => h.hero_position))];
  const byPosition: PositionStats[] = [];
  
  for (const position of positions) {
    for (const spotType of spotTypes) {
      const posHands = answeredHands.filter(
        h => h.hero_position === position && h.spot_type === spotType
      );
      if (posHands.length === 0) continue;
      
      const posCorrect = posHands.filter(h => h.is_correct === true);
      const posWrong = posHands.filter(h => h.is_correct === false);
      
      byPosition.push({
        position,
        spotType,
        totalAttempts: posHands.length,
        correctAnswers: posCorrect.length,
        wrongAnswers: posWrong.length,
        accuracyPercentage: posHands.length > 0 
          ? (posCorrect.length / posHands.length) * 100 
          : 0
      });
    }
  }

  return {
    overall,
    bySpotType,
    byPosition,
    streaks: {
      currentStreak: profile?.current_streak || 0,
      bestStreak: profile?.best_streak || 0,
      lastSessionDate: profile?.last_session_date || null
    }
  };
}

/**
 * Get overall statistics for the current user
 */
export async function getOverallStatistics(): Promise<OverallStats | null> {
  const stats = await getUserStatistics();
  return stats?.overall || null;
}

/**
 * Get statistics for a specific spot type
 */
export async function getSpotTypeStatistics(
  spotType: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN'
): Promise<SpotTypeStats | null> {
  const stats = await getUserStatistics();
  return stats?.bySpotType.find(s => s.spotType === spotType) || {
    spotType,
    totalAttempts: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    accuracyPercentage: 0
  };
}

/**
 * Get statistics for a specific position
 */
export async function getPositionStatistics(
  position: string,
  spotType?: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN'
): Promise<PositionStats[]> {
  const stats = await getUserStatistics();
  if (!stats) return [];
  
  let filtered = stats.byPosition.filter(s => s.position === position);
  if (spotType) {
    filtered = filtered.filter(s => s.spotType === spotType);
  }
  return filtered;
}

/**
 * Get statistics grouped by spot type
 */
export async function getStatisticsBySpotType(): Promise<SpotTypeStats[]> {
  const stats = await getUserStatistics();
  return stats?.bySpotType || [];
}

/**
 * Get statistics grouped by position
 */
export async function getStatisticsByPosition(): Promise<PositionStats[]> {
  const stats = await getUserStatistics();
  return stats?.byPosition || [];
}

// ============================================================================
// STREAK TRACKING
// ============================================================================

/**
 * Get streak information for the current user
 */
export async function getUserStreaks(): Promise<StreakStats | null> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    console.error("No authenticated user");
    return null;
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('current_streak, best_streak, last_session_date')
    .eq('id', user.id)
    .single();

  if (error) {
    console.error("Error fetching streak data:", error);
    return null;
  }

  return {
    currentStreak: data?.current_streak || 0,
    bestStreak: data?.best_streak || 0,
    lastSessionDate: data?.last_session_date || null
  };
}
