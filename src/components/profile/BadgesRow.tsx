import { useState, useEffect, useCallback } from 'react';
import StreakBadge from './StreakBadge';

interface Badge {
  id: string;
  label: string;
  requiredStreak: number;
  variant: 'first' | 'started' | 'week' | 'month' | 'quarter';
}

const BADGES: Badge[] = [
  { id: 'first-deal', label: 'First Deal', requiredStreak: 1, variant: 'first' },
  { id: 'card-sharp', label: 'Card Sharp', requiredStreak: 2, variant: 'started' },
  { id: 'card-master', label: 'Card Master', requiredStreak: 7, variant: 'week' },
  { id: 'champion-mindset', label: 'Champion Mindset', requiredStreak: 30, variant: 'month' },
  { id: 'unbreakable', label: 'Unbreakable', requiredStreak: 90, variant: 'quarter' },
];

const SEEN_BADGES_KEY = 'snapo_seen_badges';

interface BadgesRowProps {
  bestStreak: number;
}

const BadgesRow = ({ bestStreak }: BadgesRowProps) => {
  const [seenBadges, setSeenBadges] = useState<Set<string>>(new Set());
  
  // Load seen badges from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SEEN_BADGES_KEY);
      if (stored) {
        setSeenBadges(new Set(JSON.parse(stored)));
      }
    } catch (e) {
      console.error('Failed to load seen badges:', e);
    }
  }, []);
  
  // Mark badge as seen
  const handleBadgeSeen = useCallback((badgeId: string) => {
    setSeenBadges(prev => {
      const newSet = new Set(prev);
      newSet.add(badgeId);
      
      // Persist to localStorage
      try {
        localStorage.setItem(SEEN_BADGES_KEY, JSON.stringify([...newSet]));
      } catch (e) {
        console.error('Failed to save seen badges:', e);
      }
      
      return newSet;
    });
  }, []);
  
  // Find the latest earned badge index
  const latestEarnedIndex = BADGES.reduce((latest, badge, index) => {
    return bestStreak >= badge.requiredStreak ? index : latest;
  }, -1);
  
  // Check if a badge is new (earned but not yet seen)
  const isNewBadge = (badge: Badge) => {
    const isEarned = bestStreak >= badge.requiredStreak;
    const isSeen = seenBadges.has(badge.id);
    return isEarned && !isSeen;
  };
  
  return (
    <div className="w-full space-y-2">
      {/* Section header */}
      <div className="text-center">
        <p className="text-[9px] text-gray-600 uppercase tracking-[0.25em] mb-0.5">
          Your journey
        </p>
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Achievements
        </h2>
      </div>

      {/* Badges with curved/staggered layout */}
      <div className="flex justify-center items-end gap-1 px-1">
        {BADGES.map((badge, index) => (
          <StreakBadge
            key={badge.id}
            id={badge.id}
            label={badge.label}
            milestone={badge.requiredStreak}
            earned={bestStreak >= badge.requiredStreak}
            isLatest={index === latestEarnedIndex}
            isNew={isNewBadge(badge)}
            variant={badge.variant}
            index={index}
            onSeen={handleBadgeSeen}
          />
        ))}
      </div>

      {/* Motivational micro-copy */}
      <p className="text-center text-[10px] text-gray-600 italic tracking-wide">
        Consistency builds champions.
      </p>
    </div>
  );
};

export default BadgesRow;
