import { forwardRef } from 'react';
import { Card as PokerCardType, Suit } from '@/lib/pokerRanges';
import { cn } from '@/lib/utils';

interface PokerCardProps {
  card: PokerCardType;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const suitSymbols: Record<Suit, string> = {
  '♠': '♠',
  '♣': '♣',
  '♥': '♥',
  '♦': '♦',
};

const suitColors: Record<Suit, string> = {
  '♠': 'text-slate-900',
  '♣': 'text-slate-900',
  '♥': 'text-rose-600',
  '♦': 'text-rose-600',
};

const sizeClasses = {
  sm: 'w-10 h-14',
  md: 'w-14 h-20',
  lg: 'w-16 h-22',
};

const rankSizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

const centerSuitSizes = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-3xl',
};

export const PokerCard = forwardRef<HTMLDivElement, PokerCardProps>(
  ({ card, size = 'md', className }, ref) => {
    const color = suitColors[card.suit];
    
    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-lg flex flex-col items-center justify-center',
          'bg-gradient-to-br from-white via-slate-50 to-slate-100',
          'shadow-[0_4px_12px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.1)]',
          sizeClasses[size],
          className
        )}
      >
        {/* Rank + Suit combined */}
        <div className={cn('flex flex-col items-center gap-0.5', color)}>
          <span className={cn('font-black leading-none', rankSizes[size])}>
            {card.rank}
          </span>
          <span className={cn('leading-none', centerSuitSizes[size])}>
            {suitSymbols[card.suit]}
          </span>
        </div>
      </div>
    );
  }
);

PokerCard.displayName = 'PokerCard';
