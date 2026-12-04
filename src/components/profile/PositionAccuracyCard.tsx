import { cn } from '@/lib/utils';
import type { PositionAccuracy } from '@/lib/serverApi';

interface PositionAccuracyCardProps {
  positionStats: PositionAccuracy[];
  minHands?: number; // Minimum hands to show data (default 5)
}

/**
 * Displays accuracy breakdown by position (UTG, HJ, CO, BU, SB, BB).
 * Matches the glassmorphism style of other profile cards.
 */
const PositionAccuracyCard = ({
  positionStats,
  minHands = 5
}: PositionAccuracyCardProps) => {
  // Get color based on accuracy percentage
  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 80) return { text: 'text-emerald-400', bg: 'bg-emerald-500/20', glow: 'rgba(52, 211, 153, 0.3)' };
    if (accuracy >= 60) return { text: 'text-amber-400', bg: 'bg-amber-500/20', glow: 'rgba(251, 191, 36, 0.3)' };
    return { text: 'text-rose-400', bg: 'bg-rose-500/20', glow: 'rgba(251, 113, 133, 0.3)' };
  };

  // Check if we have any data to show
  const hasAnyData = positionStats.some(p => p.attempts >= minHands);

  return (
    <div className="w-full flex flex-col items-center py-6">
      {/* Section title */}
      <h2 className="text-[10px] text-gray-500 uppercase tracking-[0.3em] mb-5">
        Position Accuracy
      </h2>

      {/* Glassmorphism card */}
      <div
        className={cn(
          "relative w-full px-4 py-5 rounded-2xl overflow-hidden",
          "bg-gradient-to-br from-gray-800/40 via-gray-800/20 to-gray-900/40",
          "border border-gray-700/50 backdrop-blur-md"
        )}
        style={{
          boxShadow: `
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.05)
          `,
        }}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-gray-500/40 to-transparent" />
        </div>

        {!hasAnyData ? (
          /* Empty state */
          <div className="text-center py-4">
            <p className="text-gray-500 text-sm">
              Play at least {minHands} hands per position to see stats
            </p>
          </div>
        ) : (
          /* Position grid */
          <div className="grid grid-cols-6 gap-2">
            {positionStats.map((stat) => {
              const hasData = stat.attempts >= minHands;
              const colors = hasData ? getAccuracyColor(stat.accuracy) : null;

              return (
                <div
                  key={stat.position}
                  className="flex flex-col items-center"
                >
                  {/* Position label */}
                  <span className="text-[10px] text-gray-400 font-medium tracking-wide mb-2">
                    {stat.position}
                  </span>

                  {hasData ? (
                    <>
                      {/* Accuracy percentage */}
                      <div
                        className={cn(
                          "relative px-2 py-1.5 rounded-lg",
                          colors?.bg,
                          "border border-gray-700/30"
                        )}
                        style={{
                          boxShadow: colors ? `0 0 12px ${colors.glow}` : undefined,
                        }}
                      >
                        <span
                          className={cn(
                            "font-arcade text-lg sm:text-xl tabular-nums",
                            colors?.text
                          )}
                          style={{
                            textShadow: colors ? `0 0 10px ${colors.glow}` : undefined,
                          }}
                        >
                          {stat.accuracy}%
                        </span>
                      </div>

                      {/* Attempt count */}
                      <span className="text-[9px] text-gray-500 mt-1.5">
                        ({stat.attempts})
                      </span>
                    </>
                  ) : (
                    /* No data state */
                    <>
                      <div className="px-2 py-1.5 rounded-lg bg-gray-800/30 border border-gray-700/20">
                        <span className="font-arcade text-lg sm:text-xl text-gray-600">
                          —
                        </span>
                      </div>
                      <span className="text-[9px] text-gray-600 mt-1.5">
                        ({stat.attempts})
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Subtext */}
      <p className="text-gray-500 text-[11px] mt-4 text-center tracking-wide">
        Combined accuracy across all spot types
      </p>
    </div>
  );
};

export default PositionAccuracyCard;
