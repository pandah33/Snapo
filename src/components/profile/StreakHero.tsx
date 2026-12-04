import { cn } from '@/lib/utils';
import StreakChip from './StreakChip';

interface StreakHeroProps {
  currentStreak: number;
  dailyHandsRequired: number;
}

const StreakHero = ({ currentStreak, dailyHandsRequired }: StreakHeroProps) => {
  const isOnFire = currentStreak >= 10;
  const isLegend = currentStreak >= 30;

  // Determine glow color based on streak evolution
  const glowColor = isLegend 
    ? 'hsl(25 85% 72% / 0.4)' // accent orange
    : isOnFire 
    ? 'hsl(270 50% 75% / 0.4)' // secondary purple
    : 'hsl(185 65% 70% / 0.35)'; // primary cyan

  return (
    <div className="relative flex flex-col items-center py-4">
      {/* Animated ambient glow - breathing effect */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl animate-[pulse_4s_ease-in-out_infinite]"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Secondary smaller glow for depth */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-2xl animate-[pulse_3s_ease-in-out_infinite_0.5s]"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 60%)`,
          opacity: 0.6
        }}
      />

      {/* Chip icon with subtle animation */}
      <div className="relative mb-3 z-10 animate-[float_4s_ease-in-out_infinite]">
        <StreakChip streak={currentStreak} size="lg" />
      </div>

      {/* Streak number with shimmer effect */}
      <div className="relative z-10">
        <span
          className={cn(
            "font-arcade text-5xl sm:text-6xl tracking-wider tabular-nums relative",
            "bg-clip-text text-transparent animate-[shimmer_3s_ease-in-out_infinite]",
            isLegend ? "bg-gradient-to-b from-accent/80 via-accent to-accent/60" :
            isOnFire ? "bg-gradient-to-b from-secondary/80 via-secondary to-secondary/60" :
            "bg-gradient-to-b from-primary/80 via-primary to-primary/60"
          )}
          style={{
            backgroundSize: '100% 200%',
          }}
        >
          {currentStreak}
        </span>
      </div>

      {/* Label */}
      <div className={cn(
        "text-base font-medium mt-1 tracking-[0.3em] uppercase z-10",
        isLegend ? "text-accent/70" :
        isOnFire ? "text-secondary/70" :
        "text-primary/70"
      )}>
        Consecutive Days
      </div>

      {/* Descriptive sentence */}
      <p className="text-muted-foreground text-center mt-3 max-w-xs leading-relaxed text-xs z-10">
        You completed all {dailyHandsRequired} hands for{' '}
        <span className={cn(
          "font-semibold",
          isLegend ? "text-accent" :
          isOnFire ? "text-secondary" :
          "text-primary"
        )}>
          {currentStreak}
        </span>{' '}
        {currentStreak === 1 ? 'day' : 'days'} straight.
      </p>
    </div>
  );
};

export default StreakHero;
