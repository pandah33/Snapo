import { Target } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CorrectnessCardProps {
  correctnessPercentage: number;
  handsCount: number;
}

/**
 * Primary metric card showing the user's correctness percentage on last 500 hands.
 * Clean, professional trophy case aesthetic.
 */
const CorrectnessCard = ({ correctnessPercentage, handsCount }: CorrectnessCardProps) => {
  // Determine color based on percentage
  const getPercentageColor = () => {
    if (correctnessPercentage >= 80) return { text: 'text-emerald-400', glow: 'rgba(52, 211, 153, 0.15)' };
    if (correctnessPercentage >= 60) return { text: 'text-amber-400', glow: 'rgba(251, 191, 36, 0.15)' };
    return { text: 'text-rose-400', glow: 'rgba(251, 113, 133, 0.15)' };
  };

  const colors = getPercentageColor();

  return (
    <div className="w-full flex flex-col items-center py-6">
      {/* Section title */}
      <h2 className="text-[10px] text-gray-500 uppercase tracking-[0.3em] mb-5">
        Correctness
      </h2>

      {/* Glassmorphism card */}
      <div
        className={cn(
          "relative px-8 py-6 rounded-2xl overflow-hidden",
          "bg-gradient-to-br from-gray-800/40 via-gray-800/20 to-gray-900/40",
          "border border-emerald-500/20 backdrop-blur-md"
        )}
        style={{
          boxShadow: `
            0 0 40px ${colors.glow},
            0 8px 32px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.05)
          `,
        }}
      >
        {/* Radial halo behind content */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, ${colors.glow} 0%, transparent 60%)`,
          }}
        />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] overflow-hidden"
        >
          <div
            className="w-full h-full bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
          />
        </div>

        <div className="relative flex items-center gap-5">
          {/* Target icon with styling */}
          <div className="relative">
            {/* Glow ring */}
            <div
              className="absolute -inset-2 rounded-2xl opacity-60"
              style={{
                background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
              }}
            />

            {/* Icon container */}
            <div
              className={cn(
                "relative p-4 rounded-xl",
                "bg-gradient-to-br from-emerald-500/20 via-emerald-600/15 to-emerald-700/20",
                "border border-emerald-400/30"
              )}
              style={{
                boxShadow: `
                  0 0 20px ${colors.glow},
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `,
              }}
            >
              <Target
                className="w-10 h-10 text-emerald-400"
                strokeWidth={1.5}
                style={{
                  filter: `drop-shadow(0 0 8px ${colors.glow})`,
                }}
              />
            </div>
          </div>

          {/* Percentage display */}
          <div className="text-center">
            <div
              className={cn("font-arcade text-5xl sm:text-6xl tracking-wider tabular-nums", colors.text)}
              style={{
                textShadow: `0 0 30px ${colors.glow}`,
              }}
            >
              {correctnessPercentage}%
            </div>
            <div className="text-[11px] text-gray-400 uppercase tracking-[0.2em] mt-1 font-medium">
              Last {handsCount} hands
            </div>
          </div>
        </div>
      </div>

      {/* Static subtext */}
      <p className="text-gray-500 text-[11px] mt-5 text-center tracking-wide">
        Your accuracy on the last 500 hands played
      </p>
    </div>
  );
};

export default CorrectnessCard;
