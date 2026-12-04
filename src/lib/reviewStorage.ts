/**
 * Review Progress Storage
 *
 * Persists review progress in localStorage so users can resume
 * where they left off if they exit and come back.
 *
 * Progress is keyed by UTC date - a new day automatically resets progress.
 *
 * INVARIANTS:
 * - Read-only: This module only manages UI state, not game data
 * - No server writes: localStorage only
 * - Day-scoped: Progress resets automatically on new UTC day
 */

const STORAGE_KEY = 'snapo_review_progress';

interface ReviewProgress {
  date: string;        // UTC date string (e.g., "2026-01-16")
  currentIndex: number; // Last viewed index
}

/**
 * Get the current UTC date as a string (YYYY-MM-DD)
 * Matches server-side day boundary logic
 */
export function getUtcDateString(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get saved review progress index for today.
 * Returns 0 if no saved progress or if saved progress is from a different day.
 */
export function getReviewProgress(): number {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return 0;

    const progress: ReviewProgress = JSON.parse(stored);

    // Check if the saved progress is from today
    if (progress.date !== getUtcDateString()) {
      // Different day - reset progress
      localStorage.removeItem(STORAGE_KEY);
      return 0;
    }

    return progress.currentIndex;
  } catch (err) {
    console.error('[reviewStorage] Failed to load progress:', err);
    return 0;
  }
}

/**
 * Save current review progress index.
 * Saves with today's UTC date for automatic day-boundary reset.
 */
export function saveReviewProgress(index: number): void {
  try {
    const progress: ReviewProgress = {
      date: getUtcDateString(),
      currentIndex: index,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('[reviewStorage] Failed to save progress:', err);
    // Non-fatal: user can still review, just won't persist
  }
}

/**
 * Clear saved review progress.
 * Called when user completes reviewing all wrong hands.
 */
export function clearReviewProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('[reviewStorage] Failed to clear progress:', err);
  }
}
