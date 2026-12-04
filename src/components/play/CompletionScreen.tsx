/**
 * CompletionScreen - Daily set completion celebration
 *
 * Shown when the user completes their daily hand quota.
 * Displays XP reward, streak info, and optional review of wrong hands.
 * Supports unified session with both preflop and postflop review.
 */

import { Trophy, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StreakChip from '@/components/profile/StreakChip';
import { GAME_CONFIG } from '@/config/game';
import { DailyProgress, ServerSpot, type PostflopWrongHand } from '@/lib/serverApi';

interface CompletionScreenProps {
  dailyProgress: DailyProgress;
  wrongHands: ServerSpot[];
  wrongHandsLoading: boolean;
  onStartReview: () => void;
  wrongPostflopHands?: PostflopWrongHand[];
  wrongPostflopHandsLoading?: boolean;
  onStartPostflopReview?: () => void;
}

export function CompletionScreen({
  dailyProgress,
  wrongHands,
  wrongHandsLoading,
  onStartReview,
  wrongPostflopHands,
  wrongPostflopHandsLoading,
  onStartPostflopReview,
}: CompletionScreenProps) {
  const navigate = useNavigate();

  const totalWrongLoading = wrongHandsLoading || !!wrongPostflopHandsLoading;
  const totalWrongCount = wrongHands.length + (wrongPostflopHands?.length ?? 0);
  const isPerfectDay = !totalWrongLoading && totalWrongCount === 0;

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background p-6">
      <div className="text-center max-w-md space-y-6 animate-scale-in">
        {/* Trophy icon */}
        <div className="relative mx-auto w-24 h-24">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl animate-pulse" />
          <Trophy className="relative w-24 h-24 text-primary mx-auto" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="font-arcade text-2xl text-primary">Daily Set Complete!</h1>
          <p className="text-muted-foreground">
            You completed {GAME_CONFIG.DAILY_TOTAL_REQUIRED} hands today
          </p>
        </div>

        {/* XP Reward */}
        <div className="bg-card rounded-xl p-6 border border-border space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="text-lg font-bold">Well done!</span>
          </div>

          {/* XP Badge */}
          <div className="flex items-center justify-center gap-3">
            <div className="px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg border border-primary/30">
              <span className="text-xl font-bold text-primary">
                +{GAME_CONFIG.XP_PER_DAILY_COMPLETION} XP
              </span>
            </div>
          </div>
        </div>

        {/* Streak */}
        <div className="flex items-center justify-center gap-6 text-sm">
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center mb-1">
              <StreakChip streak={dailyProgress.currentStreak} size="md" />
              <span className="font-bold text-lg">{dailyProgress.currentStreak}</span>
            </div>
            <div className="text-muted-foreground text-xs">Consecutive Days</div>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <div className="font-bold text-lg mb-1">{dailyProgress.bestStreak}</div>
            <div className="text-muted-foreground text-xs">Best Consecutive Days</div>
          </div>
        </div>

        {/* Review Wrong Hands */}
        <div className="space-y-3">
          {totalWrongLoading ? (
            <div className="text-muted-foreground text-sm">Loading review data...</div>
          ) : isPerfectDay ? (
            <div className="text-center py-2">
              <span className="text-3xl mb-2 block">&#127919;</span>
              <p className="text-lg font-semibold text-primary">Perfect Day!</p>
              <p className="text-sm text-muted-foreground">No mistakes to review</p>
            </div>
          ) : (
            <>
              {wrongHands.length > 0 && (
                <button
                  onClick={onStartReview}
                  className="w-full px-6 py-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/10 transition-colors"
                >
                  Review Preflop Mistakes ({wrongHands.length})
                </button>
              )}
              {(wrongPostflopHands?.length ?? 0) > 0 && onStartPostflopReview && (
                <button
                  onClick={onStartPostflopReview}
                  className="w-full px-6 py-3 border-2 border-violet-500 text-violet-400 rounded-xl font-semibold hover:bg-violet-500/10 transition-colors"
                >
                  Review Postflop Mistakes ({wrongPostflopHands!.length})
                </button>
              )}
            </>
          )}
        </div>

        {/* Action */}
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Daily limit reached! Come back tomorrow for more hands.
          </p>
          <button
            onClick={() => navigate('/home')}
            className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
