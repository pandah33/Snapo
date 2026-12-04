/**
 * Comprehensive TypeScript types for the improved poker database schema
 * Matches: supabase/migrations/20260107000000_improve_poker_database.sql
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Street of play in poker
 */
export enum PokerStreet {
  PREFLOP = 'preflop',
  FLOP = 'flop',
  TURN = 'turn',
  RIVER = 'river',
}

/**
 * Type of action the player is facing
 */
export enum FacingActionType {
  NONE = 'none',           // First to act, no action before
  LIMP = 'limp',           // Someone limped
  OPEN = 'open',           // Someone opened (first raise)
  CALL = 'call',           // Someone called
  RAISE = 'raise',         // Someone raised (generic)
  THREE_BET = '3bet',      // Three-bet
  FOUR_BET = '4bet',       // Four-bet
  FIVE_BET = '5bet',       // Five-bet or higher
  CHECK = 'check',         // Someone checked
  ALLIN = 'allin',         // Someone went all-in
}

/**
 * Player action/decision
 */
export enum PlayerAction {
  FOLD = 'fold',
  CHECK = 'check',
  CALL = 'call',
  RAISE = 'raise',
  OPEN = 'open',           // First to act raise
  THREE_BET = '3bet',      // Three-bet
  FOUR_BET = '4bet',       // Four-bet
  ALLIN = 'allin',         // All-in
  LIMP = 'limp',           // Limp in
}

/**
 * Poker positions
 */
export enum Position {
  BTN = 'BTN',
  CO = 'CO',
  HJ = 'HJ',
  MP = 'MP',
  EP = 'EP',
  SB = 'SB',
  BB = 'BB',
}

// ============================================================================
// ACTION HISTORY TYPES
// ============================================================================

/**
 * Single action in a betting sequence
 */
export interface PokerAction {
  position: string;
  action: PlayerAction | string;
  amount_bb?: number;
  timestamp?: string;
}

/**
 * Preflop action sequence
 */
export interface PreflopActionHistory {
  actions: PokerAction[];
  pot_bb: number;
}

/**
 * Street action history (flop, turn, river)
 */
export interface StreetActionHistory {
  cards?: string[];
  actions: PokerAction[];
  pot_bb: number;
}

/**
 * Complete action history for all streets
 */
export interface CompleteActionHistory {
  preflop?: PreflopActionHistory;
  flop?: StreetActionHistory;
  turn?: StreetActionHistory;
  river?: StreetActionHistory;
}

/**
 * Alternative actions with EVs and frequencies
 */
export interface AlternativeAction {
  ev: number;
  frequency: number;
}

export interface AlternativeActions {
  fold?: AlternativeAction;
  check?: AlternativeAction;
  call?: AlternativeAction;
  raise?: AlternativeAction;
  [key: string]: AlternativeAction | undefined;
}

// ============================================================================
// DATABASE TYPES
// ============================================================================

/**
 * Complete game hand record from database
 */
export interface GameHand {
  // Core Identification
  id: string;
  session_id: string | null;
  user_id: string;
  created_at: string;
  answered_at: string | null;

  // Game Context
  street: PokerStreet;
  spot_type: string;
  stack_bb: number;

  // Position Information
  hero_position: string;
  villain_position: string | null;
  num_players: number;

  // Action Facing Hero
  facing_action: FacingActionType;
  facing_amount_bb: number | null;
  pot_size_bb: number;
  effective_stack_bb: number | null;

  // Board Information (Postflop)
  board_cards: string[] | null;

  // Hand Information
  hero_cards: string[];
  hand_notation: string;

  // Action History
  preflop_action: PreflopActionHistory | null;
  action_history: CompleteActionHistory | null;
  situation_description: string | null;

  // Decision and Result
  correct_action: PlayerAction;
  correct_sizing_bb: number | null;
  user_action: PlayerAction | null;
  user_sizing_bb: number | null;
  is_correct: boolean | null;
  is_sizing_correct: boolean | null;

  // Additional Context
  solver_ev: number | null;
  alternative_actions: AlternativeActions | null;
  tags: string[] | null;
  difficulty_level: number | null;
  notes: string | null;
  explanation: string | null;
}

/**
 * Insert type for creating new game hands
 */
export interface GameHandInsert {
  // Required fields
  user_id: string;
  street: PokerStreet;
  spot_type: string;
  stack_bb: number;
  hero_position: string;
  pot_size_bb: number;
  hero_cards: string[];
  hand_notation: string;
  correct_action: PlayerAction;

  // Optional identification
  session_id?: string | null;

  // Optional game context
  num_players?: number;

  // Optional position
  villain_position?: string | null;

  // Optional facing action
  facing_action?: FacingActionType;
  facing_amount_bb?: number | null;
  effective_stack_bb?: number | null;

  // Optional board (postflop)
  board_cards?: string[] | null;

  // Optional action history
  preflop_action?: PreflopActionHistory | null;
  action_history?: CompleteActionHistory | null;
  situation_description?: string | null;

