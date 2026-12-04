import { memo } from 'react';
import { ServerSpot } from '@/lib/serverApi';
import { PokerTableServerV2 } from './PokerTableServerV2';
import BattleText from './BattleText';
import { cn } from '@/lib/utils';

/**
 * REVIEW HAND CARD - Read-Only Hand Display
 *
 * A simplified, read-only version of HandFeedItemServer for the review flow.
 * Shows a previously answered hand with:
 * - The poker table and cards
 * - The situation narration
 * - User's incorrect action vs correct action
 * - The explanation
 *
 * INVARIANTS:
 * - No action buttons - purely display
 * - No API calls - all data comes from props
 * - No state machine - always shows feedback
 */

interface ReviewHandCardProps {
  spot: ServerSpot;
  index: number; // For table theme rotation
}

const formatAction = (action: string | undefined): string => {
  if (!action) return 'Unknown';
  const labels: Record<string, string> = {
    'open': 'Open',
    'fold': 'Fold',
    'shove': 'Shove',
    'call': 'Call',
    '3bet': '3-Bet',
  };
  return labels[action] || action;
};

const FALLBACK_EXPLANATION = 'Follow the correct action shown above.';

const ReviewHandCardComponent = ({ spot, index }: ReviewHandCardProps) => {
  const userAction = formatAction(spot.user_action ?? undefined);
  const correctAction = formatAction(spot.correct_action);
  const explanation = spot.explanation || FALLBACK_EXPLANATION;

  // Use hand index to pick table theme (same as HandFeedItemServer)
  const tableTheme = index % 4;

  return (
    <div className="flex flex-col items-center w-full">
      {/* Poker table - centered with controlled size */}
      <div className="flex items-center justify-center w-full max-w-[95vw] xs:max-w-sm relative">
        <div className="w-full origin-top scale-[0.85] xs:scale-[0.92] sm:scale-100">
          <PokerTableServerV2 spot={spot} tableTheme={tableTheme} />
        </div>
      </div>

      {/* Battle Text - Game Boy style narration */}
      <div className="w-full max-w-[95vw] xs:max-w-sm mt-4 mb-4">
        <BattleText
          handId={`review-${spot.id}`}
          heroPos={spot.heroPos}
          villainPos={spot.villainPos}
          spotType={spot.spotType}
          stackBb={spot.stackBb}
        />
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
          </div>
        </div>
      </div>
    </div>
  );
};

ReviewHandCardComponent.displayName = 'ReviewHandCard';

export const ReviewHandCard = memo(ReviewHandCardComponent);
