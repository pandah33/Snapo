import { useEffect, useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/safeClient';
import { ServerSpot, fetchServerSpots, validateAnswer, ValidateResult, getDailyProgress, DailyProgress, getTodayWrongHands, DifficultyMode } from '@/lib/serverApi';
import { ReviewModeScreen } from '@/components/ReviewModeScreen';
import { getReviewProgress, saveReviewProgress, clearReviewProgress } from '@/lib/reviewStorage';
import { HandFeedItemServer } from '@/components/HandFeedItemServer';
import { AlertCircle } from 'lucide-react';
import SessionCounters from '@/components/profile/SessionCounters';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useToast } from '@/hooks/use-toast';
import { GAME_CONFIG } from '@/config/game';
import { AdminResetKeyboard } from '@/components/AdminResetKeyboard';
import { CompletionScreen, DifficultySelector, PositionSelector } from '@/components/play';
import type { HeroPosition } from '@/components/play';
import { getSavedDifficultyMode, saveDifficultyMode } from '@/lib/difficultyMode';

/**
 * PREFLOP PAGE - Simplified Single-Hand Training
 *
 * Flow: Position selector at top → generate one hand → answer → feedback → next hand
 * Locked to 50bb stacks. Position freely switchable between hands.
 *
 * STATE FLOW:
 * 1. Auth check → daily progress check
 * 2. If new day → show difficulty selector
 * 3. After difficulty → show position selector + generate one hand
 * 4. User answers → HandFeedItemServer validates with server
 * 5. After feedback → generate next hand (same position unless changed)
 * 6. Repeat until daily set complete
 */

const STACK_BB = 50;

