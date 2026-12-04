/**
 * DifficultySelector - Training mode selection screen
 *
 * Shown at the start of a new day before training begins.
 * Allows user to choose between Classic (easy) and Hard modes.
 */

import { Zap, Target } from 'lucide-react';
import { DifficultyCard } from '@/components/DifficultyCard';
import { DifficultyMode } from '@/lib/serverApi';

interface DifficultySelectorProps {
  difficultyMode: DifficultyMode;
  onDifficultyChange: (mode: DifficultyMode) => void;
  onStartTraining: () => void;
}

export function DifficultySelector({
  difficultyMode,
  onDifficultyChange,
  onStartTraining,
}: DifficultySelectorProps) {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background p-6">
      <div className="text-center max-w-md space-y-8 animate-scale-in">
        {/* Title */}
        <div className="space-y-2">
          <h1 className="font-arcade text-2xl text-primary">Choose Difficulty</h1>
          <p className="text-muted-foreground">Select your training mode for today</p>
        </div>

        {/* Difficulty Options */}
        <div className="grid grid-cols-2 gap-6">
          <DifficultyCard
            title="Classic"
            icon={Zap}
            isSelected={difficultyMode === 'easy'}
            onClick={() => onDifficultyChange('easy')}
            variant="classic"
          />
          <DifficultyCard
            title="Hard"
            icon={Target}
            isSelected={difficultyMode === 'hard'}
            onClick={() => onDifficultyChange('hard')}
            variant="hard"
          />
        </div>

        {/* Info text */}
        <p className="text-sm text-muted-foreground">
          You can change this at the start of each day
        </p>

        {/* Start Button */}
        <button
          onClick={onStartTraining}
          className="w-full px-6 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
        >
          Start Training
        </button>
      </div>
    </div>
  );
}
