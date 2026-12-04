import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface DifficultyCardProps {
  title: string;
  icon: LucideIcon;
  isSelected: boolean;
  onClick: () => void;
  variant: 'classic' | 'hard';
}

export function DifficultyCard({ 
  title, 
  icon: Icon, 
  isSelected, 
  onClick, 
  variant 
}: DifficultyCardProps) {
  const isHard = variant === 'hard';
  
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "relative p-8 rounded-3xl border-2 transition-all duration-500 overflow-hidden group min-h-[180px]",
        isSelected
          ? isHard 
            ? "border-neon-pink shadow-2xl shadow-neon-pink/40"
            : "border-primary shadow-2xl shadow-primary/40"
          : isHard
            ? "border-neon-pink/50 shadow-lg shadow-neon-pink/20 hover:border-neon-pink/80 hover:shadow-neon-pink/30"
            : "border-border/40 hover:border-primary/50"
      )}
    >
      {/* Animated gradient background */}
      <div className={cn(
        "absolute inset-0 transition-opacity duration-500",
        isSelected ? "opacity-100" : "opacity-30 group-hover:opacity-60"
      )}>
        <div className={cn(
          "absolute inset-0",
          isHard 
            ? "bg-gradient-to-br from-neon-pink/30 via-neon-purple/25 to-primary/20"
            : "bg-gradient-to-br from-primary/25 via-success/15 to-gold/10"
        )} />
        
        {/* Extra color layer */}
        <div className={cn(
          "absolute inset-0 mix-blend-overlay",
          isHard
            ? "bg-gradient-to-tl from-orange-500/20 via-transparent to-violet-500/20"
            : "bg-gradient-to-tl from-emerald-400/15 via-transparent to-cyan-400/15"
        )} />
      </div>

      {/* Animated shimmer effect - both cards get it now */}
      <div className={cn(
        "absolute inset-0 overflow-hidden transition-opacity duration-300",
        isSelected ? "opacity-100" : isHard ? "opacity-40" : "opacity-0 group-hover:opacity-70"
      )}>
        <div className={cn(
          "absolute -inset-full animate-[shimmer-fast_2s_ease-in-out_infinite] skew-x-12",
          isHard
            ? "bg-gradient-to-r from-transparent via-neon-pink/30 to-transparent"
            : "bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        )} />
      </div>

      {/* Hard mode always-on effects */}
      {isHard && !isSelected && (
        <>
          {/* Pulsing outer glow */}
          <motion.div 
            animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -inset-1 rounded-3xl blur-xl -z-10 bg-gradient-to-r from-neon-pink/30 via-neon-purple/20 to-orange-500/25"
          />
          {/* Animated border glow */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 bg-gradient-conic from-neon-pink/40 via-transparent via-neon-purple/30 via-transparent to-neon-pink/40 blur-sm"
            />
          </div>
          {/* Floating dots */}
          <motion.div 
            animate={{ y: [-3, 3, -3], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute top-3 right-3 w-2 h-2 rounded-full bg-neon-pink/70 shadow-lg shadow-neon-pink/50"
          />
          <motion.div 
            animate={{ y: [2, -2, 2], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full bg-orange-400/60"
          />
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="absolute top-1/2 right-2 w-1 h-1 rounded-full bg-neon-purple/50"
          />
        </>
      )}

      {/* Secondary shimmer - offset timing */}
      {isSelected && (
        <div className="absolute inset-0 overflow-hidden">
          <div className={cn(
            "absolute -inset-full animate-[shimmer-fast_2.5s_ease-in-out_infinite] skew-x-12",
            isHard
              ? "bg-gradient-to-r from-transparent via-gold/20 to-transparent"
              : "bg-gradient-to-r from-transparent via-success/20 to-transparent"
          )} style={{ animationDelay: '0.5s' }} />
        </div>
      )}

      {/* Outer glow when selected */}
      {isSelected && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "absolute -inset-2 rounded-3xl blur-2xl -z-10",
            isHard 
              ? "bg-gradient-to-r from-neon-pink/50 via-neon-purple/40 to-orange-500/30"
              : "bg-gradient-to-r from-primary/40 via-success/30 to-gold/30"
          )}
        />
      )}

      {/* Inner glow pulse */}
      {isSelected && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={cn(
            "absolute inset-0 rounded-3xl",
            isHard 
              ? "bg-gradient-radial from-neon-pink/20 via-transparent to-transparent"
              : "bg-gradient-radial from-primary/15 via-transparent to-transparent"
          )}
        />
      )}

      {/* Floating particles - Hard mode selected */}
      {isHard && isSelected && (
        <>
          {/* Large glowing orbs */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="absolute top-3 right-3 w-4 h-4 rounded-full bg-neon-pink shadow-[0_0_20px_hsl(var(--neon-pink)),0_0_40px_hsl(var(--neon-pink)/0.5)]"
          />
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 0.2 }}
            className="absolute top-8 right-8 w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_15px_hsl(var(--gold)),0_0_30px_hsl(var(--gold)/0.4)]"
          />
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-neon-purple shadow-[0_0_18px_hsl(var(--neon-purple)),0_0_35px_hsl(var(--neon-purple)/0.4)]"
          />
          {/* Small floating sparkles */}
          <motion.div 
            animate={{ y: [-4, 4, -4], x: [-2, 2, -2], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute top-14 left-3 w-2 h-2 rounded-full bg-orange-400 shadow-lg shadow-orange-400/60"
          />
          <motion.div 
            animate={{ y: [3, -3, 3], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            className="absolute bottom-12 right-4 w-1.5 h-1.5 rounded-full bg-pink-300 shadow-md shadow-pink-300/50"
          />
          <motion.div 
            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.7 }}
            className="absolute top-1/2 left-2 w-1 h-1 rounded-full bg-cyan-400/80"
          />
          <motion.div 
            animate={{ y: [-2, 2, -2], x: [1, -1, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
            className="absolute bottom-8 left-8 w-1.5 h-1.5 rounded-full bg-yellow-300/70"
          />
          {/* Energy lines */}
          <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 0], opacity: [0, 0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="absolute top-6 left-6 right-6 h-px bg-gradient-to-r from-transparent via-neon-pink to-transparent origin-left"
          />
          <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 0], opacity: [0, 0.5, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
            className="absolute bottom-14 left-4 right-4 h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent origin-right"
          />
        </>
      )}

      {/* Floating particles - Classic mode */}
      {!isHard && isSelected && (
        <>
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-4 right-4 w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50"
          />
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: 0.4 }}
            className="absolute top-7 right-9 w-2 h-2 rounded-full bg-success shadow-lg shadow-success/50"
          />
          <motion.div 
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 2.8, repeat: Infinity }}
            className="absolute bottom-5 left-4 w-2 h-2 rounded-full bg-gold/70"
          />
          <motion.div 
            animate={{ y: [2, -2, 2], x: [1, -1, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: 0.3 }}
            className="absolute bottom-8 right-5 w-1.5 h-1.5 rounded-full bg-cyan-400/60"
          />
        </>
      )}

      {/* Rainbow border effect for hard mode when selected */}
      {isHard && isSelected && (
        <>
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 bg-gradient-conic from-neon-pink via-neon-purple via-primary via-gold via-orange-500 to-neon-pink opacity-40 blur-sm"
              style={{ transformOrigin: 'center' }}
            />
          </div>
          {/* Secondary faster rotating glow */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 bg-gradient-conic from-orange-500/30 via-transparent via-neon-pink/30 via-transparent to-orange-500/30 blur-md"
              style={{ transformOrigin: 'center' }}
            />
          </div>
          {/* Pulsing ring */}
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 rounded-3xl border-2 border-neon-pink/30"
          />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 space-y-5">
        {/* Icon container with glow */}
        <motion.div 
          animate={isSelected ? { scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          className={cn(
            "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto transition-all duration-500 relative",
            isSelected 
              ? isHard
                ? "bg-gradient-to-br from-neon-pink/40 to-neon-purple/30 shadow-xl shadow-neon-pink/30"
                : "bg-gradient-to-br from-primary/35 to-success/25 shadow-xl shadow-primary/30"
              : "bg-muted/60 group-hover:bg-muted"
          )}
        >
          {/* Icon inner glow */}
          {isSelected && (
            <div className={cn(
              "absolute inset-0 rounded-2xl blur-md",
              isHard ? "bg-neon-pink/30" : "bg-primary/25"
            )} />
          )}
          <Icon className={cn(
            "w-8 h-8 transition-all duration-500 relative z-10",
            isSelected 
              ? isHard
                ? "text-neon-pink drop-shadow-[0_0_12px_hsl(var(--neon-pink)/0.8)]" 
                : "text-primary drop-shadow-[0_0_12px_hsl(var(--primary)/0.7)]" 
              : "text-muted-foreground group-hover:text-foreground"
          )} />
        </motion.div>
        
        {/* Title - always visible */}
        <motion.h3 
          animate={isSelected ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={cn(
            "font-bold text-xl transition-all duration-500 text-center",
            isHard
              ? isSelected
                ? "text-neon-pink"
                : "text-neon-pink/80 group-hover:text-neon-pink"
              : isSelected 
                ? "text-primary"
                : "text-foreground group-hover:text-primary"
          )}
          style={isSelected ? {
            textShadow: isHard 
              ? '0 0 20px hsl(var(--neon-pink) / 0.6), 0 0 40px hsl(var(--neon-pink) / 0.3)'
              : '0 0 15px hsl(var(--primary) / 0.5), 0 0 30px hsl(var(--primary) / 0.25)'
          } : undefined}
        >
          {title}
        </motion.h3>
      </div>

      {/* Animated bottom accent bars */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 overflow-hidden rounded-b-3xl">
        <motion.div 
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: isSelected ? 1 : 0, opacity: isSelected ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className={cn(
            "absolute inset-0 origin-center",
            isHard
              ? "bg-gradient-to-r from-transparent via-neon-pink to-transparent"
              : "bg-gradient-to-r from-transparent via-primary to-transparent"
          )}
        />
        {isSelected && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "absolute inset-y-0 w-1/3",
              isHard
                ? "bg-gradient-to-r from-transparent via-white/60 to-transparent"
                : "bg-gradient-to-r from-transparent via-white/50 to-transparent"
            )}
          />
        )}
      </div>

      {/* Corner accents when selected */}
      {isSelected && (
        <>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "absolute top-0 left-0 w-8 h-8 rounded-br-2xl",
              isHard
                ? "bg-gradient-to-br from-neon-pink/40 to-transparent"
                : "bg-gradient-to-br from-primary/30 to-transparent"
            )}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className={cn(
              "absolute bottom-0 right-0 w-8 h-8 rounded-tl-2xl",
              isHard
                ? "bg-gradient-to-tl from-neon-purple/40 to-transparent"
                : "bg-gradient-to-tl from-success/25 to-transparent"
            )}
          />
        </>
      )}
    </motion.button>
  );
}
