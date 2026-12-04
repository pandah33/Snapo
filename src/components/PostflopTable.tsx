import { PokerCardServer } from './PokerCardServer';
import type { PostflopDrill } from '@/lib/postflopDrills';

interface PostflopTableProps {
  drill: PostflopDrill;
  tableTheme?: number;
}

const POSITION_ORDER = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'];

export const PostflopTable = ({ drill, tableTheme = 0 }: PostflopTableProps) => {
  const { heroPos, villainPos, heroCards, boardCards } = drill;

  const heroIndex = POSITION_ORDER.indexOf(heroPos);

  // Pastel synthwave themes - matching PokerTableServerV2
  const pastelThemes = [
    {
      surface: 'linear-gradient(135deg, hsl(230 30% 25%) 0%, hsl(220 25% 20%) 50%, hsl(230 30% 25%) 100%)',
      glow: 'hsl(185 65% 70%)',
      accent: 'hsl(270 50% 75%)',
      secondary: 'hsl(25 85% 72%)',
    },
    {
      surface: 'linear-gradient(135deg, hsl(235 28% 24%) 0%, hsl(225 26% 19%) 50%, hsl(235 28% 24%) 100%)',
      glow: 'hsl(270 50% 75%)',
      accent: 'hsl(185 65% 70%)',
      secondary: 'hsl(25 85% 72%)',
    },
    {
      surface: 'linear-gradient(135deg, hsl(225 27% 23%) 0%, hsl(215 24% 18%) 50%, hsl(225 27% 23%) 100%)',
      glow: 'hsl(25 85% 72%)',
      accent: 'hsl(185 65% 70%)',
      secondary: 'hsl(270 50% 75%)',
    },
    {
      surface: 'linear-gradient(135deg, hsl(232 29% 26%) 0%, hsl(222 27% 21%) 50%, hsl(232 29% 26%) 100%)',
      glow: 'hsl(185 65% 70%)',
      accent: 'hsl(25 85% 72%)',
      secondary: 'hsl(270 50% 75%)',
    },
  ];

  const theme = pastelThemes[tableTheme % pastelThemes.length];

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
        {/* Rotating soft border glow */}
        <div
          className="absolute inset-1 blur-md opacity-40 neon-rotate"
          style={{
            borderRadius: '50% / 40%',
            background: `conic-gradient(from var(--neon-angle, 0deg), ${theme.glow}, ${theme.accent}, ${theme.secondary}, ${theme.glow})`,
          }}
        />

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

          {/* Board cards in center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-1.5">
            {boardCards.map((card, i) => (
              <PokerCardServer key={i} card={card} size="sm" glow />
            ))}
          </div>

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

                {/* Seat marker - HUD style */}
                <div
                  className="relative flex items-center justify-center w-9 h-9 rounded-full font-arcade text-[7px] uppercase"
                  style={{
                    background: isHero
                      ? `linear-gradient(135deg, ${theme.accent}50, ${theme.accent}30)`
                      : isVillain
                        ? 'linear-gradient(135deg, rgba(239,68,68,0.3), rgba(239,68,68,0.1))'
                        : 'rgba(255,255,255,0.05)',
                    border: isHero
                      ? `3px solid ${theme.accent}`
                      : isVillain
                        ? '2px solid rgba(239,68,68,0.6)'
                        : '1px solid rgba(255,255,255,0.15)',
                    color: isHero
                      ? '#fff'
                      : isVillain
                        ? 'rgb(252,165,165)'
                        : 'rgba(255,255,255,0.5)',
                    boxShadow: isHero
                      ? `0 0 20px ${theme.accent}80, 0 0 40px ${theme.accent}40, inset 0 0 15px ${theme.accent}30`
                      : isVillain
                        ? '0 0 12px rgba(239,68,68,0.4)'
                        : 'none',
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

                {/* Villain CHECKED label */}
                {isVillain && (
                  <div
                    className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[8px] font-bold uppercase tracking-widest whitespace-nowrap px-1.5 py-0.5 rounded"
                    style={{
                      color: 'rgb(248,113,113)',
                      background: 'rgba(239,68,68,0.15)',
                      border: '1px solid rgba(239,68,68,0.3)',
                    }}
                  >
                    {drill.heroPos === 'BB' ? 'BET' : 'CHECK'}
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
            <PokerCardServer card={heroCards[0]} size="md" glow />
          </div>
          <div
            className="relative z-20"
            style={{ marginLeft: '-30px', transform: 'rotate(10deg) translateY(-2px)' }}
          >
            <PokerCardServer card={heroCards[1]} size="md" glow />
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
          {formatHandNotation(heroCards)}
        </div>
      </div>
    </div>
  );
};

/** Format hole cards to notation (e.g., "AKs", "QQ", "JTo") */
function formatHandNotation(cards: [string, string]): string {
  const rank1 = cards[0][0];
  const rank2 = cards[1][0];
  const suit1 = cards[0][1];
  const suit2 = cards[1][1];

  const rankOrder = 'AKQJT98765432';
  const idx1 = rankOrder.indexOf(rank1);
  const idx2 = rankOrder.indexOf(rank2);

  const [high, low] = idx1 <= idx2 ? [rank1, rank2] : [rank2, rank1];
  const suited = suit1 === suit2;

  if (rank1 === rank2) {
    return `${rank1}${rank2}`;
  }

  return `${high}${low}${suited ? 's' : 'o'}`;
}
