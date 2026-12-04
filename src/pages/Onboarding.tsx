import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { PokerTableServerV2 } from '@/components/PokerTableServerV2';
import BattleText from '@/components/BattleText';
import { HandMetaPills } from '@/components/HandMetaPills';
import { DEMO_SPOT, DEMO_VALIDATION } from '@/lib/demoHand';
import { useTranslation } from '@/hooks/useTranslation';
import { Lightbulb, Ruler, ArrowRightLeft } from 'lucide-react';
import type { ValidateResult } from '@/lib/serverApi';

/**
 * ONBOARDING — "Demo Hand + Signup" (2 phases)
 *
 * Phase 1: DEMO — interactive hand (client-side validation)
 * Phase 2: SIGNUP — feedback + explanations + create account CTA
 */

type OnboardingPhase = 'DEMO' | 'SIGNUP';

export default function Onboarding() {
  const [phase, setPhase] = useState<OnboardingPhase>('DEMO');
  const [demoResult, setDemoResult] = useState<ValidateResult | null>(null);
  const navigate = useNavigate();
  const t = useTranslation();

  // Demo hand: client-side "validation"
  const handleDemoAction = useCallback((action: string) => {
    const result = DEMO_VALIDATION[action];
    if (!result) return;
    setDemoResult(result);
    setTimeout(() => setPhase('SIGNUP'), 150);
  }, []);

  const goToAuth = () => navigate('/auth?mode=signup');
  const goToSignIn = () => navigate('/auth');

  return (
    <div className="fixed inset-0 bg-background/95 flex flex-col overflow-hidden">

      <AnimatePresence mode="wait">
        {/* ─── PHASE 1: DEMO HAND ─── */}
        {phase === 'DEMO' && (
          <motion.div
            key="demo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex-1 flex flex-col items-center justify-between px-2 xs:px-3 pt-4 xs:pt-6 pb-[calc(max(env(safe-area-inset-bottom),16px)+1rem)]"
          >
            {/* Top bar: progress hint + sign in link */}
            <div className="shrink-0 mb-2 w-full max-w-[95vw] xs:max-w-sm flex items-center justify-between">
              <span
                className="inline-block text-[10px] font-arcade uppercase tracking-wider px-3 py-1 rounded-full"
                style={{
                  color: 'hsl(220 10% 60% / 0.6)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                {t.onboarding.demo.progress}
              </span>
              <button
                onClick={goToSignIn}
                className="text-muted-foreground/50 text-xs hover:text-muted-foreground transition-colors"
              >
                {t.onboarding.demo.signIn}
              </button>
            </div>

            {/* Poker table */}
            <div className="flex-1 flex items-center justify-center w-full max-w-[95vw] xs:max-w-sm min-h-0">
              <div className="w-full origin-top scale-[0.85] xs:scale-[0.92] sm:scale-100">
                <PokerTableServerV2 spot={DEMO_SPOT} tableTheme={0} />
              </div>
            </div>

            {/* Hand meta pills */}
            <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0 mb-2">
              <HandMetaPills
                position={DEMO_SPOT.heroPos}
                handNotation={DEMO_SPOT.handNotation}
                stackBb={DEMO_SPOT.stackBb}
              />
            </div>

            {/* Battle text */}
            <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0 mb-2 xs:mb-3">
              <BattleText
                handId={DEMO_SPOT.id}
                heroPos={DEMO_SPOT.heroPos}
                villainPos={DEMO_SPOT.villainPos ?? undefined}
                spotType={DEMO_SPOT.spotType}
                stackBb={DEMO_SPOT.stackBb}
              />
            </div>

            {/* Action buttons — Liquid Glass */}
            <div className="w-full max-w-[95vw] xs:max-w-sm shrink-0">
              <div className="flex gap-3">
                <button
                  onClick={() => handleDemoAction('fold')}
                  className={cn(
                    'relative flex-1 py-3 sm:py-4 px-4 rounded-xl font-arcade text-xs uppercase',
                    'transition-all duration-150 touch-manipulation overflow-hidden active:scale-[0.97]',
                  )}
                  style={{
                    background: 'linear-gradient(180deg, hsl(220 15% 38%) 0%, hsl(220 15% 28%) 100%)',
                    color: 'hsl(220 10% 70%)',
                    border: '1px solid hsl(220 15% 45%)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.15)',
                    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Glass highlight overlay */}
                  <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 100%)' }} />
                  <span className="absolute top-1 left-[20%] right-[20%] h-[1.5px] rounded-full pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)' }} />
                  <span className="relative z-10">Fold</span>
                </button>

                <button
                  onClick={() => handleDemoAction('open')}
                  className={cn(
                    'relative flex-1 py-3 sm:py-4 px-4 rounded-xl font-arcade text-xs uppercase',
                    'transition-all duration-150 touch-manipulation overflow-hidden active:scale-[0.97]',
                  )}
                  style={{
                    background: 'linear-gradient(180deg, hsl(185 65% 74%) 0%, hsl(185 65% 64%) 100%)',
                    color: 'hsl(220 25% 15%)',
                    border: '1px solid hsl(185 60% 78%)',
                    boxShadow: '0 0 14px hsl(185 65% 70% / 0.4), 0 4px 16px hsl(185 65% 70% / 0.25), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(0,0,0,0.12)',
                    textShadow: '0 2px 4px rgba(0,0,0,0.4)',
                  }}
                >
                  {/* Glass highlight overlay */}
                  <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 60%, transparent 100%)' }} />
                  <span className="absolute top-1 left-[20%] right-[20%] h-[1.5px] rounded-full pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)' }} />
                  <span className="relative z-10">Open</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ─── PHASE 2: FEEDBACK + SIGNUP ─── */}
        {phase === 'SIGNUP' && demoResult && (
          <motion.div
            key="signup"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex-1 flex flex-col px-4 xs:px-6 pt-8 pb-[calc(max(env(safe-area-inset-bottom),16px)+1rem)] overflow-y-auto"
          >
            {/* Feedback result — Liquid Glass */}
            <div className="w-full max-w-sm mx-auto mb-4">
              <div
                className="relative rounded-xl overflow-hidden animate-fade-in"
                style={{
                  background: demoResult.isCorrect
                    ? 'linear-gradient(165deg, hsl(185 65% 70% / 0.10) 0%, hsl(185 65% 70% / 0.04) 40%, rgba(255,255,255,0.05) 100%)'
                    : 'linear-gradient(165deg, hsl(25 85% 72% / 0.10) 0%, hsl(25 85% 72% / 0.04) 40%, rgba(255,255,255,0.05) 100%)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: demoResult.isCorrect
                    ? '1px solid hsl(185 65% 70% / 0.25)'
                    : '1px solid hsl(25 85% 72% / 0.25)',
                  boxShadow: demoResult.isCorrect
                    ? '0 4px 24px hsl(185 65% 70% / 0.1), 0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(255,255,255,0.03)'
                    : '0 4px 24px hsl(25 85% 72% / 0.1), 0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(255,255,255,0.03)',
                }}
              >
                {/* Glass refraction highlight — top edge */}
                <div
                  className="absolute top-0 left-[6%] right-[6%] h-[2px] rounded-full pointer-events-none z-10"
                  style={{
                    background: demoResult.isCorrect
                      ? 'linear-gradient(90deg, transparent, hsl(185 65% 70% / 0.3), rgba(255,255,255,0.2), transparent)'
                      : 'linear-gradient(90deg, transparent, hsl(25 85% 72% / 0.3), rgba(255,255,255,0.2), transparent)',
                  }}
                />
                {/* Glass radial light spot */}
                <div
                  className="absolute top-0 right-0 w-[40%] h-[60%] pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at top right, rgba(255,255,255,0.06) 0%, transparent 70%)' }}
                />
                <div className="py-3 sm:py-4 px-4">
                  <div className={cn(
                    'font-bold text-sm sm:text-base leading-tight',
                    demoResult.isCorrect ? 'text-cyan-300' : 'text-orange-300'
                  )}>
                    {demoResult.isCorrect
                      ? `✅ ${t.onboarding.signup.resultCorrect}`
                      : `❌ ${t.onboarding.signup.resultIncorrect}`}
                  </div>
                  {demoResult.explanation && (
                    <p className="mt-1 text-xs sm:text-sm text-white/70 leading-snug">
                      {demoResult.explanation}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Detailed explanations — all visible immediately */}
            {demoResult.detailedExplanation && (() => {
              const accentBg = demoResult.isCorrect
                ? 'hsl(185 65% 70% / 0.06)'
                : 'hsl(25 85% 72% / 0.06)';
              const accentBorder = demoResult.isCorrect
                ? 'hsl(185 65% 70% / 0.2)'
                : 'hsl(25 85% 72% / 0.2)';
              return (
                <div className="w-full max-w-sm mx-auto mb-6 flex flex-col gap-2.5">
                  {demoResult.detailedExplanation.decision && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut', delay: 0.1 }}
                      className="rounded-lg px-3 py-2.5"
                      style={{
                        background: accentBg,
                        borderLeft: `3px solid ${accentBorder}`,
                      }}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Lightbulb className="w-3 h-3 text-white/40" />
                        <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">Why</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">{demoResult.detailedExplanation.decision}</p>
                    </motion.div>
                  )}
                  {demoResult.detailedExplanation.boundary && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut', delay: 0.25 }}
                      className="rounded-lg px-3 py-2.5"
                      style={{
                        background: accentBg,
                        borderLeft: `3px solid ${accentBorder}`,
                      }}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Ruler className="w-3 h-3 text-white/40" />
                        <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">Limit</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">{demoResult.detailedExplanation.boundary}</p>
                    </motion.div>
                  )}
                  {demoResult.detailedExplanation.variations && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut', delay: 0.4 }}
                      className="rounded-lg px-3 py-2.5"
                      style={{
                        background: accentBg,
                        borderLeft: `3px solid ${accentBorder}`,
                      }}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <ArrowRightLeft className="w-3 h-3 text-white/40" />
                        <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">Variations</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">{demoResult.detailedExplanation.variations}</p>
                    </motion.div>
                  )}
                </div>
              );
            })()}

            {/* CTA — create account */}
            <div className="w-full max-w-sm mx-auto mt-auto pb-2">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                <button
                  onClick={goToAuth}
                  className="relative w-full h-14 text-lg font-semibold rounded-2xl text-white transition-all overflow-hidden hover:brightness-110 active:scale-[0.98] touch-manipulation"
                  style={{
                    background: 'linear-gradient(135deg, hsl(185 65% 60%) 0%, hsl(270 50% 65%) 50%, hsl(25 85% 62%) 100%)',
                    boxShadow: '0 0 30px hsl(270 50% 75% / 0.3), 0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(0,0,0,0.15)',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-2xl pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)' }} />
                  <span className="absolute top-1 left-[15%] right-[15%] h-[1.5px] rounded-full pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)' }} />
                  <span className="relative z-10">{t.onboarding.signup.cta}</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
