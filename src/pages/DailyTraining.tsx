import { useEffect, useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/safeClient';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, ChevronRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  ServerSpot,
  fetchServerSpots,
  validateAnswer,
  ValidateResult,
  getCombinedDailyProgress,
  CombinedDailyProgress,
  getTodayWrongHands,
  validatePostflopAnswer,
  getTodayWrongPostflopHands,
  type PostflopWrongHand,
} from '@/lib/serverApi';
import { HandFeedItemServer } from '@/components/HandFeedItemServer';
import { PostflopTable } from '@/components/PostflopTable';
import { PostflopFeedback } from '@/components/PostflopFeedback';
import { PostflopReviewHandCard } from '@/components/PostflopReviewHandCard';
import { ReviewModeScreen } from '@/components/ReviewModeScreen';
import SessionCounters from '@/components/profile/SessionCounters';
import { StreakDots } from '@/components/StreakDots';
import { CompletionScreen } from '@/components/play/CompletionScreen';
import { AdminResetKeyboard } from '@/components/AdminResetKeyboard';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useToast } from '@/hooks/use-toast';
import { GAME_CONFIG } from '@/config/game';
import {
  getRandomDrill,
  getNextDrill,
  getDrillPerspective,
  getActionsForPerspective,
  ACTION_LABELS,
  type PostflopDrill as DrillType,
  type PostflopAction,
} from '@/lib/postflopDrills';

/**
 * DAILY TRAINING PAGE — Unified Session (8 preflop + 2 postflop)
 *
 * State machine:
 * LOADING → PREFLOP_PHASE | POSTFLOP_PHASE | COMPLETION (based on progress)
 * PREFLOP_PHASE (8 hands) → TRANSITION → POSTFLOP_PHASE (2 hands) → COMPLETION
 * COMPLETION → REVIEW_PREFLOP | REVIEW_POSTFLOP
 */

type TrainingPhase =
  | 'LOADING'
  | 'PREFLOP_PHASE'
  | 'TRANSITION'
  | 'POSTFLOP_PHASE'
  | 'COMPLETION'
  | 'REVIEW_PREFLOP'
  | 'REVIEW_POSTFLOP';

const STACK_BB = 50;

