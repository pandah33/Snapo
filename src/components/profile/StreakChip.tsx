import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface StreakChipProps {
  streak: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showAnimation?: boolean;
  className?: string;
}

/**
 * StreakChip - Poker chip emblem that evolves every 10 streaks
 * 
 * Evolution stages:
 * - 1-9: Flat chip outline
 * - 10+: Inner spade symbol appears
 * - 20+: Double outline (stacked chip feel)
 * - 30+: Subtle depth/bevel
 * - 50+: Soft halo ring
 */
const StreakChip = ({ streak, size = 'md', showAnimation = false, className }: StreakChipProps) => {
  // Determine evolution stage
  const hasInnerSymbol = streak >= 10;
  const hasDoubleOutline = streak >= 20;
  const hasDepth = streak >= 30;
  const hasHalo = streak >= 50;

  // Size mappings
  const sizeMap = {
    sm: { chip: 'w-4 h-4', stroke: 1.5, inner: 6 },
    md: { chip: 'w-6 h-6', stroke: 1.5, inner: 8 },
    lg: { chip: 'w-12 h-12', stroke: 2, inner: 16 },
    xl: { chip: 'w-20 h-20', stroke: 2.5, inner: 28 },
  };

  const { chip, stroke, inner } = sizeMap[size];

  // Color based on streak tier
  const getColors = () => {
    if (streak >= 50) return { 
      primary: 'hsl(25 85% 72%)', // accent orange
      secondary: 'hsl(35 80% 75%)',
      glow: 'hsl(25 85% 72% / 0.4)'
    };
    if (streak >= 30) return { 
      primary: 'hsl(25 85% 72%)', // accent orange
      secondary: 'hsl(35 80% 75%)',
      glow: 'hsl(25 85% 72% / 0.3)'
    };
    if (streak >= 10) return { 
      primary: 'hsl(270 50% 75%)', // secondary purple
      secondary: 'hsl(290 55% 80%)',
      glow: 'hsl(270 50% 75% / 0.3)'
    };
    return { 
      primary: 'hsl(185 65% 70%)', // primary cyan
      secondary: 'hsl(200 60% 75%)',
      glow: 'hsl(185 65% 70% / 0.25)'
    };
  };

  const colors = getColors();

  return (
    <motion.div
      className={cn('relative', chip, className)}
      initial={showAnimation ? { scale: 1 } : false}
      animate={showAnimation ? { scale: [1, 1.1, 1] } : {}}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Halo ring for 50+ streaks */}
      {hasHalo && (
        <div 
          className="absolute inset-[-4px] rounded-full opacity-50 animate-pulse"
          style={{
            background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
          }}
        />
      )}

      {/* Main chip SVG */}
      <svg
        viewBox="0 0 32 32"
        className="w-full h-full"
        style={{
          filter: hasDepth 
            ? `drop-shadow(0 2px 4px rgba(0,0,0,0.3)) drop-shadow(0 0 8px ${colors.glow})`
            : hasHalo 
              ? `drop-shadow(0 0 12px ${colors.glow})`
              : 'none'
        }}
      >
        {/* Outer circle - main chip body */}
        <circle
          cx="16"
          cy="16"
          r="14"
          fill="none"
          stroke={colors.primary}
          strokeWidth={stroke}
          style={{
            filter: hasDepth ? 'url(#bevel)' : 'none',
          }}
        />

        {/* Double outline for 20+ streaks */}
        {hasDoubleOutline && (
          <circle
            cx="16"
            cy="16"
            r="11"
            fill="none"
            stroke={colors.secondary}
            strokeWidth={stroke * 0.75}
            opacity={0.6}
          />
        )}

        {/* Chip notches - poker chip style dashes */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1={16 + 12 * Math.cos((angle * Math.PI) / 180)}
            y1={16 + 12 * Math.sin((angle * Math.PI) / 180)}
            x2={16 + 14.5 * Math.cos((angle * Math.PI) / 180)}
            y2={16 + 14.5 * Math.sin((angle * Math.PI) / 180)}
            stroke={colors.primary}
            strokeWidth={stroke * 0.8}
            strokeLinecap="round"
          />
        ))}

        {/* Inner spade symbol for 10+ streaks */}
        {hasInnerSymbol && (
          <g transform="translate(16, 16)">
            {/* Abstract spade - minimal poker motif */}
            <path
              d={`M 0 -${inner * 0.4} 
                  C -${inner * 0.35} -${inner * 0.15} -${inner * 0.4} ${inner * 0.15} 0 ${inner * 0.25}
                  C ${inner * 0.4} ${inner * 0.15} ${inner * 0.35} -${inner * 0.15} 0 -${inner * 0.4}
                  Z`}
              fill={colors.primary}
              opacity={hasDepth ? 0.9 : 0.7}
            />
            {/* Spade stem */}
            <line
              x1="0"
              y1={inner * 0.2}
              x2="0"
              y2={inner * 0.45}
              stroke={colors.primary}
              strokeWidth={stroke * 0.6}
              strokeLinecap="round"
              opacity={hasDepth ? 0.9 : 0.7}
            />
          </g>
        )}

        {/* Bevel filter for depth effect */}
        {hasDepth && (
          <defs>
            <filter id="bevel" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="0.5" result="blur" />
              <feOffset in="blur" dx="0.5" dy="1" result="offsetBlur" />
              <feComposite in="SourceGraphic" in2="offsetBlur" operator="over" />
            </filter>
          </defs>
        )}
      </svg>
    </motion.div>
  );
};

export default StreakChip;
