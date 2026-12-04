import { Flame, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/useTranslation';

interface StreakMilestoneBarProps {
  currentStreak: number;
  accuracy: number;
  totalHands: number;
}

const MILESTONES = [
  { days: 3, key: 'rookie' as const, color: 'text-gray-400', bg: 'bg-gray-400', barColor: '#9ca3af', glow: '' },
  { days: 7, key: 'regular' as const, color: 'text-cyan-400', bg: 'bg-cyan-400', barColor: '#22d3ee', glow: 'rgba(34,211,238,0.15)' },
  { days: 14, key: 'dedicated' as const, color: 'text-purple-400', bg: 'bg-purple-400', barColor: '#c084fc', glow: 'rgba(192,132,252,0.15)' },
  { days: 30, key: 'grinder' as const, color: 'text-accent', bg: 'bg-accent', barColor: 'hsl(25 85% 72%)', glow: 'hsl(25 85% 72% / 0.15)' },
  { days: 60, key: 'shark' as const, color: 'text-red-400', bg: 'bg-red-400', barColor: '#f87171', glow: 'rgba(248,113,113,0.15)' },
  { days: 100, key: 'legend' as const, color: 'text-yellow-400', bg: 'bg-yellow-400', barColor: '#facc15', glow: 'rgba(250,204,21,0.2)' },
];

// --- Next goal logic ---
const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];
const HANDS_MILESTONES = [100, 500, 1000, 5000];
const ACCURACY_MILESTONES = [70, 80, 90];

interface Goal {
  type: 'streak' | 'hands' | 'accuracy';
  target: number;
  remaining: number;
  priority: number;
}

function findNextGoal(streak: number, accuracy: number, totalHands: number): Goal | null {
  const goals: Goal[] = [];

  const nextStreak = STREAK_MILESTONES.find((m) => streak < m);
  if (nextStreak) {
    const rem = nextStreak - streak;
    goals.push({ type: 'streak', target: nextStreak, remaining: rem, priority: rem });
  }

  const nextHands = HANDS_MILESTONES.find((m) => totalHands < m);
  if (nextHands) {
    const rem = nextHands - totalHands;
    goals.push({ type: 'hands', target: nextHands, remaining: rem, priority: rem / 10 });
  }

  if (totalHands >= 50) {
    const nextAcc = ACCURACY_MILESTONES.find((m) => accuracy < m);
    if (nextAcc) {
      const rem = nextAcc - accuracy;
      goals.push({ type: 'accuracy', target: nextAcc, remaining: rem, priority: rem });
    }
  }

  if (goals.length === 0) return null;
  goals.sort((a, b) => a.priority - b.priority);
  return goals[0];
}

const GOAL_ICON_COLOR: Record<string, string> = {
  streak: 'text-yellow-400',
  hands: 'text-cyan-400',
  accuracy: 'text-emerald-400',
};

// --- Streak helpers ---
function getCurrentRank(streak: number) {
  let rank = null;
  for (const m of MILESTONES) {
    if (streak >= m.days) rank = m;
  }
  return rank;
}

function getNextMilestone(streak: number) {
  return MILESTONES.find((m) => streak < m.days) ?? null;
}

const StreakMilestoneBar = ({ currentStreak, accuracy, totalHands }: StreakMilestoneBarProps) => {
  const t = useTranslation();
  const currentRank = getCurrentRank(currentStreak);
  const nextMilestone = getNextMilestone(currentStreak);

  const prevThreshold = currentRank?.days ?? 0;
  const nextThreshold = nextMilestone?.days ?? 100;
  const progress = Math.min(
    ((currentStreak - prevThreshold) / (nextThreshold - prevThreshold)) * 100,
    100
  );

  const rankLabel = currentRank
    ? t.home.milestones[currentRank.key]
    : t.home.milestones.unranked;

  const barMilestone = nextMilestone ?? currentRank;
  const goal = findNextGoal(currentStreak, accuracy, totalHands);

  // Build goal message
  let goalMessage = '';
  if (goal) {
    if (goal.type === 'streak') {
      goalMessage = t.home.nextGoal.streak
        .replace('{remaining}', String(goal.remaining))
        .replace('{target}', String(goal.target));
    } else if (goal.type === 'hands') {
      goalMessage = t.home.nextGoal.hands
        .replace('{remaining}', String(goal.remaining))
        .replace('{target}', String(goal.target));
    } else {
      goalMessage = t.home.nextGoal.accuracy
        .replace('{remaining}', String(goal.remaining))
        .replace('{target}', String(goal.target));
    }
  }

  return (
    <div className="rounded-xl border border-orange-500/20 bg-orange-500/[0.04] p-4">
      {/* Top row: flame + streak count + rank badge */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <Flame
            className={cn(
              'w-5 h-5',
              currentStreak > 0 ? (currentRank?.color ?? 'text-accent') : 'text-muted-foreground/40'
            )}
          />
          <span className="text-lg font-bold text-foreground tabular-nums">
            {currentStreak}
          </span>
          <span className="text-sm text-muted-foreground">
            {currentStreak === 1 ? t.home.day : t.home.days}
          </span>
        </div>
        {currentRank && (
          <span
            className={cn(
              'px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full border',
              currentRank.color
            )}
            style={{
              backgroundColor: currentRank.glow || 'rgba(255,255,255,0.05)',
              borderColor: 'currentColor',
            }}
          >
            {rankLabel}
          </span>
        )}
      </div>

      {/* Progress bar */}
      {nextMilestone && (
        <div className="space-y-1.5">
          <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
                backgroundColor: barMilestone?.barColor ?? '#f97316',
              }}
            />
          </div>

          {/* Milestone dots row */}
          <div className="flex items-center justify-between px-0.5">
            <span className="text-[10px] text-muted-foreground/60">
              {t.home.nextRank}: <span className={nextMilestone.color}>{t.home.milestones[nextMilestone.key]}</span>
            </span>
            <div className="flex items-center gap-1.5">
              {MILESTONES.map((m) => (
                <div
                  key={m.days}
                  className={cn(
                    'w-2 h-2 rounded-full transition-colors',
                    currentStreak >= m.days ? m.bg : 'bg-white/10'
                  )}
                  title={`${m.days} ${t.home.days}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Max rank reached */}
      {!nextMilestone && (
        <p className="text-[10px] text-yellow-400/60 text-center mt-1">
          {t.home.maxRank}
        </p>
      )}

      {/* Next goal nudge — integrated */}
      {goal && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.06]">
          <Trophy className={cn('w-3.5 h-3.5 flex-shrink-0', GOAL_ICON_COLOR[goal.type])} />
          <p className="text-[11px] text-muted-foreground">
            <span className="text-foreground font-medium">{t.home.nextGoal.label}</span>{' '}
            {goalMessage}
          </p>
        </div>
      )}
    </div>
  );
};

export default StreakMilestoneBar;
