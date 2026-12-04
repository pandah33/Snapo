interface HandMetaPillsProps {
  position: string;
  handNotation: string;
  stackBb: number;
}

/**
 * HandMetaPills — Liquid Glass Pill Chips
 *
 * Shows hand context as small glass pills:
 * - Position (cyan)
 * - Hand notation (purple)
 * - Stack depth (muted)
 */
export const HandMetaPills = ({ position, handNotation, stackBb }: HandMetaPillsProps) => {
  const pills = [
    {
      label: position,
      bg: 'hsl(185 65% 70% / 0.12)',
      color: 'hsl(185 65% 70%)',
      border: 'hsl(185 65% 70% / 0.22)',
      shadow: '0 2px 10px hsl(185 65% 70% / 0.08), inset 0 1px 0 rgba(255,255,255,0.08)',
    },
    {
      label: handNotation,
      bg: 'hsl(270 50% 75% / 0.12)',
      color: 'hsl(270 50% 75%)',
      border: 'hsl(270 50% 75% / 0.2)',
      shadow: '0 2px 10px hsl(270 50% 75% / 0.06), inset 0 1px 0 rgba(255,255,255,0.08)',
    },
    {
      label: `${stackBb}bb`,
      bg: 'rgba(255,255,255,0.06)',
      color: 'hsl(220 10% 60%)',
      border: 'rgba(255,255,255,0.18)',
      shadow: '0 2px 10px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.06)',
    },
  ];

  return (
    <div className="flex items-center justify-center gap-2">
      {pills.map((pill) => (
        <span
          key={pill.label}
          className="relative overflow-hidden text-[0.62rem] font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full"
          style={{
            background: pill.bg,
            color: pill.color,
            border: `1px solid ${pill.border}`,
            boxShadow: pill.shadow,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          {/* Top refraction highlight */}
          <span
            className="absolute top-0 left-[15%] right-[15%] h-[1.5px] rounded-full pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)' }}
          />
          {/* Inner light gradient */}
          <span
            className="absolute top-0 left-0 right-0 h-[55%] rounded-t-full pointer-events-none"
            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)' }}
          />
          <span className="relative z-10">{pill.label}</span>
        </span>
      ))}
    </div>
  );
};
