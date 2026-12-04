import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CurrentStreakCardProps {
  currentStreak: number;
}

/**
 * Card showing the user's current consecutive days streak.
 * Compact, clean design - less prominent than the correctness card.
 */
const CurrentStreakCard = ({ currentStreak }: CurrentStreakCardProps) => {
  const isActive = currentStreak > 0;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Section title */}
      <h2 className="text-[10px] text-gray-500 uppercase tracking-[0.3em] mb-4">
        Consecutive Days
      </h2>

      {/* Compact card */}
      <div
        className={cn(
          "relative px-6 py-4 rounded-xl overflow-hidden",
          "bg-gradient-to-br from-gray-800/30 via-gray-800/15 to-gray-900/30",
          isActive ? "border border-orange-500/20" : "border border-gray-700/30",
          "backdrop-blur-sm"
        )}
        style={{
          boxShadow: isActive
            ? `0 0 20px rgba(249, 115, 22, 0.08), 0 4px 16px rgba(0, 0, 0, 0.3)`
            : `0 4px 16px rgba(0, 0, 0, 0.3)`,
        }}
      >
        <div className="relative flex items-center gap-4">
          {/* Flame icon */}
          <div
            className={cn(
              "p-3 rounded-lg",
              isActive
                ? "bg-gradient-to-br from-orange-500/20 via-orange-600/15 to-orange-700/20 border border-orange-400/20"
                : "bg-gray-800/40 border border-gray-700/30"
            )}
          >
            <Flame
              className={cn(
                "w-6 h-6",
                isActive ? "text-orange-400" : "text-gray-600"
              )}
              strokeWidth={1.5}
            />
          </div>

          {/* Number display */}
          <div className="text-center">
            <div
              className={cn(
                "font-arcade text-3xl tracking-wider tabular-nums",
                isActive ? "text-white" : "text-gray-500"
              )}
            >
              {currentStreak}
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-[0.15em] mt-0.5">
              {currentStreak === 1 ? 'day' : 'days'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentStreakCard;
