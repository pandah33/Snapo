/**
 * User Statistics Types
 *
 * These types represent the new user_statistics and user_position_statistics tables.
 *
 * Note: You can also regenerate all Supabase types by running:
 * npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/integrations/supabase/types.ts
 */

// ============================================================================
// DATABASE TABLE TYPES
// ============================================================================

export interface UserStatistics {
  id: string;
  user_id: string;
  spot_type: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN' | null; // null = overall stats

  // Answer Statistics
  total_attempts: number;
  correct_answers: number;
  wrong_answers: number;
  accuracy_percentage: number; // Auto-calculated by database

  // Time Tracking
  first_attempt_at: string | null;
  last_attempt_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserPositionStatistics {
  id: string;
  user_id: string;
  spot_type: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN';
  hero_position: string; // BTN, CO, HJ, SB, BB, etc.

  // Answer Statistics
  total_attempts: number;
  correct_answers: number;
  wrong_answers: number;
  accuracy_percentage: number; // Auto-calculated by database

  // Time Tracking
  first_attempt_at: string | null;
  last_attempt_at: string | null;
  created_at: string;
  updated_at: string;
}

// ============================================================================
// AGGREGATED STATISTICS TYPES (for display/UI)
// ============================================================================

export interface OverallStats {
  totalAttempts: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracyPercentage: number;
}

export interface SpotTypeStats {
  spotType: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN';
  totalAttempts: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracyPercentage: number;
}

export interface PositionStats {
  position: string;
  spotType: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN';
  totalAttempts: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracyPercentage: number;
}

export interface StreakStats {
  currentStreak: number;
  bestStreak: number;
  lastSessionDate: string | null;
}

export interface UserStatsResponse {
  overall: OverallStats;
  bySpotType: SpotTypeStats[];
  byPosition: PositionStats[];
  streaks: StreakStats;
}
