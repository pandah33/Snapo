import { ServerSpot } from '@/lib/serverApi';
import { PokerCardServer } from './PokerCardServer';
import { CircleDot } from 'lucide-react';

interface PokerTableServerV2Props {
  spot: ServerSpot;
  tableTheme?: number;
  explanation?: string;
}

const POSITION_ORDER = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'];

export const PokerTableServerV2 = ({ spot, tableTheme = 0, explanation }: PokerTableServerV2Props) => {
  const { heroPos, villainPos, spotType, cards, handNotation, stackBb } = spot;

  const heroIndex = POSITION_ORDER.indexOf(heroPos);

  // Pastel synthwave themes - Bright & Playful
  const pastelThemes = [
    {
      surface: 'linear-gradient(135deg, hsl(230 30% 25%) 0%, hsl(220 25% 20%) 50%, hsl(230 30% 25%) 100%)',
      glow: 'hsl(185 65% 70%)', // Pastel cyan
      accent: 'hsl(270 50% 75%)', // Soft purple
      secondary: 'hsl(25 85% 72%)', // Muted orange
    },
    {
      surface: 'linear-gradient(135deg, hsl(235 28% 24%) 0%, hsl(225 26% 19%) 50%, hsl(235 28% 24%) 100%)',
      glow: 'hsl(270 50% 75%)', // Soft purple
      accent: 'hsl(185 65% 70%)', // Pastel cyan
      secondary: 'hsl(25 85% 72%)', // Muted orange
    },
    {
      surface: 'linear-gradient(135deg, hsl(225 27% 23%) 0%, hsl(215 24% 18%) 50%, hsl(225 27% 23%) 100%)',
      glow: 'hsl(25 85% 72%)', // Muted orange
      accent: 'hsl(185 65% 70%)', // Pastel cyan
      secondary: 'hsl(270 50% 75%)', // Soft purple
    },
    {
      surface: 'linear-gradient(135deg, hsl(232 29% 26%) 0%, hsl(222 27% 21%) 50%, hsl(232 29% 26%) 100%)',
      glow: 'hsl(185 65% 70%)', // Pastel cyan
      accent: 'hsl(25 85% 72%)', // Muted orange
      secondary: 'hsl(270 50% 75%)', // Soft purple
    },
  ];

  const theme = pastelThemes[tableTheme % pastelThemes.length];
  // Both DEFEND_VS_OPEN and CALL_VS_OPEN are spots where someone opened before
  const isDefendSpot = spotType === 'DEFEND_VS_OPEN' || spotType === 'CALL_VS_OPEN';
  const isShoveSpot = spotType === 'SHOVE';

  return (
    <div className="relative w-full max-w-[95vw] xs:max-w-[320px] sm:max-w-[380px] mx-auto">
      {/* Outer soft glow - slow pulse */}
      <div
        className="absolute inset-0 blur-2xl opacity-25 animate-pulse"
        style={{
          borderRadius: '50% / 40%',
          background: `radial-gradient(ellipse, ${theme.glow} 0%, transparent 60%)`,
          animationDuration: '4s',
        }}
      />

      {/* Table container */}
      <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
        {/* Rotating neon ring — tri-color brand gradient */}
        <div
          className="absolute inset-1 neon-rotate pointer-events-none"
          style={{
            borderRadius: '50% / 40%',
          }}
        >
          <div
            className="absolute -inset-px"
            style={{
              borderRadius: 'inherit',
              background: `conic-gradient(from var(--neon-angle, 0deg), transparent 0%, hsl(185 65% 70% / 0.5) 8%, hsl(270 50% 75% / 0.4) 16%, transparent 24%, transparent 76%, hsl(25 85% 72% / 0.3) 84%, hsl(185 65% 70% / 0.4) 92%, transparent 100%)`,
              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
              WebkitMaskComposite: 'xor',
              padding: '2px',
              opacity: 0.45,
            }}
          />
        </div>

        {/* Table surface */}
        <div
          className="absolute inset-2"
          style={{
            borderRadius: '50% / 40%',
            background: theme.surface,
            border: `2px solid ${theme.glow}`,
            boxShadow: `
              inset 0 0 30px rgba(0,0,0,0.5),
              0 0 15px ${theme.glow}30,
              0 0 30px ${theme.glow}15
            `,
          }}
        >
          {/* Inner gradient overlay */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              borderRadius: '50% / 40%',
              background: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            }}
          />

          {/* Soft grid lines for retro feel */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              borderRadius: '50% / 40%',
              backgroundImage: `
                linear-gradient(0deg, ${theme.glow} 1px, transparent 1px),
                linear-gradient(90deg, ${theme.glow} 1px, transparent 1px)
              `,
              backgroundSize: '25px 25px',
            }}
          />

          {/* Position markers */}
          {POSITION_ORDER.map((pos, i) => {
            const relativeIndex = (i - heroIndex + 6) % 6;
            const angle = 90 + (relativeIndex * 60);
            const rad = (angle * Math.PI) / 180;

            const radiusX = 44;
            const radiusY = 38;
            const x = 50 + radiusX * Math.cos(rad);
            const y = 50 + radiusY * Math.sin(rad);

            const isHero = pos === heroPos;
            const isVillain = pos === villainPos;

            return (
              <div
                key={pos}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              >
                {/* TO ACT indicator for hero */}
                {isHero && (
                  <div 
                    className="absolute -top-6 left-1/2 -translate-x-1/2 font-arcade text-[5px] uppercase tracking-wider whitespace-nowrap animate-pulse"
                    style={{ 
                      color: theme.accent,
                      textShadow: `0 0 8px ${theme.accent}, 0 0 16px ${theme.accent}60`,
                      animationDuration: '1.5s',
                    }}
                  >
                    TO ACT
                  </div>
                )}

                {/* Seat marker - Liquid glass style */}
                <div
                  className="relative flex items-center justify-center w-9 h-9 rounded-full font-arcade text-[7px] uppercase"
                  style={{
                    background: isHero
                      ? 'linear-gradient(180deg, hsl(185 65% 70% / 0.14) 0%, hsl(185 65% 70% / 0.06) 100%)'
                      : isVillain
                        ? 'linear-gradient(180deg, hsl(0 60% 65% / 0.12) 0%, hsl(0 60% 65% / 0.04) 100%)'
                        : 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: isHero
                      ? '2px solid hsl(185 65% 70% / 0.5)'
                      : isVillain
                        ? '1.5px solid hsl(0 60% 65% / 0.3)'
                        : '1px solid rgba(255,255,255,0.1)',
                    color: isHero
                      ? 'hsl(185 65% 70%)'
                      : isVillain
                        ? 'hsl(0 60% 65% / 0.6)'
                        : 'rgba(255,255,255,0.4)',
                    boxShadow: isHero
                      ? '0 0 18px hsl(185 65% 70% / 0.3), 0 4px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.1)'
                      : isVillain
                        ? '0 0 10px hsl(0 60% 65% / 0.2), inset 0 1px 0 rgba(255,255,255,0.08)'
                        : 'inset 0 1px 0 rgba(255,255,255,0.06)',
                  }}
                >
                  {pos}
                  
                  {/* Hero pulsing outer ring */}
                  {isHero && (
                    <>
                      <div 
                        className="absolute -inset-1 rounded-full animate-ping opacity-30"
                        style={{
                          border: `2px solid ${theme.accent}`,
                          animationDuration: '2s',
                        }}
                      />
                      <div 
                        className="absolute inset-0 rounded-full animate-pulse"
                        style={{
                          border: `1px solid ${theme.accent}60`,
                          animationDuration: '1.5s',
                        }}
                      />
                    </>
                  )}
                </div>

                {/* Villain OPEN label */}
                {isVillain && isDefendSpot && (
                  <div 
                    className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[8px] font-bold uppercase tracking-widest whitespace-nowrap px-1.5 py-0.5 rounded"
                    style={{ 
                      color: 'rgb(248,113,113)',
                      background: 'rgba(239,68,68,0.15)',
                      border: '1px solid rgba(239,68,68,0.3)',
                    }}
                  >
                    OPEN
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Hero cards section */}
      <div className="relative flex flex-col items-center mt-3">
        <div className="flex items-center justify-center">
          <div 
            className="relative z-10"
            style={{ transform: 'rotate(-10deg) translateY(2px)' }}
          >
            <PokerCardServer card={cards.card1} size="md" glow />
          </div>
          <div 
            className="relative z-20"
            style={{ marginLeft: '-30px', transform: 'rotate(10deg) translateY(-2px)' }}
          >
            <PokerCardServer card={cards.card2} size="md" glow />
          </div>
        </div>
        
        {/* Hand notation */}
        <div 
          className="mt-2 font-arcade text-[10px] uppercase"
          style={{ 
            color: theme.accent,
            textShadow: `0 0 10px ${theme.accent}60`,
          }}
        >
          {handNotation}
        </div>
      </div>

      {/* Explanation area */}
      {explanation && (
        <div 
          className="mt-4 px-4 py-3 rounded-lg"
          style={{
            background: 'rgba(0,0,0,0.4)',
            border: `1px solid ${theme.glow}30`,
          }}
        >
          <div 
            className="text-xs uppercase tracking-wider mb-1"
            style={{ color: theme.accent }}
          >
            Explanation
          </div>
          <div className="text-sm text-slate-200 leading-relaxed">
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};
