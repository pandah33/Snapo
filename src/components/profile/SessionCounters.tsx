import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface SessionCountersProps {
  handsPlayed: number;
  handsTarget: number;
  correctCount: number;
  /** Phase breakdown */
  preflopDone?: number;
  preflopTotal?: number;
  postflopDone?: number;
  postflopTotal?: number;
  /** Which phase is active right now */
  currentPhase?: 'preflop' | 'postflop';
}

/**
 * Session Progress Bar — Liquid Glass
 *
 * Thin gradient bar (cyan→purple→orange) with glowing dot at leading edge.
 * Phase labels below: "PREFLOP X/8" + "POSTFLOP X/2"
 * Wrapped in a glass container.
 */
const SessionCounters = ({
  handsPlayed,
  handsTarget,
  correctCount,
  preflopDone = 0,
  preflopTotal = 8,
  postflopDone = 0,
  postflopTotal = 2,
  currentPhase = 'preflop',
}: SessionCountersProps) => {
  const progress = Math.min((handsPlayed / handsTarget) * 100, 100);

  // Track previous value for pulse animation
  const prevHandsRef = useRef(handsPlayed);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (handsPlayed > prevHandsRef.current) {
      setPulse(true);
      setTimeout(() => setPulse(false), 300);
    }
    prevHandsRef.current = handsPlayed;
  }, [handsPlayed]);

  return (
    <div className="w-full max-w-md mx-auto px-2">
      <div
        className="glass rounded-2xl px-4 py-3"
      >
        {/* Progress track */}
        <div
          className="relative h-[5px] rounded-full mb-2 overflow-visible"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          {/* Gradient fill */}
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              background: 'linear-gradient(90deg, hsl(185 65% 70%) 0%, hsl(270 50% 75%) 70%, hsl(25 85% 72%) 100%)',
              boxShadow: '0 0 10px hsl(185 65% 70% / 0.3), 0 0 20px hsl(270 50% 75% / 0.1)',
            }}
          >
            {/* Glowing white dot at leading edge */}
            <div
              className="absolute right-[-4px] top-1/2"
              style={{
                width: '11px',
                height: '11px',
                borderRadius: '50%',
                background: '#fff',
                boxShadow: '0 0 6px hsl(185 65% 70%), 0 0 14px hsl(185 65% 70% / 0.3)',
                animation: 'glow-pulse 1.8s ease-in-out infinite',
              }}
            />
          </motion.div>
        </div>

        {/* Phase labels */}
        <div className="flex justify-between">
          <span
            className="text-[0.58rem] font-semibold uppercase tracking-wider"
            style={{
              color: currentPhase === 'preflop'
                ? 'hsl(185 65% 70%)'
                : 'hsl(220 10% 60% / 0.5)',
              textShadow: currentPhase === 'preflop'
                ? '0 0 8px hsl(185 65% 70% / 0.3)'
                : 'none',
            }}
          >
            Preflop {preflopDone}/{preflopTotal}
          </span>
          <span
            className="text-[0.58rem] font-semibold uppercase tracking-wider"
            style={{
              color: currentPhase === 'postflop'
                ? 'hsl(185 65% 70%)'
                : 'hsl(220 10% 60% / 0.5)',
              textShadow: currentPhase === 'postflop'
                ? '0 0 8px hsl(185 65% 70% / 0.3)'
                : 'none',
            }}
          >
            Postflop {postflopDone}/{postflopTotal}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SessionCounters;
