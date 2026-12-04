import { useTranslation } from '@/hooks/useTranslation';

interface AccuracyRingProps {
  accuracy: number;
  totalHands: number;
}

function getAccuracyTheme(pct: number) {
  if (pct >= 80)
    return {
      stroke: '#6ee7b7', // emerald-300
      color: 'text-emerald-400',
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-500/[0.06]',
      label: 'great' as const,
    };
  if (pct >= 60)
    return {
      stroke: '#fbbf24', // amber-400
      color: 'text-amber-400',
      border: 'border-amber-500/30',
      bg: 'bg-amber-500/[0.06]',
      label: 'solid' as const,
    };
  return {
    stroke: '#fb7185', // rose-400
    color: 'text-rose-400',
    border: 'border-rose-500/30',
    bg: 'bg-rose-500/[0.06]',
    label: 'needsWork' as const,
  };
}

const SIZE = 80;
const STROKE = 7;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const AccuracyRing = ({ accuracy, totalHands }: AccuracyRingProps) => {
  const t = useTranslation();
  const theme = getAccuracyTheme(accuracy);
  const offset = CIRCUMFERENCE - (accuracy / 100) * CIRCUMFERENCE;

  return (
    <div
      className={`rounded-xl border ${theme.border} ${theme.bg} p-4 flex items-center gap-4`}
    >
      {/* SVG ring */}
      <div className="relative flex-shrink-0" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} className="-rotate-90">
          {/* Background track */}
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="hsl(220 15% 22%)"
            strokeWidth={STROKE}
          />
          {/* Progress arc */}
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={theme.stroke}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-lg font-bold tabular-nums ${theme.color}`}>
            {accuracy}%
          </span>
        </div>
      </div>

      {/* Right side labels */}
      <div className="flex flex-col min-w-0">
        <span className="text-sm font-semibold text-foreground">{t.home.accuracy}</span>
        <span className="text-[11px] text-muted-foreground mt-0.5">
          {t.home.last500.replace('{count}', String(Math.min(totalHands, 500)))}
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-wide mt-1.5 ${theme.color}`}>
          {t.home.accuracyLevel[theme.label]}
        </span>
      </div>
    </div>
  );
};

export default AccuracyRing;
