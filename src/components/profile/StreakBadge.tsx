import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Sparkles, Zap, Crown, Trophy, Diamond, Lock } from 'lucide-react';
import ParticleBurst from './ParticleBurst';

interface StreakBadgeProps {
  id: string;
  label: string;
  milestone: number;
  earned: boolean;
  isLatest: boolean;
  isNew: boolean;
  variant: 'first' | 'started' | 'week' | 'month' | 'quarter';
  index: number;
  onSeen?: (id: string) => void;
}

const variantConfig = {
  first: {
    color: 'emerald',
    bgEarned: 'bg-gradient-to-br from-emerald-500/25 to-emerald-600/35',
    borderEarned: 'border-emerald-400/60',
    text: 'text-emerald-300',
    glow: '0 0 20px rgba(52, 211, 153, 0.3), 0 0 40px rgba(52, 211, 153, 0.15)',
    particleColor: 'rgb(52, 211, 153)',
    Icon: Sparkles,
  },
  started: {
    color: 'sky',
    bgEarned: 'bg-gradient-to-br from-sky-500/25 to-sky-600/35',
    borderEarned: 'border-sky-400/60',
    text: 'text-sky-300',
    glow: '0 0 20px rgba(56, 189, 248, 0.3), 0 0 40px rgba(56, 189, 248, 0.15)',
    particleColor: 'rgb(56, 189, 248)',
    Icon: Zap,
  },
  week: {
    color: 'violet',
    bgEarned: 'bg-gradient-to-br from-violet-500/25 to-violet-600/35',
    borderEarned: 'border-violet-400/60',
    text: 'text-violet-300',
    glow: '0 0 20px rgba(167, 139, 250, 0.3), 0 0 40px rgba(167, 139, 250, 0.15)',
    particleColor: 'rgb(167, 139, 250)',
    Icon: Diamond,
  },
  month: {
    color: 'amber',
    bgEarned: 'bg-gradient-to-br from-amber-500/25 to-amber-600/35',
    borderEarned: 'border-amber-400/60',
    text: 'text-amber-300',
    glow: '0 0 20px rgba(251, 191, 36, 0.3), 0 0 40px rgba(251, 191, 36, 0.15)',
    particleColor: 'rgb(251, 191, 36)',
    Icon: Trophy,
  },
  quarter: {
    color: 'rose',
    bgEarned: 'bg-gradient-to-br from-rose-500/25 to-rose-600/35',
    borderEarned: 'border-rose-400/60',
    text: 'text-rose-300',
    glow: '0 0 20px rgba(251, 113, 133, 0.3), 0 0 40px rgba(251, 113, 133, 0.15)',
    particleColor: 'rgb(251, 113, 133)',
    Icon: Crown,
  },
};

const StreakBadge = ({ id, label, earned, isLatest, isNew, variant, index, onSeen }: StreakBadgeProps) => {
  const config = variantConfig[variant];
  const Icon = config.Icon;
  const [showBurst, setShowBurst] = useState(false);
  
  // Stagger effect - slight vertical offset for rhythm
  const verticalOffset = index % 2 === 0 ? 0 : 4;

  // Trigger celebration for new badges
  useEffect(() => {
    if (isNew && earned) {
      // Delay to let the component mount
      const timer = setTimeout(() => {
        setShowBurst(true);
        onSeen?.(id);
      }, 300 + index * 150); // Staggered celebration
      
      return () => clearTimeout(timer);
    }
  }, [isNew, earned, id, index, onSeen]);

  return (
    <div
      className={cn(
        'relative flex flex-col items-center gap-1 p-2 rounded-xl border backdrop-blur-sm transition-all duration-500',
        'min-w-[56px]',
        earned
          ? `${config.bgEarned} ${config.borderEarned}`
          : 'bg-gray-800/10 border-gray-700/20 backdrop-blur-md',
        isNew && earned && 'animate-[badge-pop_0.5s_ease-out]'
      )}
      style={{
        transform: `translateY(${verticalOffset}px)`,
        boxShadow: earned ? config.glow : 'none',
        animation: earned && !isNew
          ? `float ${3 + index * 0.2}s ease-in-out infinite`
          : isNew && earned
          ? 'badge-pop 0.5s ease-out'
          : 'none',
        animationDelay: isNew ? `${index * 150}ms` : '0ms',
      }}
    >
      {/* Particle burst for new badges */}
      <ParticleBurst
        trigger={showBurst}
        color={config.particleColor}
        particleCount={16}
      />

      {/* Latest badge animated ring */}
      {isLatest && earned && (
        <div
          className={cn(
            "absolute -inset-[2px] rounded-xl border-2 animate-[pulse_2s_ease-in-out_infinite]",
            config.borderEarned
          )}
          style={{ opacity: 0.6 }}
        />
      )}

      {/* Badge icon container */}
      <div
        className={cn(
          'relative w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300',
          earned
            ? `${config.bgEarned}`
            : 'bg-gray-700/20'
        )}
      >
        {earned ? (
          <Icon
            className={cn("w-4 h-4", config.text)}
            strokeWidth={2}
            style={{
              filter: 'drop-shadow(0 0 4px currentColor)',
            }}
          />
        ) : (
          <Lock className="w-3 h-3 text-gray-600" strokeWidth={1.5} />
        )}
      </div>

      {/* Label */}
      <span
        className={cn(
          'text-[8px] font-semibold tracking-wide text-center leading-tight transition-colors',
          earned ? config.text : 'text-gray-600'
        )}
      >
        {label}
      </span>

      {/* New badge indicator */}
      {isNew && earned && (
        <div className={cn(
          "absolute -top-1.5 -right-0.5 px-1 py-0.5 rounded-full text-[6px] font-bold uppercase tracking-wider",
          "bg-gradient-to-r from-amber-400 to-orange-400 text-gray-900",
          "animate-[pulse_1s_ease-in-out_infinite]"
        )}>
          New!
        </div>
      )}

      {/* Latest indicator (only show if not new) */}
      {isLatest && earned && !isNew && (
        <div className={cn(
          "absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full text-[6px] font-bold uppercase tracking-wider",
          config.bgEarned, config.text
        )}>
          Now
        </div>
      )}
      
      <style>{`
        @keyframes badge-pop {
          0% {
            transform: translateY(${verticalOffset}px) scale(0.8);
            opacity: 0;
          }
          50% {
            transform: translateY(${verticalOffset}px) scale(1.1);
          }
          100% {
            transform: translateY(${verticalOffset}px) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default StreakBadge;
