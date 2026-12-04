import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { PostflopTable } from '@/components/PostflopTable';
import { PostflopFeedback } from '@/components/PostflopFeedback';
import { PostflopReviewHandCard } from '@/components/PostflopReviewHandCard';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { GAME_CONFIG } from '@/config/game';
import {
  getPostflopDailyProgress,
  validatePostflopAnswer,
  getTodayWrongPostflopHands,
  type PostflopDailyProgress,
  type PostflopWrongHand,
} from '@/lib/serverApi';
import {
  getRandomDrill,
  getNextDrill,
  getDrillPerspective,
  getActionsForPerspective,
  ACTION_LABELS,
  type PostflopDrill as DrillType,
  type PostflopAction,
  type DrillPerspective,
} from '@/lib/postflopDrills';
import SessionCounters from '@/components/profile/SessionCounters';

/**
 * POSTFLOP DRILL PAGE
 *
 * State Machine:
 * ┌──────────────────┐
 * │  AWAITING_ACTION │ ← User can click action buttons
 * └────────┬─────────┘
 *          │ user clicks action
 *          ▼
 * ┌──────────────────┐
 * │ FEEDBACK_VISIBLE │ ← Feedback shown with explanation + rule
 * └────────┬─────────┘
 *          │ user clicks Next or timer
 *          ▼
 * │  Next drill loads (back to AWAITING_ACTION)
 *
 * NOW with daily limit:
 * - 50 postflop hands per day (separate from preflop)
 * - Server-side validation via validate-postflop-answer edge function
 * - Progress counter displayed at top
 * - Completion screen shown when limit reached
 */

type DrillState = 'AWAITING_ACTION' | 'FEEDBACK_VISIBLE' | 'VALIDATING' | 'COMPLETE' | 'REVIEWING';

