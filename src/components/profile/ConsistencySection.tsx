import ConsistencyBadge from './ConsistencyBadge';

interface ConsistencySectionProps {
  /** Best historical streak - used to determine which milestone badges are earned */
  bestStreak: number;
}

/**
 * Displays day-based streak milestones as icon-driven badges.
 * Binary locked/unlocked - no progress bars, no partial fills.
 * Trophy case aesthetic, not battle pass.
 *
 * Uses bestStreak (not currentStreak) because these are achievements
 * that persist once earned - they don't "un-earn" if the user breaks their streak.
 */
const CONSISTENCY_MILESTONES = [1, 2, 7, 30, 50, 100, 250, 365];

const ConsistencySection = ({ bestStreak }: ConsistencySectionProps) => {
  return (
    <div className="w-full space-y-5">
      {/* Section header */}
      <div className="text-center">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-[0.25em]">
          Consistency
        </h2>
        <p className="text-[9px] text-gray-600 mt-1.5 tracking-wide">
          Complete all daily hands to earn these
        </p>
      </div>

      {/* Badges grid - 4 per row */}
      <div className="grid grid-cols-4 gap-2.5 px-1">
        {CONSISTENCY_MILESTONES.map((days) => (
          <ConsistencyBadge
            key={days}
            days={days}
            earned={bestStreak >= days}
          />
        ))}
      </div>
    </div>
  );
};

export default ConsistencySection;
