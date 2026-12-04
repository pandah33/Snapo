import { useRef, useState, useEffect, useCallback, memo } from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight, ChevronDown, ChevronUp, Lightbulb, Ruler, ArrowRightLeft, GraduationCap } from 'lucide-react';
import { CoachPanel } from './CoachPanel';
import { motion, AnimatePresence } from 'framer-motion';

export interface DetailedExplanation {
  /** Why this action is correct */
  decision: string;
  /** Where the cutoff/boundary is */
  boundary: string;
  /** When the decision would change */
  variations: string;
}

interface FeedbackBarProps {
  /** Unique identifier for the current hand - used to detect hand changes */
  handId: string;
  isCorrect: boolean;
  correctAction: string;
  explanation: string | null;
  /** Optional detailed 3-section explanation for "More Info" */
  detailedExplanation?: DetailedExplanation | null;
  /** Callback to advance to next hand - must be stable (wrapped in useCallback) */
  onNextHand: () => void;
  /** Auto-advance delay in ms. Default: 1500. Consider shorter for correct, longer for incorrect. */
  autoAdvanceMs?: number;
  /** When set, shows "Ask the coach" with this question pre-filled */
  coachQuestion?: string;
}

const formatAction = (action: string): string => {
  const labels: Record<string, string> = {
    'open': 'Open',
    'fold': 'Fold',
    'shove': 'Shove',
    'call': 'Call',
    '3bet': '3-Bet',
  };
  return labels[action] || action;
};

// Truncate text to max length with ellipsis
const truncate = (text: string, max: number): string => {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).trimEnd() + '…';
};

