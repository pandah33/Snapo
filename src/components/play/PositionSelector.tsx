import { cn } from '@/lib/utils';

export type HeroPosition = 'UTG' | 'HJ' | 'CO' | 'BTN' | 'SB' | 'BB';

const POSITIONS: HeroPosition[] = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'];

interface PositionSelectorProps {
  selected: HeroPosition;
  onChange: (position: HeroPosition) => void;
  disabled?: boolean;
}

export function PositionSelector({ selected, onChange, disabled }: PositionSelectorProps) {
  return (
    <div className="flex justify-center py-2">
      <div className="inline-flex rounded-lg bg-muted/50 p-0.5 gap-0.5">
        {POSITIONS.map((pos) => (
          <button
            key={pos}
            onClick={() => onChange(pos)}
            disabled={disabled}
            className={cn(
              'px-3 py-1.5 rounded-md text-xs font-semibold transition-all',
              selected === pos
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {pos}
          </button>
        ))}
      </div>
    </div>
  );
}
