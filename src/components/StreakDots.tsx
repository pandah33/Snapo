import { motion } from 'framer-motion';

interface StreakDotsProps {
  /** Past hand results in order */
  results: ('ok' | 'miss')[];
  /** Which hand we're currently on (0-indexed) */
  currentIndex: number;
  /** Total hands in the session */
  total: number;
}

/**
 * StreakDots — Liquid Glass
 *
 * Shows per-hand results as colored dots in a glass pill:
 * - ok = correct (cyan, glowing)
 * - miss = incorrect (red, dim)
 * - now = current hand (cyan, pulsing)
 * - pending = not yet answered (gray)
 */
export const StreakDots = ({ results, currentIndex, total }: StreakDotsProps) => {
  const correctCount = results.filter(r => r === 'ok').length;
  const answeredCount = results.length;

  return (
    <div className="flex items-center justify-center">
      <div
        className="glass-strong flex items-center gap-2.5 px-4 py-2.5 rounded-full"
      >
        {/* Dots */}
        <div className="flex gap-[5px]">
          {Array.from({ length: total }, (_, i) => {
            let dotType: 'ok' | 'miss' | 'now' | 'pending';

            if (i < results.length) {
              dotType = results[i];
            } else if (i === currentIndex) {
              dotType = 'now';
            } else {
              dotType = 'pending';
            }

            return (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: i * 0.03,
                  type: 'spring',
                  stiffness: 500,
                  damping: 25,
                }}
                className="rounded-full"
                style={{
                  width: '9px',
                  height: '9px',
                  background:
                    dotType === 'ok'
                      ? 'hsl(185 65% 70%)'
                      : dotType === 'miss'
                        ? 'hsl(0 60% 65% / 0.45)'
                        : dotType === 'now'
                          ? 'hsl(185 65% 70%)'
                          : 'hsl(220 15% 30% / 0.5)',
                  boxShadow:
                    dotType === 'ok'
                      ? '0 0 6px hsl(185 65% 70% / 0.3)'
                      : dotType === 'miss'
                        ? '0 0 4px hsl(0 60% 65% / 0.2)'
                        : dotType === 'now'
                          ? '0 0 10px hsl(185 65% 70% / 0.5)'
                          : 'none',
                  animation: dotType === 'now' ? 'dot-beat 1.5s ease-in-out infinite' : 'none',
                }}
              />
            );
          })}
        </div>

        {/* Label */}
        <span
          className="text-[0.62rem] font-medium"
          style={{ color: 'hsl(220 10% 60% / 0.5)' }}
        >
          <strong
            className="font-semibold"
            style={{
              color: 'hsl(185 65% 70%)',
              textShadow: '0 0 6px hsl(185 65% 70% / 0.3)',
            }}
          >
            {correctCount}
          </strong>
          /{answeredCount} correct
        </span>
      </div>
    </div>
  );
};
