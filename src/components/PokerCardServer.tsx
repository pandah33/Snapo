import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface PokerCardServerProps {
  card: string; // Format: "Ah" (Ace of hearts), "Ks" (King of spades), etc.
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  glow?: boolean;
}

// Map single-char suits to symbols
const suitMap: Record<string, string> = {
  'h': '♥',
  'd': '♦',
  'c': '♣',
  's': '♠',
};

// High contrast colors for readability
const suitColors: Record<string, { text: string; fill: string }> = {
  's': { text: 'text-slate-800', fill: '#1e293b' },
  'c': { text: 'text-slate-800', fill: '#1e293b' },
  'h': { text: 'text-red-600', fill: '#dc2626' },
  'd': { text: 'text-red-600', fill: '#dc2626' },
};

const sizeConfig = {
  sm: {
    card: 'w-12 h-[68px]',
    cornerRank: 'text-xs',
    cornerSuit: 'text-[10px]',
    centerSuit: 'text-2xl',
    cornerPadding: 'p-1',
    radius: 'rounded-md',
  },
  md: {
    card: 'w-16 h-[88px]',
    cornerRank: 'text-sm',
    cornerSuit: 'text-xs',
    centerSuit: 'text-3xl',
    cornerPadding: 'p-1.5',
    radius: 'rounded-lg',
  },
  lg: {
    card: 'w-20 h-28',
    cornerRank: 'text-lg',
    cornerSuit: 'text-sm',
    centerSuit: 'text-5xl',
    cornerPadding: 'p-2',
    radius: 'rounded-xl',
  },
};

export const PokerCardServer = forwardRef<HTMLDivElement, PokerCardServerProps>(
  ({ card, size = 'md', className, glow = false }, ref) => {
    const rank = card[0];
    const suitChar = card[1];
    const suitSymbol = suitMap[suitChar] || suitChar;
    const colors = suitColors[suitChar] || suitColors['s'];
    const config = sizeConfig[size];
    
    return (
      <div
        ref={ref}
        className={cn(
          'relative flex flex-col',
          config.card,
          config.radius,
          className
        )}
        style={{
          // Premium ivory/off-white card background with subtle texture
          background: 'linear-gradient(145deg, #fefdfb 0%, #f8f6f1 50%, #f0ede6 100%)',
          // Strong shadow for depth + subtle border highlight
          boxShadow: glow
            ? `
                0 2px 4px rgba(0,0,0,0.1),
                0 8px 24px rgba(0,0,0,0.25),
                0 16px 48px rgba(0,0,0,0.15),
                inset 0 1px 0 rgba(255,255,255,0.9),
                0 0 20px hsl(185 65% 70% / 0.3),
                0 0 40px hsl(185 65% 70% / 0.15)
              `
            : `
                0 2px 4px rgba(0,0,0,0.1),
                0 8px 24px rgba(0,0,0,0.25),
                0 16px 48px rgba(0,0,0,0.15),
                inset 0 1px 0 rgba(255,255,255,0.9)
              `,
          border: '1px solid rgba(0,0,0,0.08)',
        }}
      >
        {/* Top gloss/highlight effect */}
        <div 
          className="absolute inset-x-0 top-0 h-1/3 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)',
            borderRadius: 'inherit',
          }}
        />

        {/* Top-left corner: Rank + Suit */}
        <div className={cn('absolute top-0 left-0 flex flex-col items-center leading-none', config.cornerPadding, colors.text)}>
          <span className={cn('font-black', config.cornerRank)} style={{ lineHeight: 1 }}>
            {rank}
          </span>
          <span className={cn('leading-none', config.cornerSuit)}>
            {suitSymbol}
          </span>
        </div>

        {/* Bottom-right corner: Mirrored Rank + Suit */}
        <div 
          className={cn('absolute bottom-0 right-0 flex flex-col items-center leading-none rotate-180', config.cornerPadding, colors.text)}
        >
          <span className={cn('font-black', config.cornerRank)} style={{ lineHeight: 1 }}>
            {rank}
          </span>
          <span className={cn('leading-none', config.cornerSuit)}>
            {suitSymbol}
          </span>
        </div>

        {/* Center decorative suit symbol */}
        <div className="flex-1 flex items-center justify-center">
          <span 
            className={cn('opacity-90', config.centerSuit)}
            style={{ 
              color: colors.fill,
              filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.1))',
            }}
          >
            {suitSymbol}
          </span>
        </div>
      </div>
    );
  }
);

PokerCardServer.displayName = 'PokerCardServer';