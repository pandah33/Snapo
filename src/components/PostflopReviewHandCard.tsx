import { memo } from 'react';
import { PostflopWrongHand } from '@/lib/serverApi';
import { PostflopTable } from './PostflopTable';
import { getDrillById, ACTION_FEEDBACK_LABELS, type PostflopAction, type PostflopDrill } from '@/lib/postflopDrills';
import { cn } from '@/lib/utils';

/**
 * POSTFLOP REVIEW HAND CARD - Read-Only Postflop Hand Display
 *
 * A simplified, read-only version for the postflop review flow.
 * Shows a previously answered postflop hand with:
 * - The poker table with board cards and hero cards
 * - User's incorrect action vs correct action
 * - The explanation from the drill definition
 *
 * INVARIANTS:
 * - No action buttons - purely display
 * - No API calls - all data comes from props
 * - Looks up drill definition for explanation/rule
 */

interface PostflopReviewHandCardProps {
  hand: PostflopWrongHand;
  index: number; // For table theme rotation
}

const formatAction = (action: string): string => {
  return ACTION_FEEDBACK_LABELS[action as PostflopAction] || action;
};

const PostflopReviewHandCardComponent = ({ hand, index }: PostflopReviewHandCardProps) => {
  const userAction = formatAction(hand.userAction);
  const correctAction = formatAction(hand.correctAction);

  // Look up drill definition for explanation and rule
  const drill = getDrillById(hand.drillId);
  const explanation = drill?.explanation || 'Follow the correct action shown above.';
  const rule = drill?.rule;

  // Reconstruct a drill-like object for PostflopTable
  const drillForTable: PostflopDrill = {
    id: hand.drillId,
    heroPos: hand.heroPos as 'BTN' | 'CO' | 'HJ' | 'BB',
    villainPos: hand.villainPos as 'BB' | 'BTN',
    stackBb: hand.stackBb,
    potType: 'Single-raised pot',
    street: 'Flop',
    heroCards: hand.heroCards,
    boardCards: hand.boardCards,
    situationPrompt: drill?.situationPrompt || '',
    correctAction: hand.correctAction as PostflopAction,
    explanation: explanation,
    rule: rule || '',
  };

  // Use hand index to pick table theme
  const tableTheme = index % 4;

  return (
    <div className="flex flex-col items-center w-full">
      {/* Poker table - centered with controlled size */}
      <div className="flex items-center justify-center w-full max-w-[95vw] xs:max-w-sm relative">
        <div className="w-full origin-top scale-[0.85] xs:scale-[0.92] sm:scale-100">
          <PostflopTable drill={drillForTable} tableTheme={tableTheme} />
        </div>
      </div>

      {/* Situation context */}
      <div className="w-full max-w-[95vw] xs:max-w-sm mt-4 mb-4">
        <div
          className="text-center px-3 py-2.5 rounded-lg"
          style={{
            background: 'rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div className="text-[10px] xs:text-xs text-muted-foreground/80 mb-1">
            <span className="font-semibold text-foreground">{hand.heroPos}</span>
            <span className="mx-1">vs</span>
            <span className="text-red-400">{hand.villainPos}</span>
            <span className="mx-1">•</span>
            <span>{hand.stackBb}bb</span>
            <span className="mx-1">•</span>
            <span className="text-primary">Flop</span>
          </div>
          {drill?.situationPrompt && (
            <div className="text-xs xs:text-sm text-white/90 leading-snug">
              {drill.situationPrompt}
            </div>
          )}
        </div>
      </div>

      {/* Review Feedback - Always visible, no interaction */}
      <div className="w-full max-w-[95vw] xs:max-w-sm">
        <div
          className={cn(
            'relative py-4 px-4 rounded-xl overflow-hidden',
            'border-2 border-destructive/40'
          )}
          style={{
            background: 'linear-gradient(135deg, hsl(25 80% 50% / 0.15), hsl(25 80% 50% / 0.05))',
            boxShadow: '0 0 25px hsl(25 80% 50% / 0.25), inset 0 0 20px hsl(25 80% 50% / 0.08)',
          }}
        >
          {/* Your action vs Correct action */}
          <div className="space-y-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-orange-400 text-sm">You chose:</span>
              <span className="font-bold text-orange-300 text-sm">{userAction}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 text-sm">Correct:</span>
              <span className="font-bold text-cyan-300 text-sm">{correctAction}</span>
            </div>
          </div>

          {/* Explanation */}
          <div className="pt-2 border-t border-white/10">
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              {explanation}
            </p>
            {rule && (
              <p className="mt-2 text-xs sm:text-sm text-white/90 font-semibold">
                {rule}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

PostflopReviewHandCardComponent.displayName = 'PostflopReviewHandCard';

export const PostflopReviewHandCard = memo(PostflopReviewHandCardComponent);
