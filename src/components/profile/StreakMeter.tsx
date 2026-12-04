import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StreakChip from './StreakChip';

interface StreakMeterProps {
  current: number;
  target: number;
  streak: number;
  isComplete?: boolean;
}

/**
 * Streak Meter Component - BIG, SHINY & ALIVE
 * 
 * A prominent horizontal progress bar showing daily hand completion.
 * - LARGE capsule shape (28px height)
 * - Vibrant animated gradient fill (cyan → purple → orange)
 * - Glossy glass effect with shine
 * - Power core with glow at leading edge
 * - Completion celebration before streak emblem
 */
const StreakMeter = ({ current, target, streak, isComplete = false }: StreakMeterProps) => {
  const progress = Math.min((current / target) * 100, 100);
  const [showComplete, setShowComplete] = useState(false);
  const [completionPulse, setCompletionPulse] = useState(false);
  const prevProgressRef = useRef(progress);
  const [isCharging, setIsCharging] = useState(false);

  // Track completion celebration
  useEffect(() => {
    if (isComplete && !showComplete) {
      setCompletionPulse(true);
      setTimeout(() => {
        setShowComplete(true);
        setCompletionPulse(false);
      }, 800);
    }
  }, [isComplete, showComplete]);

  // Trigger charging animation on progress change
  useEffect(() => {
    if (prevProgressRef.current !== progress && progress > 0) {
      setIsCharging(true);
      const timer = setTimeout(() => setIsCharging(false), 500);
      prevProgressRef.current = progress;
      return () => clearTimeout(timer);
    }
    prevProgressRef.current = progress;
  }, [progress]);

  return (
    <div className="w-full px-4">
      <AnimatePresence mode="wait">
        {showComplete ? (
          // Completion state - shows streak chip emblem
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center gap-3 py-3"
          >
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <StreakChip streak={streak} size="xl" />
              </motion.div>
              <span className="text-xl font-bold text-foreground">{streak}</span>
            </div>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="text-sm text-muted-foreground font-medium"
            >
              Daily set complete
            </motion.span>
          </motion.div>
        ) : (
          // Progress meter state - BIG, SHINY & ALIVE
          <motion.div
            key="meter"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="space-y-1"
          >
            {/* LARGE capsule meter container - 28px height */}
            <div 
              className="relative h-7 rounded-full overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, rgba(30,30,40,0.9) 0%, rgba(20,20,30,0.95) 100%)',
                boxShadow: `
                  inset 0 2px 6px rgba(0,0,0,0.5),
                  inset 0 -1px 3px rgba(255,255,255,0.05),
                  0 2px 8px rgba(0,0,0,0.3),
                  0 0 20px rgba(120,80,200,0.15)
                `,
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {/* Animated gradient fill bar */}
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full overflow-hidden"
                initial={{ width: `${prevProgressRef.current}%` }}
                animate={{ 
                  width: `${progress}%`,
                }}
                transition={{ 
                  duration: 0.4, 
                  ease: [0.34, 1.56, 0.64, 1], // Overshoot
                }}
              >
                {/* Base vibrant gradient */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, #4FD1C5 0%, #9F7AEA 40%, #ED8936 100%)',
                  }}
                />

                {/* Animated shimmer overlay */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    backgroundPosition: ['200% 0%', '-200% 0%'],
                  }}
                  transition={{
                    duration: 3,
                    ease: 'linear',
                    repeat: Infinity,
                  }}
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                    backgroundSize: '50% 100%',
                  }}
                />

                {/* Top glossy shine - glass effect */}
                <div 
                  className="absolute inset-x-0 top-0 h-3 rounded-t-full"
                  style={{
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.15) 40%, transparent 100%)',
                  }}
                />

                {/* Bottom subtle reflection */}
                <div 
                  className="absolute inset-x-0 bottom-0 h-2"
                  style={{
                    background: 'linear-gradient(0deg, rgba(255,255,255,0.1) 0%, transparent 100%)',
                  }}
                />

                {/* Power core glow at leading edge */}
                <motion.div
                  className="absolute right-0 top-1/2 w-8 h-8 -translate-y-1/2 translate-x-1/2"
                  animate={{
                    opacity: isCharging ? [0.7, 1, 0.7] : [0.5, 0.7, 0.5],
                    scale: isCharging ? [1, 1.4, 1] : [1, 1.1, 1],
                  }}
                  transition={{
                    duration: isCharging ? 0.4 : 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(159,122,234,0.8) 30%, rgba(79,209,197,0.4) 60%, transparent 100%)',
                    filter: 'blur(2px)',
                  }}
                />

                {/* Inner power core - bright center */}
                <motion.div
                  className="absolute right-0 top-1/2 w-3 h-3 -translate-y-1/2 translate-x-1/2 rounded-full"
                  animate={{
                    scale: isCharging ? [1, 1.5, 1] : 1,
                    boxShadow: isCharging 
                      ? [
                          '0 0 10px 4px rgba(255,255,255,0.8), 0 0 20px 8px rgba(159,122,234,0.6)',
                          '0 0 20px 8px rgba(255,255,255,1), 0 0 40px 16px rgba(159,122,234,0.8)',
                          '0 0 10px 4px rgba(255,255,255,0.8), 0 0 20px 8px rgba(159,122,234,0.6)',
                        ]
                      : '0 0 8px 3px rgba(255,255,255,0.6), 0 0 16px 6px rgba(159,122,234,0.4)',
                  }}
                  transition={{
                    duration: isCharging ? 0.4 : 1.5,
                    repeat: isCharging ? 0 : Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    background: 'white',
                  }}
                />
              </motion.div>

              {/* Completion pulse overlay */}
              {completionPulse && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: [0, 0.9, 0],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  style={{
                    background: 'linear-gradient(90deg, #4FD1C5 0%, #9F7AEA 50%, #ED8936 100%)',
                    boxShadow: '0 0 30px 10px rgba(159,122,234,0.5)',
                  }}
                />
              )}

              {/* Minimal centered text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span 
                  className="text-sm font-bold tracking-wider"
                  style={{
                    color: progress > 35 ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.7)',
                    textShadow: progress > 35 
                      ? '0 1px 3px rgba(0,0,0,0.5), 0 0 10px rgba(159,122,234,0.3)' 
                      : '0 1px 2px rgba(0,0,0,0.5)',
                  }}
                >
                  {current} / {target}
                </span>
              </div>

              {/* Outer glow effect */}
              <div 
                className="absolute -inset-1 rounded-full pointer-events-none -z-10"
                style={{
                  background: `linear-gradient(90deg, 
                    rgba(79,209,197,${0.15 * (progress / 100)}) 0%, 
                    rgba(159,122,234,${0.2 * (progress / 100)}) 50%, 
                    rgba(237,137,54,${0.15 * (progress / 100)}) 100%
                  )`,
                  filter: 'blur(8px)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StreakMeter;