const FeedbackBarComponent = ({
  handId,
  isCorrect,
  correctAction,
  explanation,
  detailedExplanation,
  onNextHand,
  autoAdvanceMs = 1500,
  coachQuestion,
}: FeedbackBarProps) => {
  // CRITICAL: Ref-based guards for idempotent advance
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasAdvancedRef = useRef(false);
  const mountedRef = useRef(true);

  // Expanded state for "More Info"
  const [expanded, setExpanded] = useState(false);

  const advance = useCallback(() => {
    if (hasAdvancedRef.current) return;
    if (!mountedRef.current) return;

    hasAdvancedRef.current = true;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    onNextHand();
  }, [handId, onNextHand]);

  // Reset refs on hand change (no auto-advance — user must press Next)
  useEffect(() => {
    mountedRef.current = true;
    hasAdvancedRef.current = false;
    setExpanded(false);

    return () => {
      mountedRef.current = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [handId]);

  // Keyboard shortcut: Space/Enter to advance
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.isContentEditable)) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        advance();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handId, advance]);

  const handleNextClick = useCallback(() => {
    advance();
  }, [advance]);

  // Toggle expanded — pause auto-advance when opening
  const handleToggleExpand = useCallback(() => {
    setExpanded(prev => {
      if (!prev) {
        // Opening: cancel auto-advance timer
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      }
      return !prev;
    });
  }, []);

  const [coachOpen, setCoachOpen] = useState(false);
  const handleToggleCoach = useCallback(() => {
    // Opening the coach pauses auto-advance, like "More Info"
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCoachOpen(prev => !prev);
  }, []);

  const title = isCorrect
    ? '✅ Correct'
    : `❌ Incorrect — Correct: ${formatAction(correctAction)}`;

  const explanationText = explanation ? truncate(explanation, 140) : null;
  const hasDetailed = detailedExplanation && (detailedExplanation.decision || detailedExplanation.boundary || detailedExplanation.variations);

  const accentHsl = isCorrect ? '185 65% 70%' : '25 85% 72%';
  const sectionBg = isCorrect
    ? 'hsl(185 65% 70% / 0.06)'
    : 'hsl(25 85% 72% / 0.06)';
  const sectionBorder = isCorrect
    ? 'hsl(185 65% 70% / 0.2)'
    : 'hsl(25 85% 72% / 0.2)';

  return (
    <div className="flex flex-col gap-2">
      {/* Main feedback bar — Liquid Glass */}
      <div
        className={cn(
          'relative rounded-xl overflow-hidden',
          'transition-all duration-200 animate-fade-in',
        )}
        style={{
          background: isCorrect
            ? 'linear-gradient(165deg, hsl(185 65% 70% / 0.10) 0%, hsl(185 65% 70% / 0.04) 40%, rgba(255,255,255,0.05) 100%)'
            : 'linear-gradient(165deg, hsl(25 85% 72% / 0.10) 0%, hsl(25 85% 72% / 0.04) 40%, rgba(255,255,255,0.05) 100%)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: isCorrect
            ? '1px solid hsl(185 65% 70% / 0.25)'
            : '1px solid hsl(25 85% 72% / 0.25)',
          boxShadow: isCorrect
            ? '0 4px 24px hsl(185 65% 70% / 0.1), 0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(255,255,255,0.03)'
            : '0 4px 24px hsl(25 85% 72% / 0.1), 0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(255,255,255,0.03)',
        }}
      >
        {/* Glass refraction highlight — top edge */}
        <div
          className="absolute top-0 left-[6%] right-[6%] h-[2px] rounded-full pointer-events-none z-10"
          style={{
            background: isCorrect
              ? 'linear-gradient(90deg, transparent, hsl(185 65% 70% / 0.3), rgba(255,255,255,0.2), transparent)'
              : 'linear-gradient(90deg, transparent, hsl(25 85% 72% / 0.3), rgba(255,255,255,0.2), transparent)',
          }}
        />
        {/* Glass radial light spot — top right */}
        <div
          className="absolute top-0 right-0 w-[40%] h-[60%] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at top right, rgba(255,255,255,0.06) 0%, transparent 70%)',
          }}
        />
        {/* Top row: result + Next button */}
        <div className="flex items-center gap-3 py-3 sm:py-4 px-4">
          <div className="flex-1 min-w-0">
            <div
              className={cn(
                'font-bold text-sm sm:text-base leading-tight',
                isCorrect ? 'text-cyan-300' : 'text-orange-300'
              )}
            >
              {title}
            </div>

            {explanationText && (
              <p className="mt-1 text-xs sm:text-sm text-white/70 leading-snug line-clamp-2">
                {explanationText}
              </p>
            )}
          </div>

          {/* Next hand CTA */}
          <button
            onClick={handleNextClick}
            className={cn(
              'shrink-0 flex items-center gap-1 py-2 px-3 sm:px-4 rounded-lg font-arcade text-[10px] sm:text-xs uppercase',
              'transition-all duration-150 touch-manipulation',
              'bg-gradient-to-b from-white/20 to-white/10 text-white',
              'border border-white/30',
              'hover:from-white/30 hover:to-white/20 active:scale-[0.97]',
              'shadow-[0_0_15px_rgba(255,255,255,0.1)]'
            )}
          >
            <span>Next</span>
            <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* "More Info" toggle — inside the card, at the bottom */}
        {hasDetailed && (
          <button
            onClick={handleToggleExpand}
            className={cn(
              'w-full flex items-center justify-center gap-1.5 py-2 text-[10px] uppercase tracking-wider font-semibold',
              'text-white/40 hover:text-white/60 transition-colors touch-manipulation',
              'border-t border-white/10'
            )}
          >
            <span>{expanded ? 'Less Info' : 'More Info'}</span>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        )}
      </div>

      {/* AI coach */}
      {coachQuestion && (
        <button
          onClick={handleToggleCoach}
          className="flex items-center justify-center gap-1.5 py-1.5 text-[10px] uppercase tracking-wider font-semibold text-white/50 hover:text-white/70 transition-colors touch-manipulation"
        >
          <GraduationCap className="w-3 h-3" />
          <span>{coachOpen ? 'Hide coach' : 'Ask the coach'}</span>
        </button>
      )}
      {coachOpen && coachQuestion && <CoachPanel key={handId} initialQuestion={coachQuestion} />}

      {/* Expanded detailed explanation */}
      <AnimatePresence>
        {expanded && hasDetailed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              {/* WHY */}
              {detailedExplanation.decision && (
                <div
                  className="rounded-lg px-3 py-2.5"
                  style={{
                    background: sectionBg,
                    borderLeft: `3px solid ${sectionBorder}`,
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Lightbulb className="w-3 h-3 text-white/40" />
                    <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">
                      Why
                    </span>
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {detailedExplanation.decision}
                  </p>
                </div>
              )}

              {/* LIMIT */}
              {detailedExplanation.boundary && (
                <div
                  className="rounded-lg px-3 py-2.5"
                  style={{
                    background: sectionBg,
                    borderLeft: `3px solid ${sectionBorder}`,
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Ruler className="w-3 h-3 text-white/40" />
                    <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">
                      Limit
                    </span>
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {detailedExplanation.boundary}
                  </p>
                </div>
              )}

              {/* VARIATIONS */}
              {detailedExplanation.variations && (
                <div
                  className="rounded-lg px-3 py-2.5"
                  style={{
                    background: sectionBg,
                    borderLeft: `3px solid ${sectionBorder}`,
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <ArrowRightLeft className="w-3 h-3 text-white/40" />
                    <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">
                      Variations
                    </span>
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {detailedExplanation.variations}
                  </p>
                </div>
              )}

              {/* Next button inside expanded view */}
              <button
                onClick={handleNextClick}
                className={cn(
                  'w-full flex items-center justify-center gap-2 py-2.5 rounded-xl',
                  'font-arcade text-[10px] uppercase tracking-wide',
                  'transition-all duration-150 touch-manipulation',
                  'bg-gradient-to-b from-white/15 to-white/8 text-white',
                  'border border-white/25',
                  'hover:from-white/25 hover:to-white/15 active:scale-[0.98]',
                  'shadow-[0_0_20px_rgba(255,255,255,0.08)]',
                )}
              >
                <span>Next Hand</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

FeedbackBarComponent.displayName = 'FeedbackBar';

export const FeedbackBar = memo(FeedbackBarComponent);