  // Optional decision details
  correct_sizing_bb?: number | null;
  user_action?: PlayerAction | null;
  user_sizing_bb?: number | null;
  is_correct?: boolean | null;
  is_sizing_correct?: boolean | null;
  answered_at?: string | null;

  // Optional additional context
  solver_ev?: number | null;
  alternative_actions?: AlternativeActions | null;
  tags?: string[] | null;
  difficulty_level?: number | null;
  notes?: string | null;
  explanation?: string | null;
}

/**
 * Update type for modifying game hands
 */
export interface GameHandUpdate {
  user_action?: PlayerAction | null;
  user_sizing_bb?: number | null;
  is_correct?: boolean | null;
  is_sizing_correct?: boolean | null;
  answered_at?: string | null;
  notes?: string | null;
}

// ============================================================================
// VIEW TYPES
// ============================================================================

/**
 * Game hand with calculated statistics
 */
export interface GameHandWithStats extends GameHand {
  pot_odds_percentage: number | null;
  bet_to_stack_ratio: number | null;
}

// ============================================================================
// HELPER TYPES FOR FILTERING AND QUERYING
// ============================================================================

/**
 * Filters for querying game hands
 */
export interface GameHandFilters {
  street?: PokerStreet;
  spot_type?: string;
  hero_position?: string;
  facing_action?: FacingActionType;
  is_correct?: boolean;
  difficulty_level?: number;
  tags?: string[];
  min_stack_bb?: number;
  max_stack_bb?: number;
  date_from?: string;
  date_to?: string;
}

/**
 * Statistics summary for a set of hands
 */
export interface HandStatistics {
  total_hands: number;
  correct_answers: number;
  wrong_answers: number;
  unanswered: number;
  accuracy_percentage: number;
  by_street?: Record<PokerStreet, {
    total: number;
    correct: number;
    accuracy: number;
  }>;
  by_position?: Record<string, {
    total: number;
    correct: number;
    accuracy: number;
  }>;
  by_spot_type?: Record<string, {
    total: number;
    correct: number;
    accuracy: number;
  }>;
}

// ============================================================================
// SPOT TYPE CONSTANTS
// ============================================================================

/**
 * Common spot types used in poker training
 */
export const SPOT_TYPES = {
  // Preflop
  OPEN: 'OPEN',
  DEFEND_VS_OPEN: 'DEFEND_VS_OPEN',
  THREE_BET: '3BET',
  FOUR_BET: '4BET',
  CALL_3BET: 'CALL_3BET',
  SQUEEZE: 'SQUEEZE',
  ISO: 'ISO',
  SHOVE: 'SHOVE',

  // Postflop
  CBET: 'CBET',
  DEFEND_CBET: 'DEFEND_CBET',
  FLOAT: 'FLOAT',
  PROBE: 'PROBE',
  DELAYED_CBET: 'DELAYED_CBET',
  CHECK_RAISE: 'CHECK_RAISE',
  DONK_BET: 'DONK_BET',
} as const;

export type SpotType = typeof SPOT_TYPES[keyof typeof SPOT_TYPES];

// ============================================================================
// COMMON TAG CONSTANTS
// ============================================================================

/**
 * Common tags for categorizing hands
 */
export const COMMON_TAGS = {
  MULTIWAY: 'multiway',
  HEADS_UP: 'heads-up',
  THREE_BET_POT: '3bet-pot',
  FOUR_BET_POT: '4bet-pot',
  SINGLE_RAISED_POT: 'srp',
  IN_POSITION: 'in-position',
  OUT_OF_POSITION: 'oop',
  DEEP_STACKED: 'deep-stacked',
  SHORT_STACKED: 'short-stacked',
  POLARIZED: 'polarized',
  MERGED: 'merged',
  BLUFF: 'bluff',
  VALUE: 'value',
  DRAW: 'draw',
  MADE_HAND: 'made-hand',
} as const;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Check if a hand is preflop
 */
export function isPreflopHand(hand: GameHand): boolean {
  return hand.street === PokerStreet.PREFLOP;
}

/**
 * Check if a hand is postflop
 */
export function isPostflopHand(hand: GameHand): boolean {
  return hand.street !== PokerStreet.PREFLOP;
}

/**
 * Get display name for street
 */
export function getStreetDisplayName(street: PokerStreet): string {
  const names: Record<PokerStreet, string> = {
    [PokerStreet.PREFLOP]: 'Preflop',
    [PokerStreet.FLOP]: 'Flop',
    [PokerStreet.TURN]: 'Turn',
    [PokerStreet.RIVER]: 'River',
  };
  return names[street];
}

/**
 * Calculate pot odds percentage
 */
export function calculatePotOdds(potSize: number, betToCall: number): number {
  if (betToCall === 0) return 0;
  return Math.round((betToCall / (potSize + betToCall)) * 100 * 100) / 100;
}

/**
 * Format BB amount for display
 */
export function formatBB(amount: number): string {
  return `${amount.toFixed(1)}BB`;
}

/**
 * Validate hand notation
 */
export function isValidHandNotation(notation: string): boolean {
  // Matches patterns like: AA, AKs, AKo, 72s, JTs, etc.
  return /^[AKQJT2-9]{2}[so]?$/.test(notation);
}
