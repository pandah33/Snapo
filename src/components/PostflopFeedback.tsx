import { useRef, useEffect, useCallback, memo } from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import type { PostflopAction } from '@/lib/postflopDrills';
import { ACTION_FEEDBACK_LABELS } from '@/lib/postflopDrills';

/**
 * POSTFLOP FEEDBACK - Shows result with explanation and reusable rule
 *
 * Similar to FeedbackBar but with postflop-specific content:
 * - Correct/Incorrect status
 * - Explanation (max 1 sentence)
 * - Bold reusable rule at the end
 */

interface PostflopFeedbackProps {
  drillId: string;
  isCorrect: boolean;
  userAction: PostflopAction;
  correctAction: PostflopAction;
  explanation: string;
  rule: string;
  onNext: () => void;
  autoAdvanceMs?: number;
}

const PostflopFeedbackComponent = ({
  drillId,
  isCorrect,
  userAction,
  correctAction,
  explanation,
  rule,
  onNext,
  autoAdvanceMs = 4000,
}: PostflopFeedbackProps) => {
  // CRITICAL: Ref-based guards for idempotent advance
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasAdvancedRef = useRef(false);
  const mountedRef = useRef(true);

  /**
   * IDEMPOTENT ADVANCE FUNCTION
   */
  const advance = useCallback(() => {
    // Guard: Already advanced - do nothing
    if (hasAdvancedRef.current) {
      return;
    }

    // Guard: Component unmounted - do nothing
    if (!mountedRef.current) {
      return;
    }

    // ATOMIC: Set guard before any async work
    hasAdvancedRef.current = true;

    // Clear timer to prevent any stale callbacks
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    onNext();
  }, [onNext]);

  /**
   * RESET EFFECT — no auto-advance, user must press Next
   */
  useEffect(() => {
    mountedRef.current = true;
    hasAdvancedRef.current = false;

    return () => {
      mountedRef.current = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [drillId]);

  /**
   * KEYBOARD SHORTCUT EFFECT
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        advance();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drillId, advance]);

  const handleNextClick = useCallback(() => {
    advance();
  }, [advance]);

  // Title text
  const title = isCorrect
    ? '✅ Correct'
    : `❌ Mistake — Should: ${ACTION_FEEDBACK_LABELS[correctAction]}`;

  return (
    <div
      className={cn(
        'relative flex flex-col gap-3 py-4 px-4 rounded-xl overflow-hidden',
        'transition-all duration-200 animate-fade-in',
        isCorrect
          ? 'border-2 border-primary/40'
          : 'border-2 border-destructive/40'
      )}
      style={{
        background: isCorrect
          ? 'linear-gradient(135deg, hsl(170 60% 45% / 0.15), hsl(170 60% 45% / 0.05))'
          : 'linear-gradient(135deg, hsl(25 80% 50% / 0.15), hsl(25 80% 50% / 0.05))',
        boxShadow: isCorrect
          ? '0 0 25px hsl(170 60% 45% / 0.25), inset 0 0 20px hsl(170 60% 45% / 0.08)'
          : '0 0 25px hsl(25 80% 50% / 0.25), inset 0 0 20px hsl(25 80% 50% / 0.08)',
      }}
    >
      {/* Title */}
      <div
        className={cn(
          'font-bold text-sm sm:text-base leading-tight',
          isCorrect ? 'text-cyan-300' : 'text-orange-300'
        )}
      >
        {title}
      </div>

      {/* Explanation */}
      <p className="text-xs sm:text-sm text-white/80 leading-snug">
        {explanation}
      </p>

      {/* Rule - Bold and highlighted */}
      <div
        className="text-xs sm:text-sm font-bold leading-snug px-3 py-2 rounded-lg"
        style={{
          background: isCorrect
            ? 'hsl(170 60% 45% / 0.2)'
            : 'hsl(25 80% 50% / 0.2)',
          color: isCorrect ? 'hsl(170 60% 80%)' : 'hsl(25 80% 80%)',
        }}
      >
        Rule: {rule}
      </div>

      {/* Next drill CTA */}
      <button
        onClick={handleNextClick}
        className={cn(
          'self-end flex items-center gap-1 py-2 px-4 rounded-lg font-arcade text-[10px] sm:text-xs uppercase',
          'transition-all duration-150 touch-manipulation',
          'bg-gradient-to-b from-white/20 to-white/10 text-white',
          'border border-white/30',
          'hover:from-white/30 hover:to-white/20 active:scale-[0.97]',
          'shadow-[0_0_15px_rgba(255,255,255,0.1)]'
        )}
      >
        <span>Next Drill</span>
        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
      </button>
    </div>
  );
};

PostflopFeedbackComponent.displayName = 'PostflopFeedback';

export const PostflopFeedback = memo(PostflopFeedbackComponent);
