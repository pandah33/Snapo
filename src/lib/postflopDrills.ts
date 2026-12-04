/**
 * Postflop Drill Data Structure
 *
 * Each drill represents a single postflop decision scenario.
 * v1: IP (BTN / CO / HJ) vs BB, FLOP only
 * v2: Also BB vs BTN (BB defending vs c-bet)
 *
 * DRILLS: 500 BTN scenarios + 500 BB scenarios = 1000 total
 */

import { POSTFLOP_DRILLS_500, DRILLS_COUNT } from './postflopDrillsData';
import { POSTFLOP_BB_DRILLS_500, BB_DRILLS_COUNT } from './postflopBBDrillsData';

export interface PostflopDrill {
  id: string;
  /** Hero position */
  heroPos: 'BTN' | 'CO' | 'HJ' | 'BB';
  /** Villain position */
  villainPos: 'BB' | 'BTN';
  /** Effective stack in big blinds */
  stackBb: number;
  /** Pot type description */
  potType: 'Single-raised pot';
  /** Street (always FLOP for v1) */
  street: 'Flop';
  /** Hero's hole cards [card1, card2] */
  heroCards: [string, string];
  /** Board cards (3 for flop) */
  boardCards: [string, string, string];
  /** Situation prompt shown above action buttons */
  situationPrompt: string;
  /** Correct action */
  correctAction: PostflopAction;
  /** Short explanation for feedback (max 1 sentence) */
  explanation: string;
  /** Reusable rule shown in bold after explanation */
  rule: string;
}

/** BTN perspective actions (hero is aggressor IP) */
export type PostflopActionBTN = 'check' | 'bet-fold' | 'bet-call';

/** BB perspective actions (hero is defender OOP, facing c-bet) */
export type PostflopActionBB = 'check-call' | 'check-raise' | 'check-fold';

/** All possible postflop actions */
export type PostflopAction = PostflopActionBTN | PostflopActionBB;

/** Drill perspective — which side hero is playing */
export type DrillPerspective = 'btn-vs-bb' | 'bb-vs-btn';

/** Derive perspective from a drill */
export function getDrillPerspective(drill: PostflopDrill): DrillPerspective {
  return drill.heroPos === 'BB' ? 'bb-vs-btn' : 'btn-vs-bb';
}

/** Get the action set for a given perspective */
export function getActionsForPerspective(perspective: DrillPerspective): PostflopAction[] {
  return perspective === 'bb-vs-btn'
    ? ['check-call', 'check-raise', 'check-fold']
    : ['check', 'bet-fold', 'bet-call'];
}

/** Action labels for display (buttons) */
export const ACTION_LABELS: Record<PostflopAction, string> = {
  // BTN perspective
  'check': 'CHECK',
  'bet-fold': 'BET → FOLD vs raise',
  'bet-call': 'BET → CALL vs raise',
  // BB perspective
  'check-call': 'CHECK-CALL',
  'check-raise': 'CHECK-RAISE',
  'check-fold': 'CHECK-FOLD',
};

/** Action labels for feedback display */
export const ACTION_FEEDBACK_LABELS: Record<PostflopAction, string> = {
  // BTN perspective
  'check': 'Check',
  'bet-fold': 'Bet → Fold',
  'bet-call': 'Bet → Call',
  // BB perspective
  'check-call': 'Check-Call',
  'check-raise': 'Check-Raise',
  'check-fold': 'Check-Fold',
};

/**
 * All postflop drill scenarios (BTN + BB combined)
 */
export const ALL_POSTFLOP_DRILLS: PostflopDrill[] = [
  ...(POSTFLOP_DRILLS_500 as PostflopDrill[]),
  ...(POSTFLOP_BB_DRILLS_500 as PostflopDrill[]),
];

/** BTN-only drills (backward compat) */
export const POSTFLOP_DRILLS: PostflopDrill[] = POSTFLOP_DRILLS_500 as PostflopDrill[];

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Track recently shown drills to avoid repetition
 * Uses a Set with max size to prevent memory issues
 */
const MAX_RECENT_DRILLS = 100;
const recentDrillIds = new Set<string>();

/**
 * Get the filtered drill pool based on perspective
 */
function getFilteredPool(perspective?: DrillPerspective | 'all'): PostflopDrill[] {
  if (!perspective || perspective === 'all') return ALL_POSTFLOP_DRILLS;
  return ALL_POSTFLOP_DRILLS.filter(d => getDrillPerspective(d) === perspective);
}

/**
 * Get a random drill from the pool
 * Avoids showing recently seen drills when possible
 */
export function getRandomDrill(perspective?: DrillPerspective | 'all'): PostflopDrill {
  const allInPool = getFilteredPool(perspective);

  // Get drills not recently shown
  const availableDrills = allInPool.filter(d => !recentDrillIds.has(d.id));

  // If all drills have been shown recently, clear history and use all
  const pool = availableDrills.length > 0 ? availableDrills : allInPool;

  // Pick random drill from pool
  const index = Math.floor(Math.random() * pool.length);
  const drill = pool[index];

  // Track this drill
  recentDrillIds.add(drill.id);
  if (recentDrillIds.size > MAX_RECENT_DRILLS) {
    // Remove oldest entry (first one added)
    const firstId = recentDrillIds.values().next().value;
    if (firstId) recentDrillIds.delete(firstId);
  }

  return drill;
}

/**
 * Get the next drill (randomized, avoids repetition)
 */
export function getNextDrill(currentId: string, perspective?: DrillPerspective | 'all'): PostflopDrill {
  // Just get another random drill (avoiding current and recent)
  recentDrillIds.add(currentId);
  return getRandomDrill(perspective);
}

/**
 * Get count of available drills
 */
export function getDrillsCount(): number {
  return DRILLS_COUNT + BB_DRILLS_COUNT;
}

/**
 * Get drills by board type for targeted practice
 */
export function getDrillsByBoardType(type: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H'): PostflopDrill[] {
  const prefix = `drill-${type.toLowerCase()}`;
  return ALL_POSTFLOP_DRILLS.filter(d => d.id.startsWith(prefix));
}

/**
 * Get drills by action type for targeted practice
 */
export function getDrillsByAction(action: PostflopAction): PostflopDrill[] {
  return ALL_POSTFLOP_DRILLS.filter(d => d.correctAction === action);
}

/**
 * Get a drill by its ID
 * Used for looking up drill details during review
 */
export function getDrillById(drillId: string): PostflopDrill | undefined {
  return ALL_POSTFLOP_DRILLS.find(d => d.id === drillId);
}
