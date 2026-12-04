/**
 * Difficulty Mode Storage Utilities
 *
 * Handles persistence of the user's difficulty mode preference in localStorage.
 * The difficulty mode is locked after the first hand of the day is played.
 */

import { DifficultyMode } from '@/lib/serverApi';

const DIFFICULTY_MODE_KEY = 'snapo_difficulty_mode';

/**
 * Get saved difficulty mode from localStorage
 * @returns The saved difficulty mode, or 'easy' as default
 */
export function getSavedDifficultyMode(): DifficultyMode {
  try {
    const saved = localStorage.getItem(DIFFICULTY_MODE_KEY);
    if (saved === 'easy' || saved === 'hard') {
      return saved;
    }
  } catch (e) {
    console.warn('[difficultyMode] Could not read from localStorage:', e);
  }
  return 'easy'; // Default to easy
}

/**
 * Save difficulty mode to localStorage
 * @param mode The difficulty mode to save
 */
export function saveDifficultyMode(mode: DifficultyMode): void {
  try {
    localStorage.setItem(DIFFICULTY_MODE_KEY, mode);
  } catch (e) {
    console.warn('[difficultyMode] Could not save to localStorage:', e);
  }
}
