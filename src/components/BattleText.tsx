import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

interface BattleTextProps {
  handId: string;
  heroPos?: string;
  villainPos?: string;
  spotType?: string;
  stackBb?: number;
}

// Format open size: no trailing .0, preserve decimals
const formatOpenSize = (size: number): string => {
  return size % 1 === 0 ? `${size}` : `${size}`;
};

const BattleText = ({ handId, heroPos = 'BB', villainPos, spotType = 'OPEN', stackBb = 50 }: BattleTextProps) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // LOCKED copy variants - deterministic based on hand metadata
  const lines = useMemo(() => {
    // Ensure positions are uppercase
    const hero = heroPos.toUpperCase();
    const opener = villainPos?.toUpperCase();

    // Default open size (not tracked server-side yet)
    const defaultOpenSize = 2.5;
    const openSizeText = formatOpenSize(defaultOpenSize);

    // DEV LOG: Copy variant selection
    if (process.env.NODE_ENV === 'development') {
      console.log('[BattleText] Copy variant selection:', {
        handId,
        heroPos: hero,
        villainPos: opener,
        spotType,
        stackBb,
        hasOpener: !!opener,
      });
    }

    // Case 2 — Facing an open (DEFEND_VS_OPEN or CALL_VS_OPEN), 50BB
    const isFacingOpen = (spotType === 'DEFEND_VS_OPEN' || spotType === 'CALL_VS_OPEN') && opener;
    if (isFacingOpen && stackBb === 50) {
      const variant = [
        `YOU ARE ${hero}.`,
        `${opener} HAS OPENED TO ${openSizeText}BB`,
        "HOW DO YOU RESPOND?"
      ];
      if (process.env.NODE_ENV === 'development') {
        console.log('[BattleText] Selected: Case 2 (Facing open, 50BB)', variant);
      }
      return variant;
    }

    // Case 2b — Facing an open at 25BB
    if (isFacingOpen && stackBb === 25) {
      const variant = [
        `YOU ARE ${hero}.`,
        `${opener} HAS OPENED.`,
        "25BB STACK - YOUR MOVE?"
      ];
      if (process.env.NODE_ENV === 'development') {
        console.log('[BattleText] Selected: Case 2b (Facing open, 25BB)', variant);
      }
      return variant;
    }

    // Case 4 — No open, 15BB
    if ((spotType === 'SHOVE' || stackBb === 15) && !opener) {
      const variant = [
        `YOU ARE ${hero}.`,
        "ONLY 15BB LEFT",
        "DECIDE NOW!"
      ];
      if (process.env.NODE_ENV === 'development') {
        console.log('[BattleText] Selected: Case 4 (No open, 15BB)', variant);
      }
      return variant;
    }

    // Case 3 — No open, 25BB
    if (stackBb === 25 && !opener) {
      const variant = [
        `YOU ARE ${hero}.`,
        "YOU HOLD 25BB",
        "DO YOU STEP IN?"
      ];
      if (process.env.NODE_ENV === 'development') {
        console.log('[BattleText] Selected: Case 3 (No open, 25BB)', variant);
      }
      return variant;
    }

    // Case 1 — No open, 50BB (default/fallback)
    const variant = [
      `YOU ARE ${hero}.`,
      "YOU HAVE 50BB",
      "WHAT'S YOUR MOVE?"
    ];
    if (process.env.NODE_ENV === 'development') {
      console.log('[BattleText] Selected: Case 1 (No open, 50BB - default)', variant);
    }
    return variant;
  }, [handId, heroPos, villainPos, spotType, stackBb]);

  // Typewriter effect
  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      setIsComplete(true);
      return;
    }

    const currentLine = lines[currentLineIndex];

    if (currentCharIndex < currentLine.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1);
          return newLines;
        });
        setCurrentCharIndex(prev => prev + 1);
      }, 35); // Typewriter speed: 30-40ms per char

      return () => clearTimeout(timer);
    } else {
      // Move to next line
      const timer = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }, 180); // Line pause: 160-220ms

      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, currentCharIndex, lines]);

  // Reset when handId changes (triggers typing animation once per hand)
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[BattleText] Typing animation triggered for hand:', handId);
    }
    setDisplayedLines([]);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsComplete(false);
  }, [handId]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full"
    >
      {/* Outer border - subtle accent */}
      <div 
        className="rounded-lg p-[2px]"
        style={{
          background: 'linear-gradient(135deg, hsl(185 50% 50% / 0.4) 0%, hsl(270 40% 55% / 0.3) 100%)',
        }}
      >
        {/* Inner warm ivory box */}
        <div 
          className="rounded-md px-4 py-3 relative"
          style={{
            background: 'linear-gradient(180deg, #FBF9F1 0%, #F7F4EA 100%)',
            minHeight: '76px',
          }}
        >
          {/* Subtle inner shadow for depth */}
          <div 
            className="absolute inset-0 rounded-md pointer-events-none"
            style={{
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.04), inset 0 -1px 1px rgba(255,255,255,0.8)',
            }}
          />

          {/* Text content */}
          <div className="relative space-y-0.5 font-mono text-[13px] leading-relaxed">
            {lines.map((line, lineIndex) => (
              <div 
                key={lineIndex} 
                className="flex items-center"
                style={{ 
                  minHeight: '1.4em',
                }}
              >
                {/* Dialogue arrow for first line only */}
                {lineIndex === 0 && (
                  <motion.span 
                    className="mr-2 text-sm"
                    style={{ color: 'hsl(185 50% 40%)' }}
                    animate={!isComplete ? { opacity: [1, 0.5, 1] } : { opacity: 1 }}
                    transition={{ duration: 0.6, repeat: isComplete ? 0 : Infinity }}
                  >
                    ▶
                  </motion.span>
                )}
                {lineIndex !== 0 && <span className="mr-2 opacity-0 text-sm">▶</span>}
                
                <span 
                  className="tracking-wide"
                  style={{
                    color: lineIndex === 0 ? '#1a2744' : '#2d3a52',
                    fontWeight: lineIndex === 0 ? 600 : 400,
                  }}
                >
                  {displayedLines[lineIndex] || ''}
                  {/* Blinking cursor on current line */}
                  {lineIndex === currentLineIndex && currentCharIndex < line.length && (
                    <motion.span
                      className="inline-block w-[2px] h-[14px] ml-0.5 align-middle"
                      style={{ background: '#1a2744' }}
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.4, repeat: Infinity }}
                    />
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BattleText;