const DailyTraining = () => {
  const navigate = useNavigate();
  const { user, session, loading, signOut } = useAuth();
  const { toast } = useToast();
  const { playTap, playCorrect, playIncorrect, playStreak } = useSoundEffects();

  // Phase state machine
  const [phase, setPhase] = useState<TrainingPhase>('LOADING');
  const [progress, setProgress] = useState<CombinedDailyProgress | null>(null);

  // Preflop state
  const [currentHand, setCurrentHand] = useState<ServerSpot | null>(null);
  const [loadingSpot, setLoadingSpot] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Correct streak (in-session, for animations)
  const [streak, setStreak] = useState(0);
  const [showStreakPop, setShowStreakPop] = useState(false);
  const streakTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Postflop state
  const [drill, setDrill] = useState<DrillType | null>(null);
  const [drillState, setDrillState] = useState<'AWAITING_ACTION' | 'VALIDATING' | 'FEEDBACK_VISIBLE'>('AWAITING_ACTION');
  const [postflopUserAction, setPostflopUserAction] = useState<PostflopAction | null>(null);
  const [postflopIsCorrect, setPostflopIsCorrect] = useState(false);
  const [pressing, setPressing] = useState<PostflopAction | null>(null);
  const hasAnsweredRef = useRef(false);
  const handIdRef = useRef<string>(crypto.randomUUID());

  // Shared counts
  const [correctCount, setCorrectCount] = useState(0);
  const [sessionResults, setSessionResults] = useState<('ok' | 'miss')[]>([]);

  // Review state
  const [wrongPreflopHands, setWrongPreflopHands] = useState<ServerSpot[]>([]);
  const [wrongPostflopHands, setWrongPostflopHands] = useState<PostflopWrongHand[]>([]);
  const [wrongPreflopLoading, setWrongPreflopLoading] = useState(false);
  const [wrongPostflopLoading, setWrongPostflopLoading] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);

  const initTriggeredRef = useRef(false);

  // Cleanup
  useEffect(() => {
    return () => {
      if (streakTimeoutRef.current) clearTimeout(streakTimeoutRef.current);
    };
  }, []);

  // Auth redirect
  useEffect(() => {
    if (loading) return;
    if (!session?.access_token) {
      navigate('/auth', { replace: true });
    }
  }, [session?.access_token, loading, navigate]);

  // Load combined progress
  const loadProgress = useCallback(async (): Promise<CombinedDailyProgress | null> => {
    try {
      const prog = await getCombinedDailyProgress();
      setProgress(prog);
      return prog;
    } catch (err) {
      console.error('[DailyTraining] Failed to load progress:', err);
      toast({
        title: 'Failed to load progress',
        description: err instanceof Error ? err.message : 'Unknown error',
        variant: 'destructive',
      });
      return null;
    }
  }, [toast]);

  // Generate one preflop hand (no position filter, hard mode, 50bb)
  const generateOneHand = useCallback(async () => {
    setLoadingSpot(true);
    setError(null);
    setCurrentHand(null);
    try {
      const spots = await fetchServerSpots(1, 'hard', undefined, STACK_BB);
      if (spots.length > 0) {
        setCurrentHand(spots[0]);
      } else {
        setError('No hands available.');
      }
    } catch (err) {
      const details = err instanceof Error ? err.message : 'Unknown error';
      const isAuthError = /AUTH_ERROR:|invalid jwt|jwt expired/i.test(details);
      if (isAuthError) {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (!currentSession?.access_token) {
          await signOut();
          navigate('/auth', { replace: true });
          return;
        }
      }
      setError(`Unable to load hand. ${details.replace(/^(AUTH_ERROR:|PERMISSION_ERROR:|SERVER_ERROR:)\s*/, '')}`);
    } finally {
      setLoadingSpot(false);
    }
  }, [navigate, signOut]);

  // Init on mount
  useEffect(() => {
    if (initTriggeredRef.current || loading || !session?.access_token) return;
    initTriggeredRef.current = true;

    (async () => {
      const prog = await loadProgress();
      if (!prog) return;

      if (prog.allComplete) {
        setPhase('COMPLETION');
      } else if (prog.preflopComplete && !prog.postflopComplete) {
        // Resume at postflop
        setDrill(getRandomDrill());
        setPhase('POSTFLOP_PHASE');
      } else {
        // Start preflop
        setPhase('PREFLOP_PHASE');
        generateOneHand();
      }
    })();
  }, [loading, session?.access_token, loadProgress, generateOneHand]);

  // Fetch wrong hands when entering COMPLETION
  useEffect(() => {
    if (phase !== 'COMPLETION') return;

    if (wrongPreflopHands.length === 0 && !wrongPreflopLoading) {
      setWrongPreflopLoading(true);
      getTodayWrongHands()
        .then(setWrongPreflopHands)
        .catch(err => console.error('[DailyTraining] Failed to fetch wrong preflop hands:', err))
        .finally(() => setWrongPreflopLoading(false));
    }

    if (wrongPostflopHands.length === 0 && !wrongPostflopLoading) {
      setWrongPostflopLoading(true);
      getTodayWrongPostflopHands()
        .then(setWrongPostflopHands)
        .catch(err => console.error('[DailyTraining] Failed to fetch wrong postflop hands:', err))
        .finally(() => setWrongPostflopLoading(false));
    }
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle preflop answer
  const handlePreflopAnswer = useCallback(async (_index: number, handId: string, choice: string) => {
    try {
      const result: ValidateResult = await validateAnswer(handId, choice);

      // Track streak dots
      setSessionResults(prev => [...prev, result.isCorrect ? 'ok' : 'miss']);

      if (result.isCorrect) {
        setCorrectCount(prev => prev + 1);
        setStreak(prev => {
          const newStreak = prev + 1;
          if (newStreak >= 3 && (newStreak === 3 || newStreak === 5 || newStreak % 5 === 0)) {
            setShowStreakPop(true);
            playStreak(newStreak);
            if (streakTimeoutRef.current) clearTimeout(streakTimeoutRef.current);
            streakTimeoutRef.current = setTimeout(() => setShowStreakPop(false), 500);
          }
          return newStreak;
        });
      } else {
        setStreak(0);
      }

      // Update hand with feedback
      setCurrentHand(prev => prev ? {
        ...prev,
        answered_at: new Date().toISOString(),
        user_action: result.userAction,
        is_correct: result.isCorrect,
        correct_action: result.correctAction,
        explanation: result.explanation ?? undefined,
      } : null);

      // Optimistically update progress
      setProgress(prev => {
        if (!prev) return prev;
        const newPreflop = prev.preflopHandsToday + 1;
        return {
          ...prev,
          preflopHandsToday: newPreflop,
          totalHandsToday: newPreflop + prev.postflopHandsToday,
          preflopComplete: newPreflop >= prev.preflopRequired,
        };
      });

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
      toast({
        title: 'Error',
        description: 'Unable to validate your answer. Please try again.',
        variant: 'destructive',
      });
      throw err;
    }
  }, [navigate, playStreak, signOut, toast]);

  // Handle preflop next hand
  const handlePreflopNextHand = useCallback((_currentHandId: string) => {
    if (progress && progress.preflopHandsToday >= progress.preflopRequired) {
      // Preflop phase complete — show transition
      // Refresh progress from server before transitioning
      loadProgress().then(freshProgress => {
        if (freshProgress) {
          setPhase('TRANSITION');
        }
      });
      return;
    }
    generateOneHand();
  }, [progress, generateOneHand, loadProgress]);

  // Handle transition → postflop
  const handleStartPostflop = useCallback(() => {
    setDrill(getRandomDrill());
    hasAnsweredRef.current = false;
    handIdRef.current = crypto.randomUUID();
    setDrillState('AWAITING_ACTION');
    setPhase('POSTFLOP_PHASE');
  }, []);

  // Auto-advance transition after 3s
  useEffect(() => {
    if (phase !== 'TRANSITION') return;
    const timer = setTimeout(handleStartPostflop, 3000);
    return () => clearTimeout(timer);
  }, [phase, handleStartPostflop]);

  // Handle postflop action
  const handlePostflopAction = useCallback(async (action: PostflopAction) => {
    if (drillState !== 'AWAITING_ACTION' || hasAnsweredRef.current || !drill) return;

    hasAnsweredRef.current = true;
    playTap();
    setDrillState('VALIDATING');

    try {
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

      setPostflopUserAction(action);
      setPostflopIsCorrect(result.isCorrect);

      // Track streak dots
      setSessionResults(prev => [...prev, result.isCorrect ? 'ok' : 'miss']);

      if (result.isCorrect) {
        setCorrectCount(prev => prev + 1);
        setStreak(prev => prev + 1);
        playCorrect();
      } else {
        setStreak(0);
        playIncorrect();
        if (navigator.vibrate) navigator.vibrate([50]);
      }

      setProgress(prev => {
        if (!prev) return prev;
        const newPostflop = prev.postflopHandsToday + 1;
        return {
          ...prev,
          postflopHandsToday: newPostflop,
          totalHandsToday: prev.preflopHandsToday + newPostflop,
          postflopComplete: newPostflop >= prev.postflopRequired,
          allComplete: prev.preflopComplete && newPostflop >= prev.postflopRequired,
        };
      });

      setDrillState('FEEDBACK_VISIBLE');
    } catch (err) {
      if (err instanceof Error && err.message.includes('Daily postflop limit reached')) {
        setPhase('COMPLETION');
        return;
      }
      // Fallback to client-side validation
      const correct = action === drill.correctAction;
      setPostflopUserAction(action);
      setPostflopIsCorrect(correct);
      setSessionResults(prev => [...prev, correct ? 'ok' : 'miss']);
      if (correct) {
        setCorrectCount(prev => prev + 1);
        playCorrect();
      } else {
        playIncorrect();
      }
      setDrillState('FEEDBACK_VISIBLE');
    }
  }, [drillState, drill, playTap, playCorrect, playIncorrect]);

  // Handle postflop next drill
  const handlePostflopNext = useCallback(() => {
    if (progress && progress.postflopHandsToday >= progress.postflopRequired) {
      // Refresh progress before completion
      loadProgress().then(freshProgress => {
        if (freshProgress) {
          setPhase('COMPLETION');
        }
      });
      return;
    }

    hasAnsweredRef.current = false;
    setPostflopUserAction(null);
    setPostflopIsCorrect(false);
    handIdRef.current = crypto.randomUUID();
    if (drill) {
      setDrill(getNextDrill(drill.id));
    }
    setDrillState('AWAITING_ACTION');
  }, [progress, drill, loadProgress]);

  // Admin reset handler
  const handleAdminResetComplete = useCallback(async () => {
    setPhase('LOADING');
    setCurrentHand(null);
    setDrill(null);
    setStreak(0);
    setCorrectCount(0);
    setSessionResults([]);
    setWrongPreflopHands([]);
    setWrongPostflopHands([]);
    if (wrongPreflopLoading) setWrongPreflopLoading(false);

    const prog = await loadProgress();
    if (prog) {
      setPhase('PREFLOP_PHASE');
      generateOneHand();
    }
  }, [loadProgress, generateOneHand]); // eslint-disable-line react-hooks/exhaustive-deps

  // ==================== RENDER ====================

  if (loading || phase === 'LOADING') {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-pulse text-accent text-2xl font-bold mb-2">Snapo</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Error (no hand loaded)
  if (error && !currentHand && phase === 'PREFLOP_PHASE') {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background px-6">
        <div className="text-center max-w-sm">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Oops!</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            onClick={() => generateOneHand()}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Review preflop wrong hands
  if (phase === 'REVIEW_PREFLOP' && wrongPreflopHands.length > 0) {
    return (
      <ReviewModeScreen
        wrongHands={wrongPreflopHands}
        currentIndex={reviewIndex}
        onIndexChange={setReviewIndex}
        onExit={() => {
          setReviewIndex(0);
          setPhase('COMPLETION');
        }}
      />
    );
  }

  // Review postflop wrong hands
  if (phase === 'REVIEW_POSTFLOP' && wrongPostflopHands.length > 0) {
    const currentHand = wrongPostflopHands[reviewIndex];
    const isLastHand = reviewIndex >= wrongPostflopHands.length - 1;

    return (
      <div
        className="bg-background flex flex-col"
        style={{ height: '100svh' }}
      >
        <div className="sticky top-0 z-40 px-4 py-3 bg-background/80 backdrop-blur-sm flex-shrink-0">
          <div className="flex items-center justify-between max-w-sm mx-auto">
            <button
              onClick={() => { setReviewIndex(0); setPhase('COMPLETION'); }}
              className="flex items-center gap-1 py-2 px-3 rounded-lg text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Exit</span>
            </button>
            <div className="text-sm text-muted-foreground">
              Hand <span className="font-bold text-foreground">{reviewIndex + 1}</span> of{' '}
              <span className="font-bold text-foreground">{wrongPostflopHands.length}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="max-w-sm mx-auto">
            <PostflopReviewHandCard hand={currentHand} index={reviewIndex} />
          </div>
        </div>

        <div className="sticky bottom-0 z-40 px-4 py-4 bg-background/80 backdrop-blur-sm flex-shrink-0 border-t border-border/50">
          <div className="max-w-sm mx-auto">
            <button
              onClick={() => {
                if (isLastHand) {
                  setReviewIndex(0);
                  setPhase('COMPLETION');
                } else {
                  setReviewIndex(prev => prev + 1);
                }
              }}
              className={cn(
                'w-full flex items-center justify-center gap-2 py-3 rounded-xl font-arcade uppercase text-sm',
                'transition-all duration-150 touch-manipulation active:scale-[0.98]',
                isLastHand
                  ? 'bg-gradient-to-b from-primary via-primary to-primary/80 text-primary-foreground border-2 border-primary/60 shadow-[0_0_30px_hsl(var(--primary)/0.5)]'
                  : 'bg-gradient-to-b from-white/20 to-white/10 text-white border border-white/30 hover:from-white/30 hover:to-white/20'
              )}
            >
              {isLastHand ? (
                <><Check className="w-4 h-4" /><span>Done</span></>
              ) : (
                <><span>Next</span><ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Completion
  if (phase === 'COMPLETION' && progress) {
    return (
      <CompletionScreen
        dailyProgress={{
          handsToday: progress.totalHandsToday,
          dailyTarget: progress.totalRequired,
          isComplete: progress.allComplete,
          currentStreak: progress.currentStreak,
          bestStreak: progress.bestStreak,
          correctStreak: progress.correctStreak,
        }}
        wrongHands={wrongPreflopHands}
        wrongHandsLoading={wrongPreflopLoading}
        onStartReview={() => { setReviewIndex(0); setPhase('REVIEW_PREFLOP'); }}
        wrongPostflopHands={wrongPostflopHands}
        wrongPostflopHandsLoading={wrongPostflopLoading}
        onStartPostflopReview={() => { setReviewIndex(0); setPhase('REVIEW_POSTFLOP'); }}
      />
    );
  }

  // Transition screen
  if (phase === 'TRANSITION') {
    const preflopCorrect = correctCount;

    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background p-6">
        <AdminResetKeyboard onResetComplete={handleAdminResetComplete} />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-center max-w-sm space-y-6"
        >
          <div className="text-5xl">&#x2705;</div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Preflop Complete!</h2>
            <p className="text-muted-foreground">
              {progress?.preflopRequired ?? 8}/{progress?.preflopRequired ?? 8} hands &bull; {preflopCorrect} correct
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Switching to postflop decisions...</p>
            <button
              onClick={handleStartPostflop}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold flex items-center gap-2 mx-auto hover:opacity-90 transition-opacity"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ==================== PREFLOP PHASE ====================
  if (phase === 'PREFLOP_PHASE') {
    return (
      <div
        className="bg-background overflow-hidden relative flex flex-col"
        style={{ height: '100svh' }}
      >
        <AdminResetKeyboard onResetComplete={handleAdminResetComplete} />

        {/* Unified counter: glass progress bar */}
        <div className="px-4 py-3 flex-shrink-0">
          <SessionCounters
            handsPlayed={progress?.totalHandsToday ?? 0}
            handsTarget={progress?.totalRequired ?? GAME_CONFIG.DAILY_TOTAL_REQUIRED}
            correctCount={correctCount}
            preflopDone={progress?.preflopHandsToday ?? 0}
            preflopTotal={progress?.preflopRequired ?? GAME_CONFIG.DAILY_HANDS_REQUIRED}
            postflopDone={progress?.postflopHandsToday ?? 0}
            postflopTotal={progress?.postflopRequired ?? GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED}
            currentPhase="preflop"
          />
        </div>

        {/* Streak dots */}
        {sessionResults.length > 0 && (
          <div className="px-4 pb-2 flex-shrink-0">
            <StreakDots
              results={sessionResults}
              currentIndex={progress?.totalHandsToday ?? sessionResults.length}
              total={progress?.totalRequired ?? GAME_CONFIG.DAILY_TOTAL_REQUIRED}
            />
          </div>
        )}

        {/* Hand display */}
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
              onAnswer={(choice) => handlePreflopAnswer(0, currentHand.id, choice)}
              onNextHand={handlePreflopNextHand}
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
  }

  // ==================== POSTFLOP PHASE ====================
  if (phase === 'POSTFLOP_PHASE' && drill) {
    const tableTheme = drill.id.charCodeAt(drill.id.length - 1) % 4;

    return (
      <div className="min-h-[100dvh] flex flex-col bg-background">
        <AdminResetKeyboard onResetComplete={handleAdminResetComplete} />

        {/* Unified counter — glass progress bar */}
        <div className="px-4 py-3">
          <SessionCounters
            handsPlayed={progress?.totalHandsToday ?? 0}
            handsTarget={progress?.totalRequired ?? GAME_CONFIG.DAILY_TOTAL_REQUIRED}
            correctCount={correctCount}
            preflopDone={progress?.preflopHandsToday ?? 0}
            preflopTotal={progress?.preflopRequired ?? GAME_CONFIG.DAILY_HANDS_REQUIRED}
            postflopDone={progress?.postflopHandsToday ?? 0}
            postflopTotal={progress?.postflopRequired ?? GAME_CONFIG.DAILY_POSTFLOP_HANDS_REQUIRED}
            currentPhase="postflop"
          />
        </div>

        {/* Streak dots */}
        {sessionResults.length > 0 && (
          <div className="px-4 pb-2">
            <StreakDots
              results={sessionResults}
              currentIndex={progress?.totalHandsToday ?? sessionResults.length}
              total={progress?.totalRequired ?? GAME_CONFIG.DAILY_TOTAL_REQUIRED}
            />
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-between px-3 py-2 pb-[calc(max(env(safe-area-inset-bottom),16px)+0.5rem)]">
          {/* Poker table */}
          <div className="flex-1 flex items-center justify-center w-full max-w-[95vw] xs:max-w-sm relative min-h-0">
            <div className="w-full origin-center scale-[0.72] xs:scale-[0.82] sm:scale-95">
              <PostflopTable drill={drill} tableTheme={tableTheme} />
            </div>
          </div>

          {/* Situation prompt */}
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
                <span className="mx-1">&bull;</span>
                <span>{drill.stackBb}bb</span>
                <span className="mx-1">&bull;</span>
                <span className="text-primary">{drill.street}</span>
              </div>
              <div className="text-xs xs:text-sm text-white/90 leading-snug">
                {drill.situationPrompt}
              </div>
            </div>
          </motion.div>

          {/* Action buttons / feedback */}
          <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0">
            {drillState === 'VALIDATING' && (
              <div className="flex items-center justify-center py-4">
                <div className="text-muted-foreground text-sm">Validating...</div>
              </div>
            )}

            {drillState === 'AWAITING_ACTION' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-2"
              >
                {getActionsForPerspective(getDrillPerspective(drill)).map((action, idx) => {
                  const colorSchemes = [
                    { bg: 'bg-gradient-to-b from-slate-600 to-slate-700 text-slate-100', border: 'border-2 border-slate-500/50', shadow: 'shadow-[0_4px_20px_rgba(0,0,0,0.4)]' },
                    { bg: 'bg-gradient-to-b from-amber-600 to-amber-700 text-amber-100', border: 'border-2 border-amber-500/50', shadow: 'shadow-[0_0_20px_hsl(38_95%_55%/0.3),0_4px_20px_rgba(0,0,0,0.3)]' },
                    { bg: 'bg-gradient-to-b from-primary via-primary to-primary/80 text-primary-foreground', border: 'border-2 border-primary/60', shadow: 'shadow-[0_0_30px_hsl(var(--primary)/0.5),0_4px_20px_hsl(var(--primary)/0.3)]' },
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
                      onClick={() => handlePostflopAction(action)}
                      className={cn(
                        'relative flex-1 py-3 sm:py-4 px-2 rounded-xl font-arcade text-[10px] xs:text-xs uppercase',
                        'transition-all duration-150 touch-manipulation overflow-hidden',
                        scheme.bg, scheme.border, scheme.shadow,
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

            {drillState === 'FEEDBACK_VISIBLE' && postflopUserAction && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <PostflopFeedback
                  drillId={drill.id}
                  isCorrect={postflopIsCorrect}
                  userAction={postflopUserAction}
                  correctAction={drill.correctAction}
                  explanation={drill.explanation}
                  rule={drill.rule}
                  onNext={handlePostflopNext}
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Fallback
  return null;
};

export default DailyTraining;
