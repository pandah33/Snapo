import { Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BestStreakCardProps {
  bestStreak: number;
}

/**
 * Primary metric card showing the user's historical best consecutive days streak.
 * This tracks the longest run of consecutive days completing 50 hands.
 * Premium trophy case aesthetic - proud, not gamey.
 */
const BestStreakCard = ({ bestStreak }: BestStreakCardProps) => {
  return (
    <div className="w-full flex flex-col items-center py-6">
      {/* Section title */}
      <h2 className="text-[10px] text-gray-500 uppercase tracking-[0.3em] mb-5">
        Best Consecutive Days
      </h2>
      
      {/* Glassmorphism card */}
      <div 
        className={cn(
          "relative px-8 py-6 rounded-2xl overflow-hidden",
          "bg-gradient-to-br from-gray-800/40 via-gray-800/20 to-gray-900/40",
          "border border-amber-500/20 backdrop-blur-md"
        )}
        style={{
          boxShadow: `
            0 0 40px rgba(251, 191, 36, 0.08),
            0 8px 32px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.05)
          `,
        }}
      >
        {/* Radial halo behind content */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(251, 191, 36, 0.08) 0%, transparent 60%)',
          }}
        />
        
        {/* Top accent line with shimmer */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] overflow-hidden"
        >
          <div 
            className="w-full h-full bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
            style={{
              animation: 'shimmer-slide 3s ease-in-out infinite',
            }}
          />
        </div>

        <div className="relative flex items-center gap-5">
          {/* Trophy with premium styling */}
          <div className="relative">
            {/* Glow ring */}
            <div 
              className="absolute -inset-2 rounded-2xl opacity-60"
              style={{
                background: 'radial-gradient(circle, rgba(251, 191, 36, 0.25) 0%, transparent 70%)',
                animation: 'glow-pulse 4s ease-in-out infinite',
              }}
            />
            
            {/* Trophy container with gradient */}
            <div
              className={cn(
                "relative p-4 rounded-xl",
                "bg-gradient-to-br from-amber-500/20 via-amber-600/15 to-amber-700/20",
                "border border-amber-400/30"
              )}
              style={{
                boxShadow: `
                  0 0 20px rgba(251, 191, 36, 0.15),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `,
                animation: 'float 4s ease-in-out infinite',
              }}
            >
              <Trophy
                className="w-10 h-10"
                strokeWidth={1.5}
                style={{
                  color: 'transparent',
                  background: 'linear-gradient(135deg, #fcd34d 0%, #f59e0b 50%, #d97706 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  stroke: 'url(#trophy-gradient)',
                  filter: 'drop-shadow(0 0 8px rgba(251, 191, 36, 0.4))',
                }}
              />
              {/* SVG gradient definition */}
              <svg width="0" height="0" className="absolute">
                <defs>
                  <linearGradient id="trophy-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fcd34d" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          
          {/* Number display */}
          <div className="text-center">
            <div 
              className="font-arcade text-5xl sm:text-6xl tracking-wider tabular-nums"
              style={{
                background: 'linear-gradient(180deg, #ffffff 0%, #e5e5e5 50%, #a3a3a3 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                textShadow: '0 0 30px rgba(255, 255, 255, 0.1)',
              }}
            >
              {bestStreak}
            </div>
            <div className="text-[11px] text-amber-400/70 uppercase tracking-[0.2em] mt-1 font-medium">
              Days
            </div>
          </div>
        </div>
      </div>
      
      {/* Static subtext */}
      <p className="text-gray-500 text-[11px] mt-5 text-center tracking-wide">
        Your longest consecutive day streak
      </p>
      
      {/* Keyframe animations */}
      <style>{`
        @keyframes shimmer-slide {
          0%, 100% { opacity: 0.4; transform: translateX(-100%); }
          50% { opacity: 1; transform: translateX(100%); }
        }
        
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
      `}</style>
    </div>
  );
};

export default BestStreakCard;
