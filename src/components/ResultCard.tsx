import { forwardRef } from 'react';
import { getHandNotation } from '@/lib/pokerRanges';
import { Spot, getCorrectAction, getSpotExplanation, formatAction, AnyAction, getThreeBetSizing } from '@/lib/spotTypes';
import { PokerCard } from './PokerCard';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';

interface ResultCardProps {
  spot: Spot;
  userChoice: AnyAction;
  isCorrect: boolean;
  index: number;
}

export const ResultCard = forwardRef<HTMLDivElement, ResultCardProps>(
  ({ spot, userChoice, isCorrect, index }, ref) => {
    const correctAction = getCorrectAction(spot);
    const explanation = getSpotExplanation(spot, isCorrect, userChoice);
    const notation = getHandNotation(spot.hand);

    const isDefendSpot = spot.type === 'DEFEND_VS_OPEN';

    return (
      <div
        ref={ref}
        className={cn(
          'p-4 rounded-xl border animate-slide-up',
          isCorrect
            ? 'bg-primary/10 border-primary/30'
            : 'bg-destructive/10 border-destructive/30'
        )}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="flex items-start gap-4">
          {/* Cards */}
          <div className="flex gap-1 shrink-0">
            <PokerCard card={spot.hand.card1} size="sm" />
            <PokerCard card={spot.hand.card2} size="sm" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="font-bold text-foreground">
                {notation}
              </span>
              <span className="text-muted-foreground text-sm">
                {isDefendSpot ? 'SB vs BTN' : `from ${spot.hand.position}`}
              </span>
              {isCorrect ? (
                <Check className="w-5 h-5 text-primary" />
              ) : (
                <X className="w-5 h-5 text-destructive" />
              )}
            </div>

            {/* Spot type badge */}
            {isDefendSpot && (
              <div className="mb-2">
                <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded">
                  BTN opens {spot.villainOpenSize}bb • {spot.stackBb}bb deep
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm mb-2 flex-wrap">
              <span className="text-muted-foreground">You chose:</span>
              <span
                className={cn(
                  'font-semibold',
                  userChoice === 'open' || userChoice === '3bet' ? 'text-primary' : 
                  userChoice === 'call' ? 'text-accent' : 'text-destructive'
                )}
              >
                {formatAction(userChoice)}
              </span>
              {!isCorrect && (
                <>
                  <span className="text-muted-foreground">→</span>
                  <span
                    className={cn(
                      'font-semibold',
                      correctAction === 'open' || correctAction === '3bet' ? 'text-primary' : 
                      correctAction === 'call' ? 'text-accent' : 'text-destructive'
                    )}
                  >
                    {formatAction(correctAction)}
                  </span>
                </>
              )}
            </div>

            {/* 3-bet sizing recommendation */}
            {isDefendSpot && correctAction === '3bet' && (
              <div className="text-sm text-accent font-medium mb-2">
                Recommended sizing: {getThreeBetSizing(spot.stackBb)}
              </div>
            )}

            <p className="text-sm text-muted-foreground">{explanation}</p>
          </div>
        </div>
      </div>
    );
  }
);

ResultCard.displayName = 'ResultCard';
