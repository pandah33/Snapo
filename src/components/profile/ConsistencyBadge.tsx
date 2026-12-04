import { cn } from '@/lib/utils';
import { 
  Flame, 
  Zap, 
  Star, 
  Medal, 
  Crown, 
  Gem,
  Trophy,
  Sparkles,
  LucideIcon
} from 'lucide-react';

interface ConsistencyBadgeProps {
  days: number;
  earned: boolean;
}

// Icon mapping for each milestone - arcade symbolic style
const getMilestoneConfig = (days: number): { 
  Icon: LucideIcon; 
  iconColor: string;
  glowColor: string;
} => {
  switch (days) {
    case 1:
      return { 
        Icon: Flame, 
        iconColor: '#34d399',
        glowColor: 'rgba(52, 211, 153, 0.4)'
      };
    case 2:
      return { 
        Icon: Zap, 
        iconColor: '#38bdf8',
        glowColor: 'rgba(56, 189, 248, 0.4)'
      };
    case 7:
      return { 
        Icon: Star, 
        iconColor: '#a78bfa',
        glowColor: 'rgba(167, 139, 250, 0.4)'
      };
    case 30:
      return { 
        Icon: Medal, 
        iconColor: '#fbbf24',
        glowColor: 'rgba(251, 191, 36, 0.4)'
      };
    case 50:
      return { 
        Icon: Trophy, 
        iconColor: '#fb7185',
        glowColor: 'rgba(251, 113, 133, 0.4)'
      };
    case 100:
      return { 
        Icon: Crown, 
        iconColor: '#e879f9',
        glowColor: 'rgba(232, 121, 249, 0.4)'
      };
    case 250:
      return { 
        Icon: Gem, 
        iconColor: '#22d3ee',
        glowColor: 'rgba(34, 211, 238, 0.4)'
      };
    case 365:
      return { 
        Icon: Sparkles, 
        iconColor: '#fde047',
        glowColor: 'rgba(253, 224, 71, 0.5)'
      };
    default:
      return { 
        Icon: Star, 
        iconColor: '#67e8f9',
        glowColor: 'rgba(100, 200, 200, 0.4)'
      };
  }
};

/**
 * Icon-driven badge for day-streak milestones.
 * Earned: soft glow, embossed look, colored icon
 * Locked: frosted glass, silhouette visible, no glow
 */
const ConsistencyBadge = ({ days, earned }: ConsistencyBadgeProps) => {
  const { Icon, glowColor, iconColor } = getMilestoneConfig(days);
  
  return (
    <div
      className={cn(
        'relative flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-300',
        'min-w-[60px]',
        earned
          ? 'bg-gradient-to-b from-gray-800/60 to-gray-900/40 border-primary/30 backdrop-blur-sm'
          : 'bg-gray-800/20 border-gray-700/15 backdrop-blur-md'
      )}
      style={{
        boxShadow: earned 
          ? `0 0 20px ${glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.05)` 
          : 'none',
      }}
    >
      {/* Glow ring for earned badges */}
      {earned && (
        <div 
          className="absolute -inset-[1px] rounded-xl pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${glowColor}, transparent 60%)`,
            opacity: 0.5,
          }}
        />
      )}
      
      {/* Icon container */}
      <div
        className={cn(
          'relative w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300',
          earned
            ? 'bg-gradient-to-br from-gray-700/50 to-gray-800/50'
            : 'bg-gray-800/30'
        )}
        style={{
          boxShadow: earned 
            ? `inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 1px 0 rgba(255, 255, 255, 0.05)` 
            : 'none',
        }}
      >
        {earned ? (
          <Icon
            className="w-5 h-5"
            strokeWidth={2}
            style={{
              color: iconColor,
              filter: `drop-shadow(0 0 6px ${glowColor})`,
            }}
          />
        ) : (
          <Icon 
            className="w-5 h-5 text-gray-700" 
            strokeWidth={1.5}
            style={{ opacity: 0.4 }}
          />
        )}
      </div>

      {/* Day count label */}
      <span
        className={cn(
          'text-[10px] font-semibold tracking-wide text-center leading-tight uppercase',
          earned ? 'text-gray-300' : 'text-gray-600'
        )}
      >
        {days === 1 ? '1 Day' : `${days} Days`}
      </span>
      
      {/* Integrated checkmark for earned */}
      {earned && (
        <div 
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${glowColor.replace('0.4', '0.9')}, ${glowColor.replace('0.4', '0.6')})`,
            boxShadow: `0 0 8px ${glowColor}`,
          }}
        >
          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default ConsistencyBadge;
