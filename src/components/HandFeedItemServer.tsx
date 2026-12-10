import { useState, forwardRef, useEffect, useCallback, memo, useRef } from 'react';
import type { ServerSpot, ValidateResult } from '@/lib/serverApi';
import { PokerTableServerV2 } from './PokerTableServerV2';
import BattleText from './BattleText';
import { FeedbackBar, type DetailedExplanation } from './FeedbackBar';
import { cn } from '@/lib/utils';
import { Coins } from 'lucide-react';
import { HandMetaPills } from './HandMetaPills';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useToast } from '@/hooks/use-toast';

/**
 * HAND FEED ITEM - State Machine Component
 *
 * This component manages a single hand in the training loop.
 *
 * STATE MACHINE:
 * ┌──────────────────┐
 * │  AWAITING_ACTION │ ← Initial state (user can click action buttons)
 * └────────┬─────────┘
 *          │ user clicks action button
 *          ▼
 * ┌──────────────────┐
 * │   SUBMITTING     │ ← Waiting for server validation (buttons disabled)
 * └────────┬─────────┘
 *          │ server response received
 *          ▼
 * ┌──────────────────┐
 * │ FEEDBACK_VISIBLE │ ← FeedbackBar shown, timer running (~5s)
 * └────────┬─────────┘
 *          │ timer expires OR user clicks Next
 *          ▼
 * ┌──────────────────┐
 * │   ADVANCING      │ ← Transition in progress, onNextHand called
 * └──────────────────┘
 *
 * VALID TRANSITIONS (only these are allowed):
 *   AWAITING_ACTION → SUBMITTING
 *   SUBMITTING → FEEDBACK_VISIBLE
 *   FEEDBACK_VISIBLE → ADVANCING
 *
 * INVALID TRANSITIONS (guards prevent these):
 *   Any → AWAITING_ACTION (except initial)
 *   SUBMITTING → AWAITING_ACTION (no cancel)
 *   ADVANCING → any (terminal state)
 *
 * INVARIANTS:
 * - User decision triggers exactly one server call
 * - Feedback is always visible before advancing
 * - Advance happens exactly once per hand
 * - No state transition during render
 */

/**
 * Explicit hand states for the state machine.
 * Using const enum for zero runtime overhead.
 */
const HandState = {
  AWAITING_ACTION: 'AWAITING_ACTION',
  SUBMITTING: 'SUBMITTING',
  FEEDBACK_VISIBLE: 'FEEDBACK_VISIBLE',
  ADVANCING: 'ADVANCING',
} as const;

type HandStateType = typeof HandState[keyof typeof HandState];

const POSITION_NAMES: Record<string, string> = {
  UTG: 'UTG', HJ: 'the hijack', CO: 'the cutoff', BTN: 'the button', SB: 'the small blind', BB: 'the big blind',
};

/** Pre-filled coach question for a hand that has just been answered. */
function coachQuestionFor(spot: ServerSpot): string {
  const pos = POSITION_NAMES[spot.heroPos] ?? spot.heroPos;
  if (spot.villainPos) {
    const villain = POSITION_NAMES[spot.villainPos] ?? spot.villainPos;
    return `${villain} opens and I'm on ${pos} with ${spot.handNotation} at ${spot.stackBb}bb. Why is that the right play?`;
  }
  return `Folded to me on ${pos} with ${spot.handNotation} at ${spot.stackBb}bb. Why is that the right play?`;
}

interface HandFeedItemServerProps {
  spot: ServerSpot;
  index: number;
  onAnswer: (choice: string) => Promise<ValidateResult>;
  /** Callback to advance to next hand. Called with current handId for stable reference. */
  onNextHand?: (currentHandId: string) => void;
  answered?: boolean;
  userChoice?: string;
  isCorrect?: boolean;
  correctAction?: string;
  explanation?: string | null;
}

