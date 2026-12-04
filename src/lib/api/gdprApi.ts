/**
 * GDPR API - Data Export and Account Deletion
 *
 * Implements GDPR compliance features:
 * - Article 20: Right to data portability (exportUserData)
 * - Article 17: Right to erasure (deleteAccount)
 */

import { supabase } from '@/integrations/supabase/safeClient';
import { invokeWithAuthRetry, handleResultError, type ApiResult } from './utils';

// ============================================================================
// GDPR Article 20: Data Export
// ============================================================================

/**
 * GDPR Article 20: Export all user data
 *
 * Returns a JSON object containing all user data:
 * - Profile information
 * - Statistics (aggregate and by position)
 * - Game hands history
 * - Sessions
 * - Daily completions
 * - XP awards
 * - Streak transitions
 *
 * SECURITY: Only returns data for the authenticated user (enforced server-side)
 */
export interface UserDataExport {
  export_date: string;
  user_id: string;
  profile: {
    created_at: string;
    updated_at: string;
    current_streak: number;
    best_streak: number;
    total_sessions: number;
    last_session_date: string | null;
    total_xp: number;
    hands_today: number;
    last_hand_date: string | null;
  };
  statistics: Array<{
    spot_type: string | null;
    total_attempts: number;
    correct_answers: number;
    wrong_answers: number;
    accuracy_percentage: number;
    first_attempt_at: string | null;
    last_attempt_at: string | null;
  }>;
  position_statistics: Array<{
    spot_type: string;
    hero_position: string;
    total_attempts: number;
    correct_answers: number;
    wrong_answers: number;
    accuracy_percentage: number;
    first_attempt_at: string | null;
    last_attempt_at: string | null;
  }>;
  game_hands: Array<{
    created_at: string;
    answered_at: string | null;
    spot_type: string;
    hand_notation: string;
    hero_position: string;
    villain_position: string | null;
    stack_bb: number;
    correct_action: string;
    user_action: string | null;
    is_correct: boolean | null;
  }>;
  sessions: Array<{
    session_date: string;
    score: number;
    completed: boolean;
    created_at: string;
  }>;
  daily_completions: Array<{
    completed_date: string;
    completed_at: string;
    hands_completed: number;
    streak_at_completion: number;
    xp_awarded: number | null;
  }>;
  xp_awards: Array<{
    amount: number;
    reason: string;
    awarded_date: string;
    awarded_at: string;
    total_xp_before: number;
    total_xp_after: number;
    streak_at_award: number;
  }>;
  streak_transitions: Array<{
    transition_type: string;
    transitioned_at: string;
    transition_date: string;
    old_streak: number;
    new_streak: number;
    best_streak_at_time: number;
    reason: string | null;
  }>;
}

export async function exportUserData(): Promise<UserDataExport> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Not authenticated');
  }

  // Call the RPC - it's defined in the database types
  const { data, error } = await supabase.rpc('export_user_data');

  if (error) {
    console.error('[exportUserData] Error:', error);
    throw new Error('Failed to export user data');
  }

  return data as unknown as UserDataExport;
}

// ============================================================================
// GDPR Article 17: Account Deletion
// ============================================================================

/**
 * GDPR Article 17: Delete user account and all data
 *
 * Permanently deletes the user's account and ALL associated data.
 * This action is IRREVERSIBLE.
 *
 * Deleted data includes:
 * - Profile
 * - Game hands
 * - Statistics
 * - Sessions
 * - Daily completions
 * - XP awards
 * - Streak transitions
 * - User roles
 *
 * SECURITY: Server-side deletion via Edge Function with service role
 */
export interface DeleteAccountResult extends ApiResult {
  message?: string;
}

export async function deleteAccount(): Promise<DeleteAccountResult> {
  try {
    const { data, error, response } = await invokeWithAuthRetry<DeleteAccountResult>(
      'delete-account',
      {}
    );

    if (error) {
      return handleResultError<DeleteAccountResult>(
        error,
        response,
        'deleteAccount',
        'Failed to delete account',
        { 404: 'User not found' }
      );
    }

    return data || { success: false, error: 'No response from server' };
  } catch (err) {
    console.error('[deleteAccount] Unexpected error:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}
