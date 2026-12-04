import { memo } from 'react';
import { ServerSpot } from '@/lib/serverApi';
import { ReviewHandCard } from './ReviewHandCard';
import { ArrowLeft, ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * REVIEW MODE SCREEN - Review Flow Wrapper
 *
 * Manages the review flow for wrong hands after daily completion.
 * Displays one hand at a time with navigation controls.
 *
 * INVARIANTS:
 * - Read-only: No API calls, no state writes
 * - Navigation only: Exit or advance through hands
 * - Progress preserved: onIndexChange called on each advance
 */

interface ReviewModeScreenProps {
  wrongHands: ServerSpot[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onExit: () => void;
}

const ReviewModeScreenComponent = ({
  wrongHands,
  currentIndex,
  onIndexChange,
  onExit,
}: ReviewModeScreenProps) => {
  const totalHands = wrongHands.length;
  const currentHand = wrongHands[currentIndex];
  const isLastHand = currentIndex >= totalHands - 1;

  const handleNext = () => {
    if (isLastHand) {
      // User finished reviewing all hands
      onExit();
    } else {
      onIndexChange(currentIndex + 1);
    }
  };

  if (!currentHand) {
    // Edge case: no hand at current index (shouldn't happen)
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background p-6">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No hand to display</p>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-background flex flex-col"
      style={{ height: '100svh' }}
    >
      {/* Header - Exit button and progress indicator */}
      <div className="sticky top-0 z-40 px-4 py-3 bg-background/80 backdrop-blur-sm flex-shrink-0">
        <div className="flex items-center justify-between max-w-sm mx-auto">
          {/* Exit button */}
          <button
            onClick={onExit}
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
            Hand <span className="font-bold text-foreground">{currentIndex + 1}</span> of{' '}
            <span className="font-bold text-foreground">{totalHands}</span>
          </div>
        </div>
      </div>

      {/* Main content - scrollable area with hand card */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-sm mx-auto">
          <ReviewHandCard spot={currentHand} index={currentIndex} />
        </div>
      </div>

      {/* Footer - Navigation button */}
      <div className="sticky bottom-0 z-40 px-4 py-4 bg-background/80 backdrop-blur-sm flex-shrink-0 border-t border-border/50">
        <div className="max-w-sm mx-auto">
          <button
            onClick={handleNext}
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
};

ReviewModeScreenComponent.displayName = 'ReviewModeScreen';

export const ReviewModeScreen = memo(ReviewModeScreenComponent);