const HandFeedItemServerComponent = forwardRef<HTMLDivElement, HandFeedItemServerProps>(
  ({ spot, index, onAnswer, onNextHand, answered, userChoice, isCorrect, correctAction, explanation }, ref) => {
    /**
     * STATE MACHINE STATE
     *
     * Initial state depends on whether hand was already answered (from database).
     * If answered, we go directly to FEEDBACK_VISIBLE (feedback should show).
     * If not answered, we start at AWAITING_ACTION.
     */
    const [handState, setHandState] = useState<HandStateType>(() =>
      answered ? HandState.FEEDBACK_VISIBLE : HandState.AWAITING_ACTION
    );

    // Guard ref to prevent double-advance
    const hasAdvancedRef = useRef(false);

    // Result from server validation
    const [localChoice, setLocalChoice] = useState<string | null>(null);
    const [localCorrect, setLocalCorrect] = useState<boolean | null>(null);
    const [localCorrectAction, setLocalCorrectAction] = useState<string | null>(null);
    const [localExplanation, setLocalExplanation] = useState<string | null>(null);
    const [localDetailedExplanation, setLocalDetailedExplanation] = useState<DetailedExplanation | null>(null);

    // UI state for button press feedback
    const [pressing, setPressing] = useState<string | null>(null);
    const [showChipAnimation, setShowChipAnimation] = useState(false);

    const { playCorrect, playIncorrect, playTap, playChip } = useSoundEffects();
    const { toast } = useToast();

    /**
     * STATE TRANSITION: AWAITING_ACTION → SUBMITTING → FEEDBACK_VISIBLE
     *
     * This handler is called when user clicks an action button.
     * It validates the state transition before proceeding.
     */
    const handleChoice = useCallback(async (choice: string) => {
      // GUARD: Only allow action from AWAITING_ACTION state
      if (handState !== HandState.AWAITING_ACTION) {
        console.log(`[Hand:${spot.id}] handleChoice blocked - state is ${handState}, not AWAITING_ACTION`);
        return;
      }

      // TRANSITION: AWAITING_ACTION → SUBMITTING
      console.log(`[Hand:${spot.id}] State: AWAITING_ACTION → SUBMITTING`);
      setHandState(HandState.SUBMITTING);

      playTap();

      // Trigger chip animation for non-fold actions
      if (choice !== 'fold') {
        setShowChipAnimation(true);
        playChip();
        if (navigator.vibrate) {
          navigator.vibrate([10, 30, 10]);
        }
      }

      try {
        const result = await onAnswer(choice);

        // Play correct/incorrect sound
        setTimeout(() => {
          if (result.isCorrect) {
            playCorrect();
          } else {
            playIncorrect();
            if (navigator.vibrate) {
              navigator.vibrate([50]);
            }
          }
        }, 100);

        // Store result for display
        setLocalChoice(choice);
        setLocalCorrect(result.isCorrect);
        setLocalCorrectAction(result.correctAction);
        setLocalExplanation(result.explanation || null);
        setLocalDetailedExplanation(result.detailedExplanation || null);

        // TRANSITION: SUBMITTING → FEEDBACK_VISIBLE
        console.log(`[Hand:${spot.id}] State: SUBMITTING → FEEDBACK_VISIBLE`);
        setHandState(HandState.FEEDBACK_VISIBLE);
      } catch (err) {
        // On error, stay in SUBMITTING but allow retry by going back to AWAITING_ACTION
        console.error(`[Hand:${spot.id}] Error in handleChoice, reverting to AWAITING_ACTION:`, err);

        // Show user-friendly error message
        const details = err instanceof Error ? err.message : 'Unknown error';
        const displayMessage = details
          .replace(/^(AUTH_ERROR:|PERMISSION_ERROR:|SERVER_ERROR:)\s*/, '')
          .replace(/Daily limit reached.*/, 'You\'ve completed your daily hands! Come back tomorrow.');

        toast({
          title: 'Could not submit answer',
          description: displayMessage || 'Please try again.',
          variant: 'destructive',
        });

        setHandState(HandState.AWAITING_ACTION);
      }
    }, [handState, spot.id, playTap, playChip, playCorrect, playIncorrect, onAnswer, toast]);

    /**
     * STATE TRANSITION: FEEDBACK_VISIBLE → ADVANCING
     *
     * This handler is called by FeedbackBar when timer expires or user clicks Next.
     * It's idempotent - multiple calls are safe due to hasAdvancedRef guard.
     */
    const handleAdvance = useCallback(() => {
      // GUARD: Already advanced - do nothing
      if (hasAdvancedRef.current) {
        console.log(`[Hand:${spot.id}] handleAdvance blocked - already advanced`);
        return;
      }

      // GUARD: Only allow advance from FEEDBACK_VISIBLE state
      if (handState !== HandState.FEEDBACK_VISIBLE) {
        console.log(`[Hand:${spot.id}] handleAdvance blocked - state is ${handState}, not FEEDBACK_VISIBLE`);
        return;
      }

      // ATOMIC: Set guard before state transition
      hasAdvancedRef.current = true;

      // TRANSITION: FEEDBACK_VISIBLE → ADVANCING
      console.log(`[Hand:${spot.id}] State: FEEDBACK_VISIBLE → ADVANCING`);
      setHandState(HandState.ADVANCING);

      // Call parent handler to scroll to next hand (pass handId for stable lookup)
      if (onNextHand) {
        onNextHand(spot.id);
      }
    }, [handState, spot.id, onNextHand]);

    // Reset chip animation after it plays
    useEffect(() => {
      if (showChipAnimation) {
        const timer = setTimeout(() => setShowChipAnimation(false), 300);
        return () => clearTimeout(timer);
      }
    }, [showChipAnimation]);

    // Sync with external answered state (for page reload / database state)
    useEffect(() => {
      if (answered && handState === HandState.AWAITING_ACTION) {
        console.log(`[Hand:${spot.id}] External answered=true, transitioning to FEEDBACK_VISIBLE`);
        setHandState(HandState.FEEDBACK_VISIBLE);
      }
    }, [answered, handState, spot.id]);

    // Derived display values (prefer local state, fallback to props)
    const displayChoice = userChoice || localChoice;
    const displayCorrect = isCorrect ?? localCorrect;
    const displayCorrectAction = correctAction || localCorrectAction;
    const displayExplanation = explanation || localExplanation;

    // Both DEFEND_VS_OPEN and CALL_VS_OPEN are spots where someone opened before
    // and require Call/Fold/3bet buttons
    const isDefendSpot = spot.spotType === 'DEFEND_VS_OPEN' || spot.spotType === 'CALL_VS_OPEN';
    const isShoveSpot = spot.spotType === 'SHOVE';

    // Use hand index to pick table theme
    const tableTheme = index % 4;

    // Determine what to show based on state
    const showActionButtons = handState === HandState.AWAITING_ACTION;
    const showFeedback = handState === HandState.FEEDBACK_VISIBLE || handState === HandState.ADVANCING;
    const isSubmitting = handState === HandState.SUBMITTING;

    return (
      <div
        ref={ref}
        className="h-full w-full flex flex-col items-center justify-between px-2 xs:px-3 pt-4 xs:pt-6 pb-[calc(max(env(safe-area-inset-bottom),16px)+1rem)]"
      >
        {/* Poker table - centered with controlled size */}
        <div className="flex-1 flex items-center justify-center w-full max-w-[95vw] xs:max-w-sm relative min-h-0">
          <div className="w-full origin-top scale-[0.85] xs:scale-[0.92] sm:scale-100">
            <PokerTableServerV2 spot={spot} tableTheme={tableTheme} />
          </div>

          {/* Chip animation overlay */}
          {showChipAnimation && (
            <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 pointer-events-none">
              <div className="animate-chip-to-pot">
                <Coins className="w-8 h-8 text-accent drop-shadow-lg" />
              </div>
            </div>
          )}
        </div>

        {/* Hand meta pills — position / hand / stack */}
        <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0 mb-2">
          <HandMetaPills
            position={spot.heroPos}
            handNotation={spot.handNotation}
            stackBb={spot.stackBb}
          />
        </div>

        {/* Battle Text - Game Boy style narration (below table, above buttons) */}
        <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0 mb-2 xs:mb-3">
          <BattleText
            handId={spot.id}
            heroPos={spot.heroPos}
            villainPos={spot.villainPos}
            spotType={spot.spotType}
            stackBb={spot.stackBb}
          />
        </div>

        {/* Action buttons OR Feedback - based on state machine */}
        <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0">
          {showActionButtons || isSubmitting ? (
            <div className={cn('flex gap-2', isDefendSpot ? 'gap-2' : 'gap-3')}>
              {/* Fold button */}
              <button
                onTouchStart={() => setPressing('fold')}
                onTouchEnd={() => setPressing(null)}
                onMouseDown={() => setPressing('fold')}
                onMouseUp={() => setPressing(null)}
                onMouseLeave={() => setPressing(null)}
                onClick={() => handleChoice('fold')}
                disabled={isSubmitting}
                className={cn(
                  'relative py-3 sm:py-4 rounded-xl font-arcade uppercase',
                  'transition-all duration-150 touch-manipulation overflow-hidden',
                  isDefendSpot ? 'flex-1 text-[10px] px-2' : 'flex-1 text-xs px-4',
                  pressing === 'fold' ? 'scale-[0.97]' : 'scale-100',
                  isSubmitting && 'opacity-50 cursor-not-allowed'
                )}
                style={{
                  background: 'linear-gradient(180deg, hsl(220 15% 38%) 0%, hsl(220 15% 28%) 100%)',
                  color: 'hsl(220 10% 70%)',
                  border: '1px solid hsl(220 15% 45%)',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.15)',
                  textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                }}
              >
                {/* Glass highlight overlay */}
                <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 100%)' }} />
                <span className="absolute top-1 left-[20%] right-[20%] h-[1.5px] rounded-full pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)' }} />
                <span className="relative z-10">Fold</span>
              </button>

              {/* Call button - only for defense spots */}
              {isDefendSpot && (
                <button
                  onTouchStart={() => setPressing('call')}
                  onTouchEnd={() => setPressing(null)}
                  onMouseDown={() => setPressing('call')}
                  onMouseUp={() => setPressing(null)}
                  onMouseLeave={() => setPressing(null)}
                  onClick={() => handleChoice('call')}
                  disabled={isSubmitting}
                  className={cn(
                    'relative flex-1 py-3 sm:py-4 px-2 rounded-xl font-arcade text-[10px] uppercase',
                    'transition-all duration-150 touch-manipulation overflow-hidden',
                    pressing === 'call' ? 'scale-[0.97]' : 'scale-100',
                    isSubmitting && 'opacity-50 cursor-not-allowed'
                  )}
                  style={{
                    background: 'linear-gradient(180deg, hsl(25 85% 76%) 0%, hsl(25 85% 66%) 100%)',
                    color: 'hsl(220 25% 15%)',
                    border: '1px solid hsl(25 80% 80%)',
                    boxShadow: '0 0 14px hsl(25 85% 72% / 0.4), 0 4px 16px hsl(25 85% 72% / 0.25), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(0,0,0,0.12)',
                    textShadow: '0 2px 4px rgba(0,0,0,0.4)',
                  }}
                >
                  <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 100%)' }} />
                  <span className="absolute top-1 left-[20%] right-[20%] h-[1.5px] rounded-full pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)' }} />
                  <span className="relative z-10">Call</span>
                </button>
              )}

              {/* Primary action button (3-bet / Shove / Open) */}
              <button
                onTouchStart={() => setPressing(isDefendSpot ? '3bet' : isShoveSpot ? 'shove' : 'open')}
                onTouchEnd={() => setPressing(null)}
                onMouseDown={() => setPressing(isDefendSpot ? '3bet' : isShoveSpot ? 'shove' : 'open')}
                onMouseUp={() => setPressing(null)}
                onMouseLeave={() => setPressing(null)}
                onClick={() => handleChoice(isDefendSpot ? '3bet' : isShoveSpot ? 'shove' : 'open')}
                disabled={isSubmitting}
                className={cn(
                  'relative py-3 sm:py-4 rounded-xl font-arcade uppercase',
                  'transition-all duration-150 touch-manipulation overflow-hidden',
                  isDefendSpot ? 'flex-1 text-[10px] px-2' : 'flex-1 text-xs px-4',
                  pressing === (isDefendSpot ? '3bet' : isShoveSpot ? 'shove' : 'open') ? 'scale-[0.97]' : 'scale-100',
                  isSubmitting && 'opacity-50 cursor-not-allowed'
                )}
                style={{
                  background: 'linear-gradient(180deg, hsl(185 65% 74%) 0%, hsl(185 65% 64%) 100%)',
                  color: 'hsl(220 25% 15%)',
                  border: '1px solid hsl(185 60% 78%)',
                  boxShadow: '0 0 14px hsl(185 65% 70% / 0.4), 0 4px 16px hsl(185 65% 70% / 0.25), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(0,0,0,0.12)',
                  textShadow: '0 2px 4px rgba(0,0,0,0.4)',
                }}
              >
                {/* Glass highlight overlay */}
                <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 60%, transparent 100%)' }} />
                <span className="absolute top-1 left-[20%] right-[20%] h-[1.5px] rounded-full pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)' }} />
                <span className="relative z-10">
                  {isSubmitting ? '...' : isDefendSpot ? '3-Bet' : isShoveSpot ? 'Shove' : 'Open'}
                </span>
              </button>
            </div>
          ) : showFeedback ? (
            <FeedbackBar
              handId={spot.id}
              isCorrect={displayCorrect ?? false}
              correctAction={displayCorrectAction || ''}
              explanation={displayExplanation}
              detailedExplanation={localDetailedExplanation}
              onNextHand={handleAdvance}
              coachQuestion={coachQuestionFor(spot)}
            />
          ) : null}
        </div>
      </div>
    );
  }
);

HandFeedItemServerComponent.displayName = 'HandFeedItemServer';

// Memoize the component to prevent unnecessary re-renders
export const HandFeedItemServer = memo(HandFeedItemServerComponent);
