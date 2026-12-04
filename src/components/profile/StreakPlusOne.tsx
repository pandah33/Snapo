import { motion, AnimatePresence } from 'framer-motion';
import StreakChip from './StreakChip';

interface StreakPlusOneProps {
  show: boolean;
  streak: number;
}

/**
 * StreakPlusOne - Brief +1 feedback animation shown on daily completion
 * 
 * Animation:
 * - Chip scales 1 → 1.1 → 1
 * - "STREAK +1" label appears briefly
 * - Duration: ~350ms
 */
const StreakPlusOne = ({ show, streak }: StreakPlusOneProps) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <motion.div
            className="flex flex-col items-center gap-3"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {/* Animated chip */}
            <StreakChip streak={streak} size="xl" showAnimation={true} />
            
            {/* +1 label */}
            <motion.div
              className="px-4 py-1.5 rounded-full bg-card/90 border border-primary/30 backdrop-blur-sm"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.25 }}
            >
              <span className="text-sm font-bold tracking-wider text-primary">
                STREAK +1
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StreakPlusOne;