const Preflop = () => {
  const navigate = useNavigate();
  const { user, session, loading, signOut } = useAuth();
  const { toast } = useToast();

  // Current hand (single hand at a time)
  const [currentHand, setCurrentHand] = useState<ServerSpot | null>(null);
  const [loadingSpot, setLoadingSpot] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Position selector
  const [selectedPosition, setSelectedPosition] = useState<HeroPosition>('UTG');

  // Streak (for in-session milestone animations only)
  const [streak, setStreak] = useState(0);
  const [showStreakPop, setShowStreakPop] = useState(false);
  const streakTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Difficulty mode state
  const [difficultyMode, setDifficultyMode] = useState<DifficultyMode>(getSavedDifficultyMode);
  const [showDifficultySelector, setShowDifficultySelector] = useState(false);
  const [difficultyLocked, setDifficultyLocked] = useState(false);

  // Daily progress tracking
  const [dailyProgress, setDailyProgress] = useState<DailyProgress | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);

  // Review mode state
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [wrongHands, setWrongHands] = useState<ServerSpot[]>([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [wrongHandsLoading, setWrongHandsLoading] = useState(false);
  const wrongHandsFetchedRef = useRef(false);

  const { playStreak } = useSoundEffects();

  // Auto-trigger ref
  const initTriggeredRef = useRef(false);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (streakTimeoutRef.current) {
        clearTimeout(streakTimeoutRef.current);
      }
    };
  }, []);

  // Redirect if not logged in (wait for auth init)
  useEffect(() => {
    if (loading) return;
    if (!session?.access_token) {
      navigate('/auth', { replace: true });
    }
  }, [session?.access_token, loading, navigate]);

  // Load daily progress with retry logic
  const loadDailyProgress = useCallback(async (retryCount = 0): Promise<boolean> => {
    const MAX_RETRIES = 3;
    try {
      const progress = await getDailyProgress();
      setDailyProgress(progress);

      if (progress.isComplete) {
        setShowCompletion(true);
        return true;
      } else {
        setShowCompletion(false);
        setXpAwarded(false);
        wrongHandsFetchedRef.current = false;
        setWrongHands([]);
        return false;
      }
    } catch (err) {
      console.error(`Failed to load daily progress (attempt ${retryCount + 1}/${MAX_RETRIES + 1}):`, err);

      if (retryCount < MAX_RETRIES) {
        const delay = Math.pow(2, retryCount) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
        return loadDailyProgress(retryCount + 1);
      } else {
        const details = err instanceof Error ? err.message : 'Unknown error';
        toast({
          title: 'Failed to load progress',
          description: `Unable to load your daily progress. ${details}`,
          variant: 'destructive',
        });
        return false;
      }
    }
  }, [toast]);

  // Fetch wrong hands when completion screen is shown
  useEffect(() => {
    if (showCompletion && !wrongHandsFetchedRef.current) {
      wrongHandsFetchedRef.current = true;
      setWrongHandsLoading(true);
      getTodayWrongHands()
        .then(hands => {
          setWrongHands(hands);
          if (hands.length > 0) {
            const savedIndex = getReviewProgress();
            setReviewIndex(Math.min(savedIndex, hands.length - 1));
          }
        })
        .catch(err => {
          console.error('[Preflop] Failed to fetch wrong hands:', err);
        })
        .finally(() => setWrongHandsLoading(false));
    }
  }, [showCompletion]);

  // Generate one hand for the selected position
  const generateOneHand = useCallback(async (position: HeroPosition) => {
    setLoadingSpot(true);
    setError(null);
    setCurrentHand(null);
    console.log(`[Preflop] Generating hand for position: ${position}, stack: ${STACK_BB}bb, difficulty: ${difficultyMode}`);
    try {
      const spots = await fetchServerSpots(1, difficultyMode, position, STACK_BB);
      if (spots.length > 0) {
        setCurrentHand(spots[0]);
        console.log(`[Preflop] Hand generated: ${spots[0].id}`);
      } else {
        setError('No hands available for this position.');
      }
    } catch (err) {
      const details = err instanceof Error ? err.message : 'Unknown error';
      console.error('[Preflop] Failed to generate hand:', err);

      const isAuthError = /AUTH_ERROR:|invalid jwt|jwt expired/i.test(details);
      if (isAuthError) {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (!currentSession?.access_token) {
          await signOut();
          navigate('/auth', { replace: true });
          return;
        }
      }

      const displayMessage = details.replace(/^(AUTH_ERROR:|PERMISSION_ERROR:|SERVER_ERROR:)\s*/, '');
      setError(`Unable to load hand. ${displayMessage}`);
      toast({
        title: 'Error',
        description: 'Unable to load hand.',
        variant: 'destructive',
      });
    } finally {
      setLoadingSpot(false);
    }
  }, [difficultyMode, navigate, signOut, toast]);

  // Auto-trigger preflop flow on mount (when auth is ready)
  useEffect(() => {
    if (initTriggeredRef.current || loading || !session?.access_token) {
      return;
    }

    initTriggeredRef.current = true;
    console.log('[Preflop] Auth ready, initializing preflop training...');

    (async () => {
      const isComplete = await loadDailyProgress();
      if (isComplete) {
        setDifficultyLocked(true);
        return;
      }

      const progress = await getDailyProgress();
      if (progress.handsToday === 0) {
        console.log('[Preflop] New day detected, showing difficulty selector');
        setShowDifficultySelector(true);
        setDifficultyLocked(false);
      } else {
        console.log(`[Preflop] Continuing session with ${progress.handsToday} hands played`);
        setDifficultyLocked(true);
        setShowDifficultySelector(false);
        generateOneHand(selectedPosition);
      }
    })();
  }, [loading, session?.access_token, loadDailyProgress, generateOneHand, selectedPosition]);

  // Handle admin reset completion
  const handleAdminResetComplete = useCallback(async () => {
    console.log('[Preflop] Admin reset complete, resetting all daily state...');
    setShowCompletion(false);
    setXpAwarded(false);
    setStreak(0);
    setCurrentHand(null);
    wrongHandsFetchedRef.current = false;
    setWrongHands([]);
    setDifficultyLocked(false);
    setShowDifficultySelector(true);
    await loadDailyProgress();
    console.log('[Preflop] Admin reset complete - showing difficulty selector');
  }, [loadDailyProgress]);

  // Handle answer - validates server-side, then generates next hand
  const handleAnswer = useCallback(async (_index: number, handId: string, choice: string) => {
    console.log(`[Preflop] handleAnswer - handId: ${handId}, choice: ${choice}`);
    try {
      const result: ValidateResult = await validateAnswer(handId, choice);
      console.log(`[Preflop] Answer validated - correct: ${result.isCorrect}`);

      // Update streak for animations
      if (result.isCorrect) {
        setDailyProgress(prev => {
          if (!prev) return prev;
          return { ...prev, correctStreak: prev.correctStreak + 1 };
        });
        setStreak(prev => {
          const newStreak = prev + 1;
          if (newStreak >= 3 && (newStreak === 3 || newStreak === 5 || newStreak % 5 === 0)) {
            setShowStreakPop(true);
            playStreak(newStreak);
            if (streakTimeoutRef.current) {
              clearTimeout(streakTimeoutRef.current);
            }
            streakTimeoutRef.current = setTimeout(() => setShowStreakPop(false), 500);
          }
          return newStreak;
        });
      } else {
        setDailyProgress(prev => {
          if (!prev) return prev;
          return { ...prev, correctStreak: 0 };
        });
        setStreak(0);
      }

      // Update the current hand with answer feedback
      setCurrentHand(prev => prev ? {
        ...prev,
        answered_at: new Date().toISOString(),
        user_action: result.userAction,
        is_correct: result.isCorrect,
        correct_action: result.correctAction,
        explanation: result.explanation ?? undefined
      } : null);

      // Optimistically increment daily progress
      const currentHandsToday = dailyProgress?.handsToday ?? 0;
      const newHandsToday = currentHandsToday + 1;
      setDailyProgress(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          handsToday: newHandsToday,
          isComplete: newHandsToday >= prev.dailyTarget
        };
      });

      console.log(`[Preflop] After answer - handsToday: ${newHandsToday}`);

      // Check completion in background
      if (newHandsToday >= 48) {
        void (async () => {
          try {
            const updatedProgress = await getDailyProgress();
            setDailyProgress(updatedProgress);
            if (updatedProgress.isComplete && !xpAwarded) {
              setShowCompletion(true);
              setXpAwarded(true);
            }
          } catch (progressErr) {
            console.error('[Preflop] Failed to check completion:', progressErr);
          }
        })();
      }

      return result;
    } catch (err) {
      const details = err instanceof Error ? err.message : '';

      const isAuthError = /AUTH_ERROR:|invalid jwt|jwt expired/i.test(details);
      if (isAuthError) {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (!currentSession?.access_token) {
          await signOut();
          navigate('/auth', { replace: true });
          return;
        }
      }

      console.error('[Preflop] Failed to validate answer:', err);
      const displayMessage = details
        .replace(/^(AUTH_ERROR:|PERMISSION_ERROR:|SERVER_ERROR:)\s*/, '')
        .replace(/^Failed to count today hands:\s*/, '');
      toast({
        title: 'Error',
        description: displayMessage
          ? `Unable to validate your answer. ${displayMessage}`
          : 'Unable to validate your answer. Please try again.',
        variant: 'destructive',
      });
      throw err;
    }
  }, [navigate, playStreak, signOut, toast, xpAwarded, dailyProgress?.handsToday]);

  // onNextHand callback: generate next hand after feedback
  const handleNextHand = useCallback((_currentHandId: string) => {
    console.log('[Preflop] Advancing to next hand...');
    // Check if daily set is complete before generating
    if (dailyProgress?.isComplete) {
      setShowCompletion(true);
      return;
    }
    generateOneHand(selectedPosition);
  }, [dailyProgress?.isComplete, generateOneHand, selectedPosition]);

  // Handle position change
  const handlePositionChange = useCallback((position: HeroPosition) => {
    setSelectedPosition(position);
    // If there's no current hand or it's already answered, generate a new one immediately
    if (!currentHand || currentHand.answered_at) {
      generateOneHand(position);
    }
    // If hand is in progress (unanswered), just update the position for the next hand
  }, [currentHand, generateOneHand]);

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-pulse text-accent text-2xl font-bold mb-2">Snapo</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Error screen
  if (error && !currentHand) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background px-6">
        <div className="text-center max-w-sm">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Oops!</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            onClick={() => {
              if (user) generateOneHand(selectedPosition);
              else navigate('/auth');
            }}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Review mode
  if (isReviewMode && wrongHands.length > 0) {
    return (
      <ReviewModeScreen
        wrongHands={wrongHands}
        currentIndex={reviewIndex}
        onIndexChange={(idx) => {
          setReviewIndex(idx);
          saveReviewProgress(idx);
        }}
        onExit={() => {
          setIsReviewMode(false);
          clearReviewProgress();
        }}
      />
    );
  }

  // Difficulty selector at start of new day
  if (showDifficultySelector) {
    const handleStartTraining = () => {
      saveDifficultyMode(difficultyMode);
      setDifficultyLocked(true);
      setShowDifficultySelector(false);
      generateOneHand(selectedPosition);
    };

    return (
      <DifficultySelector
        difficultyMode={difficultyMode}
        onDifficultyChange={setDifficultyMode}
        onStartTraining={handleStartTraining}
      />
    );
  }

  // Completion celebration
  if (showCompletion && dailyProgress) {
    return (
      <CompletionScreen
        dailyProgress={dailyProgress}
        wrongHands={wrongHands}
        wrongHandsLoading={wrongHandsLoading}
        onStartReview={() => setIsReviewMode(true)}
      />
    );
  }

  return (
    <div
      className="bg-background overflow-hidden relative flex flex-col"
      style={{ height: 'calc(100svh - var(--header-offset))' }}
    >
      {/* Admin-only keyboard shortcut (Cmd+Shift+R) */}
      <AdminResetKeyboard onResetComplete={handleAdminResetComplete} />

      {/* Session Counters */}
      <div className="px-6 py-3 bg-background/80 backdrop-blur-sm flex-shrink-0">
        <SessionCounters
          handsPlayed={dailyProgress?.handsToday ?? 0}
          handsTarget={dailyProgress?.dailyTarget ?? GAME_CONFIG.DAILY_HANDS_REQUIRED}
          correctCount={dailyProgress?.correctStreak ?? 0}
        />
      </div>

      {/* Position Selector */}
      <PositionSelector
        selected={selectedPosition}
        onChange={handlePositionChange}
      />

      {/* Single hand display */}
      <div className="flex-1 overflow-y-auto">
        {loadingSpot && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-pulse text-accent text-lg font-bold mb-2">Snapo</div>
              <p className="text-muted-foreground text-sm">Generating hand...</p>
            </div>
          </div>
        )}

        {currentHand && !loadingSpot && (
          <HandFeedItemServer
            key={currentHand.id}
            spot={currentHand}
            index={0}
            onAnswer={(choice) => handleAnswer(0, currentHand.id, choice)}
            onNextHand={handleNextHand}
            answered={!!currentHand.answered_at}
            userChoice={currentHand.user_action || undefined}
            isCorrect={currentHand.is_correct ?? undefined}
            correctAction={currentHand.correct_action || undefined}
            explanation={currentHand.explanation || undefined}
          />
        )}
      </div>
    </div>
  );
};

export default Preflop;