const PostflopDrillPage = () => {
  const navigate = useNavigate();
  const { playTap, playCorrect, playIncorrect } = useSoundEffects();

  // Perspective filter
  const [perspective, setPerspective] = useState<DrillPerspective | 'all'>('all');

  // Current drill
  const [drill, setDrill] = useState<DrillType>(() => getRandomDrill());

  // State machine state
  const [state, setState] = useState<DrillState>('AWAITING_ACTION');

  // User's action (only set after answering)
  const [userAction, setUserAction] = useState<PostflopAction | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  // Button press feedback
  const [pressing, setPressing] = useState<PostflopAction | null>(null);

  // Guard to prevent double actions
  const hasAnsweredRef = useRef(false);

  // Daily progress tracking
  const [progress, setProgress] = useState<PostflopDailyProgress | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isLoadingProgress, setIsLoadingProgress] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Wrong hands review state
  const [wrongHands, setWrongHands] = useState<PostflopWrongHand[]>([]);
  const [wrongHandsLoading, setWrongHandsLoading] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);

  // Table theme based on drill id
  const tableTheme = drill.id.charCodeAt(drill.id.length - 1) % 4;

  // Generate a unique hand ID for each drill
  const handIdRef = useRef<string>(crypto.randomUUID());

  // Load daily progress on mount
  useEffect(() => {
    async function loadProgress() {
      try {
        setIsLoadingProgress(true);
        const dailyProgress = await getPostflopDailyProgress();
        setProgress(dailyProgress);

        // If already complete, show completion screen
        if (dailyProgress.isComplete) {
          setState('COMPLETE');
        }
      } catch (err) {
        console.error('[PostflopDrill] Failed to load progress:', err);
        setError(err instanceof Error ? err.message : 'Failed to load progress');
      } finally {
        setIsLoadingProgress(false);
      }
    }
    loadProgress();
  }, []);

  // Fetch wrong hands when entering COMPLETE state
  useEffect(() => {
    if (state !== 'COMPLETE') return;

    async function loadWrongHands() {
      try {
        setWrongHandsLoading(true);
        const hands = await getTodayWrongPostflopHands();
        setWrongHands(hands);
      } catch (err) {
        console.error('[PostflopDrill] Failed to load wrong hands:', err);
        // Don't set error - just show completion without review option
      } finally {
        setWrongHandsLoading(false);
      }
    }
    loadWrongHands();
  }, [state]);

  /**
   * Handle user action selection
   */
  const handleAction = useCallback(async (action: PostflopAction) => {
    // Guard: Only allow action from AWAITING_ACTION state
    if (state !== 'AWAITING_ACTION' || hasAnsweredRef.current) {
      return;
    }

    hasAnsweredRef.current = true;
    playTap();
    setState('VALIDATING');

    try {
      // Call server-side validation
      const result = await validatePostflopAnswer(
        handIdRef.current,
        action,
        {
          drillId: drill.id,
          heroPos: drill.heroPos,
          villainPos: drill.villainPos,
          stackBb: drill.stackBb,
          heroCards: drill.heroCards,
          boardCards: drill.boardCards,
          correctAction: drill.correctAction,
        }
      );

      const correct = result.isCorrect;

      setUserAction(action);
      setIsCorrect(correct);

      // Update correct count for display
      if (correct) {
        setCorrectCount(prev => prev + 1);
      }

      // Play feedback sound
      setTimeout(() => {
        if (correct) {
          playCorrect();
        } else {
          playIncorrect();
          if (navigator.vibrate) {
            navigator.vibrate([50]);
          }
        }
      }, 100);

      // Update progress
      setProgress(prev => prev ? {
        ...prev,
        handsToday: prev.handsToday + 1,
        isComplete: prev.handsToday + 1 >= prev.dailyTarget,
      } : null);

      setState('FEEDBACK_VISIBLE');

    } catch (err) {
      console.error('[PostflopDrill] Validation error:', err);

      // Check if it's the daily limit error
      if (err instanceof Error && err.message.includes('Daily postflop limit reached')) {
        setProgress(prev => prev ? { ...prev, isComplete: true } : null);
        setState('COMPLETE');
        return;
      }

      // For other errors, fall back to client-side validation
      const correct = action === drill.correctAction;
      setUserAction(action);
      setIsCorrect(correct);

      if (correct) {
        setCorrectCount(prev => prev + 1);
        playCorrect();
      } else {
        playIncorrect();
        if (navigator.vibrate) {
          navigator.vibrate([50]);
        }
      }

      setState('FEEDBACK_VISIBLE');
    }
  }, [state, drill, playTap, playCorrect, playIncorrect]);

  /**
   * Advance to next drill
   */
  const handleNextDrill = useCallback(() => {
    // Check if complete
    if (progress?.isComplete) {
      setState('COMPLETE');
      return;
    }

    // Reset state
    hasAnsweredRef.current = false;
    setUserAction(null);
    setIsCorrect(false);

    // Generate new hand ID for next drill
    handIdRef.current = crypto.randomUUID();

    // Get next drill (randomized, filtered by perspective)
    const nextDrill = getNextDrill(drill.id, perspective);
    setDrill(nextDrill);
    setState('AWAITING_ACTION');
  }, [drill.id, progress?.isComplete, perspective]);

  /**
   * Handle perspective change
   */
  const handlePerspectiveChange = useCallback((newPerspective: DrillPerspective | 'all') => {
    setPerspective(newPerspective);
    // Load a new drill from the selected pool
    hasAnsweredRef.current = false;
    setUserAction(null);
    setIsCorrect(false);
    handIdRef.current = crypto.randomUUID();
    const newDrill = getRandomDrill(newPerspective);
    setDrill(newDrill);
    setState('AWAITING_ACTION');
  }, []);

  const showActionButtons = state === 'AWAITING_ACTION';
  const showFeedback = state === 'FEEDBACK_VISIBLE';
  const showValidating = state === 'VALIDATING';
  const showComplete = state === 'COMPLETE';
  const showReviewing = state === 'REVIEWING';

  // Review mode handlers
  const handleStartReview = useCallback(() => {
    setReviewIndex(0);
    setState('REVIEWING');
  }, []);

  const handleReviewNext = useCallback(() => {
    if (reviewIndex >= wrongHands.length - 1) {
      // Done reviewing, back to completion screen
      setState('COMPLETE');
    } else {
      setReviewIndex(prev => prev + 1);
    }
  }, [reviewIndex, wrongHands.length]);

  const handleExitReview = useCallback(() => {
    setState('COMPLETE');
  }, []);

  // Show loading state
  if (isLoadingProgress) {
    return (
      <div className="min-h-[calc(100dvh-var(--header-offset))] flex flex-col items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-[calc(100dvh-var(--header-offset))] flex flex-col items-center justify-center bg-background p-4">
        <div className="text-red-500 text-center mb-4">{error}</div>
        <button
          onClick={() => navigate('/home')}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Show review mode
  if (showReviewing && wrongHands.length > 0) {
    const currentHand = wrongHands[reviewIndex];
    const isLastHand = reviewIndex >= wrongHands.length - 1;

    return (
      <div
        className="bg-background flex flex-col"
        style={{ height: 'calc(100svh - var(--header-offset))' }}
      >
        {/* Header - Exit button and progress indicator */}
        <div className="sticky top-0 z-40 px-4 py-3 bg-background/80 backdrop-blur-sm flex-shrink-0">
          <div className="flex items-center justify-between max-w-sm mx-auto">
            {/* Exit button */}
            <button
              onClick={handleExitReview}
              className={cn(
                'flex items-center gap-1 py-2 px-3 rounded-lg text-sm',
                'text-muted-foreground hover:text-foreground',
                'transition-colors'
              )}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Exit</span>
            </button>

            {/* Progress indicator */}
            <div className="text-sm text-muted-foreground">
              Hand <span className="font-bold text-foreground">{reviewIndex + 1}</span> of{' '}
              <span className="font-bold text-foreground">{wrongHands.length}</span>
            </div>
          </div>
        </div>

        {/* Main content - scrollable area with hand card */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="max-w-sm mx-auto">
            <PostflopReviewHandCard hand={currentHand} index={reviewIndex} />
          </div>
        </div>

        {/* Footer - Navigation button */}
        <div className="sticky bottom-0 z-40 px-4 py-4 bg-background/80 backdrop-blur-sm flex-shrink-0 border-t border-border/50">
          <div className="max-w-sm mx-auto">
            <button
              onClick={handleReviewNext}
              className={cn(
                'w-full flex items-center justify-center gap-2 py-3 rounded-xl font-arcade uppercase text-sm',
                'transition-all duration-150 touch-manipulation',
                isLastHand
                  ? 'bg-gradient-to-b from-primary via-primary to-primary/80 text-primary-foreground border-2 border-primary/60 shadow-[0_0_30px_hsl(var(--primary)/0.5)]'
                  : 'bg-gradient-to-b from-white/20 to-white/10 text-white border border-white/30 hover:from-white/30 hover:to-white/20',
                'active:scale-[0.98]'
              )}
            >
              {isLastHand ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Done</span>
                </>
              ) : (
                <>
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show completion screen
  if (showComplete) {
    return (
      <div className="min-h-[calc(100dvh-var(--header-offset))] flex flex-col bg-background">
        <header className="sticky top-[var(--header-offset)] z-40 flex items-center gap-3 px-4 py-3 border-b border-border/50 bg-background/95 backdrop-blur-sm">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-foreground">Postflop Training</h1>
            <p className="text-xs text-muted-foreground">Daily complete!</p>
          </div>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-center space-y-6"
          >
            <div className="text-6xl">🎯</div>
            <h2 className="text-2xl font-bold text-foreground">
              Daily Postflop Complete!
            </h2>
            <p className="text-muted-foreground max-w-sm">
              You've completed your {GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED} postflop hands for today.
              Come back tomorrow to keep improving!
            </p>
            <div className="text-lg text-primary font-semibold">
              {correctCount} / {progress?.handsToday ?? GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED} correct
            </div>

            {/* Review Wrong Hands section */}
            <div className="space-y-4 pt-2">
              {wrongHandsLoading ? (
                <div className="text-muted-foreground text-sm">Loading review data...</div>
              ) : wrongHands.length === 0 ? (
                // Perfect Day message
                <div className="text-center py-2">
                  <span className="text-3xl mb-2 block">🎯</span>
                  <p className="text-lg font-semibold text-primary">Perfect Day!</p>
                  <p className="text-sm text-muted-foreground">No mistakes to review</p>
                </div>
              ) : (
                // Review CTA button
                <button
                  onClick={handleStartReview}
                  className="w-full max-w-xs px-6 py-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/10 transition-colors"
                >
                  Review Wrong Hands ({wrongHands.length})
                </button>
              )}
            </div>

            <button
              onClick={() => navigate('/home')}
              className="mt-4 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold"
            >
              Back to Home
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100dvh-var(--header-offset))] flex flex-col bg-background">
      {/* Header with back button */}
      <header className="sticky top-[var(--header-offset)] z-40 flex items-center gap-3 px-4 py-3 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <button
          onClick={() => navigate('/home')}
          className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-foreground">Postflop Training</h1>
          <p className="text-xs text-muted-foreground">Practice flop decisions</p>
        </div>
      </header>

      {/* Progress counter */}
      {progress && (
        <div className="py-3 border-b border-border/30">
          <SessionCounters
            handsPlayed={progress.handsToday}
            handsTarget={progress.dailyTarget}
            correctCount={correctCount}
          />
        </div>
      )}

      {/* Perspective selector */}
      <div className="flex justify-center py-2 border-b border-border/30">
        <div className="inline-flex rounded-lg bg-muted/50 p-0.5 gap-0.5">
          {([
            { value: 'btn-vs-bb' as const, label: 'BTN vs BB' },
            { value: 'all' as const, label: 'All' },
            { value: 'bb-vs-btn' as const, label: 'BB vs BTN' },
          ]).map(({ value, label }) => (
            <button
              key={value}
              onClick={() => handlePerspectiveChange(value)}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-semibold transition-all',
                perspective === value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-between px-3 py-2 pb-[calc(max(env(safe-area-inset-bottom),16px)+0.5rem)]">
        {/* Poker table with board and hero cards */}
        <div className="flex-1 flex items-center justify-center w-full max-w-[95vw] xs:max-w-sm relative min-h-0">
          <div className="w-full origin-center scale-[0.72] xs:scale-[0.82] sm:scale-95">
            <PostflopTable drill={drill} tableTheme={tableTheme} />
          </div>
        </div>

        {/* Situation prompt with context */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-[95vw] xs:max-w-sm mb-2"
        >
          <div
            className="text-center px-3 py-2.5 rounded-lg"
            style={{
              background: 'rgba(0,0,0,0.4)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div className="text-[10px] xs:text-xs text-muted-foreground/80 mb-1">
              <span className="font-semibold text-foreground">{drill.heroPos}</span>
              <span className="mx-1">vs</span>
              <span className="text-red-400">{drill.villainPos}</span>
              <span className="mx-1">•</span>
              <span>{drill.stackBb}bb</span>
              <span className="mx-1">•</span>
              <span className="text-primary">{drill.street}</span>
            </div>
            <div className="text-xs xs:text-sm text-white/90 leading-snug">
              {drill.situationPrompt}
            </div>
          </div>
        </motion.div>

        {/* Action buttons OR Feedback */}
        <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0">
          {showValidating && (
            <div className="flex items-center justify-center py-4">
              <div className="text-muted-foreground text-sm">Validating...</div>
            </div>
          )}

          {showActionButtons && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-2"
            >
              {getActionsForPerspective(getDrillPerspective(drill)).map((action, idx) => {
                // Color scheme: first=slate (passive), second=amber (medium), third=primary (aggressive)
                const colorSchemes = [
                  {
                    bg: 'bg-gradient-to-b from-slate-600 to-slate-700 text-slate-100',
                    border: 'border-2 border-slate-500/50',
                    shadow: 'shadow-[0_4px_20px_rgba(0,0,0,0.4)]',
                  },
                  {
                    bg: 'bg-gradient-to-b from-amber-600 to-amber-700 text-amber-100',
                    border: 'border-2 border-amber-500/50',
                    shadow: 'shadow-[0_0_20px_hsl(38_95%_55%/0.3),0_4px_20px_rgba(0,0,0,0.3)]',
                  },
                  {
                    bg: 'bg-gradient-to-b from-primary via-primary to-primary/80 text-primary-foreground',
                    border: 'border-2 border-primary/60',
                    shadow: 'shadow-[0_0_30px_hsl(var(--primary)/0.5),0_4px_20px_hsl(var(--primary)/0.3)]',
                  },
                ];
                const scheme = colorSchemes[idx];

                return (
                  <button
                    key={action}
                    onTouchStart={() => setPressing(action)}
                    onTouchEnd={() => setPressing(null)}
                    onMouseDown={() => setPressing(action)}
                    onMouseUp={() => setPressing(null)}
                    onMouseLeave={() => setPressing(null)}
                    onClick={() => handleAction(action)}
                    className={cn(
                      'relative flex-1 py-3 sm:py-4 px-2 rounded-xl font-arcade text-[10px] xs:text-xs uppercase',
                      'transition-all duration-150 touch-manipulation overflow-hidden',
                      scheme.bg,
                      scheme.border,
                      scheme.shadow,
                      pressing === action ? 'scale-[0.97]' : 'scale-100'
                    )}
                    style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
                  >
                    <span className="relative z-10">{ACTION_LABELS[action]}</span>
                  </button>
                );
              })}
            </motion.div>
          )}

          {showFeedback && userAction && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <PostflopFeedback
                drillId={drill.id}
                isCorrect={isCorrect}
                userAction={userAction}
                correctAction={drill.correctAction}
                explanation={drill.explanation}
                rule={drill.rule}
                onNext={handleNextDrill}
                autoAdvanceMs={isCorrect ? 3000 : 5000}
              />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostflopDrillPage;
