import { useState, useCallback } from 'react';
import { PositionId, PhaseId } from '@/data/learnContent';

export interface LearnNavigationState {
  position: PositionId | null;
  phase: PhaseId;
}

export interface UseLearnNavigationReturn {
  state: LearnNavigationState;
  selectPosition: (position: PositionId) => void;
  selectPhase: (phase: PhaseId) => void;
  goBack: () => void;
  reset: () => void;
  isPositionSelected: boolean;
}

export const useLearnNavigation = (): UseLearnNavigationReturn => {
  const [state, setState] = useState<LearnNavigationState>({
    position: null,
    phase: 'preflop', // Default to preflop
  });

  const selectPosition = useCallback((position: PositionId) => {
    setState({
      position,
      phase: 'preflop', // Always default to preflop when selecting a position
    });
  }, []);

  const selectPhase = useCallback((phase: PhaseId) => {
    setState(prev => ({
      ...prev,
      phase,
    }));
  }, []);

  const goBack = useCallback(() => {
    setState(prev => {
      if (prev.position) {
        // Go back to root (position list)
        return { position: null, phase: 'preflop' };
      }
      return prev;
    });
  }, []);

  const reset = useCallback(() => {
    setState({ position: null, phase: 'preflop' });
  }, []);

  return {
    state,
    selectPosition,
    selectPhase,
    goBack,
    reset,
    isPositionSelected: state.position !== null,
  };
};
