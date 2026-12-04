import { DefendSpot } from '@/lib/spotTypes';
import { Position, positionDescriptions } from '@/lib/pokerRanges';
import { PokerCard } from './PokerCard';
import { cn } from '@/lib/utils';

interface DefenseTableProps {
  spot: DefendSpot;
  className?: string;
  tableTheme?: number;
}

// All positions in clockwise order
const allPositions: Position[] = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'];

// Seat positions around the table - compact layout
const seatCoords = [
  { x: 50, y: 85 },   // Seat 0: Hero (bottom center)
  { x: 10, y: 60 },   // Seat 1: Bottom left
  { x: 10, y: 30 },   // Seat 2: Top left
  { x: 50, y: 10 },   // Seat 3: Top center
  { x: 90, y: 30 },   // Seat 4: Top right
  { x: 90, y: 60 },   // Seat 5: Bottom right
];

// Dynamic table color themes
const tableThemes = [
  { felt: 'from-emerald-950 via-emerald-900 to-emerald-950', glow: '142 76% 36%' }, // Deep green
  { felt: 'from-slate-900 via-indigo-950 to-slate-900', glow: '240 60% 50%' }, // Dark blue
  { felt: 'from-purple-950 via-violet-900 to-purple-950', glow: '280 80% 60%' }, // Purple
  { felt: 'from-slate-950 via-slate-900 to-slate-950', glow: '45 100% 55%' }, // Charcoal with gold
];

// Get positions relative to hero's position (SB)
const getRotatedPositions = (heroPosition: Position): Position[] => {
  const heroIndex = allPositions.indexOf(heroPosition);
  const rotated: Position[] = [];
  
  for (let i = 0; i < allPositions.length; i++) {
    const index = (heroIndex + i) % allPositions.length;
    rotated.push(allPositions[index]);
  }
  
  return rotated;
};

export const DefenseTable = ({ spot, className, tableTheme = 0 }: DefenseTableProps) => {
  const rotatedPositions = getRotatedPositions(spot.heroPos);
  const theme = tableThemes[tableTheme % tableThemes.length];
  
  return (
    <div className={cn('relative w-full max-w-xs mx-auto', className)}>
      {/* Table container */}
      <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
        {/* Animated outer glow - optimized for performance */}
        <div
          className="absolute inset-[-10%] opacity-50 blur-xl animate-glow-pulse will-change-transform-opacity"
          style={{
            borderRadius: '50% / 45%',
            background: `radial-gradient(ellipse, hsl(${theme.glow} / 0.5) 0%, transparent 60%)`,
            willChange: 'opacity, transform'
          }}
        />
        
        {/* Table surface with dynamic color */}
        <div 
          className={cn(
            'absolute inset-0 border border-white/10 transition-all duration-500',
            `bg-gradient-to-b ${theme.felt}`
          )}
          style={{ borderRadius: '50% / 45%' }}
        />
        
        {/* Inner felt with shimmer - optimized */}
        <div
          className="absolute inset-2 border border-white/5 overflow-hidden"
          style={{ borderRadius: '50% / 45%' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
          <div
            className="absolute inset-0 animate-shimmer-fast opacity-30"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
              backgroundSize: '200% 100%',
              willChange: 'background-position'
            }}
          />
        </div>
        
        {/* Center - BTN open action */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <span className="text-[10px] text-destructive font-semibold uppercase tracking-wider">BTN opens</span>
          <span 
            className="text-xl font-bold"
            style={{ 
              color: `hsl(${theme.glow})`,
              textShadow: `0 0 20px hsl(${theme.glow} / 0.5)`
            }}
          >
            {spot.villainOpenSize}bb
          </span>
          <span className="text-[10px] text-white/40 mt-0.5">{spot.stackBb}bb deep</span>
        </div>
        
        {/* Position markers */}
        {rotatedPositions.map((pos, seatIndex) => {
          const coords = seatCoords[seatIndex];
          const isHero = pos === spot.heroPos;
          const isVillain = pos === spot.villainPos;
          
          return (
            <div
              key={pos}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
              style={{
                left: `${coords.x}%`,
                top: `${coords.y}%`,
              }}
            >
              {/* Hero glow ring */}
              {isHero && (
                <div 
                  className="absolute inset-[-4px] rounded-full animate-glow-pulse"
                  style={{
                    background: `radial-gradient(circle, hsl(${theme.glow} / 0.6) 0%, transparent 70%)`,
                  }}
                />
              )}
              {/* Villain glow ring */}
              {isVillain && (
                <div 
                  className="absolute inset-[-4px] rounded-full animate-glow-pulse"
                  style={{
                    background: 'radial-gradient(circle, hsl(350 90% 55% / 0.5) 0%, transparent 70%)',
                  }}
                />
              )}
              <div
                className={cn(
                  'relative w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold transition-all',
                  isHero
                    ? 'bg-gradient-to-br from-primary to-primary/80 text-primary-foreground scale-110 ring-2 ring-white/30'
                    : isVillain
                      ? 'bg-gradient-to-br from-destructive to-destructive/80 text-destructive-foreground scale-105 ring-2 ring-destructive/30'
                      : 'bg-slate-800/90 text-slate-500 border border-slate-700/50'
                )}
                style={isHero ? {
                  boxShadow: `0 0 25px hsl(${theme.glow} / 0.7), 0 0 50px hsl(${theme.glow} / 0.3)`
                } : isVillain ? {
                  boxShadow: '0 0 20px hsl(350 90% 55% / 0.5)'
                } : undefined}
              >
                {pos}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Hero's cards */}
      <div className="flex justify-center gap-2 mt-4 animate-slide-up">
        <PokerCard card={spot.hand.card1} size="md" />
        <PokerCard card={spot.hand.card2} size="md" className="[animation-delay:50ms]" />
      </div>
      
      {/* Position label */}
      <div className="text-center mt-3">
        <p 
          className="font-bold text-base"
          style={{ 
            color: `hsl(${theme.glow})`,
            textShadow: `0 0 10px hsl(${theme.glow} / 0.5)`
          }}
        >
          Hero: {spot.heroPos}
        </p>
        <p className="text-muted-foreground text-xs">{positionDescriptions[spot.heroPos]}</p>
      </div>
    </div>
  );
};
