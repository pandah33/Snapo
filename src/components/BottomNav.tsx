import { Link, useLocation } from 'react-router-dom';
import {
  House,
  Cards,
  ClockCounterClockwise,
  Scroll,
  UserCircle,
} from '@phosphor-icons/react';
import type { Icon } from '@phosphor-icons/react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/safeClient';
import { GAME_CONFIG } from '@/config/game';
import { BOTTOM_NAV_HIDDEN_ROUTES } from '@/config/layout';

// ---------------------------------------------------------------------------
// Tab configuration — colors from Pencil design prototype
// ---------------------------------------------------------------------------

interface TabConfig {
  label: string;
  href: string;
  icon: Icon;
  // Active state (lighter, brighter gradient)
  activeFrom: string;
  activeTo: string;
  glowColor: string;
  // Inactive state (slightly darker gradient, no glow)
  inactiveFrom: string;
  inactiveTo: string;
  inactiveIconColor: string;
  inactiveLabelColor: string;
}

const TAB_CONFIG: TabConfig[] = [
  {
    label: 'Home',
    href: '/home',
    icon: House,
    activeFrom: '#34D399',
    activeTo: '#10B981',
    glowColor: '#10B981',
    inactiveFrom: '#10B981',
    inactiveTo: '#047857',
    inactiveIconColor: '#6EE7B7',
    inactiveLabelColor: '#10B981',
  },
  {
    label: 'Ranges',
    href: '/learn',
    icon: Cards,
    activeFrom: '#A5B4FC',
    activeTo: '#818CF8',
    glowColor: '#818CF8',
    inactiveFrom: '#818CF8',
    inactiveTo: '#4F46E5',
    inactiveIconColor: '#E0E7FF',
    inactiveLabelColor: '#818CF8',
  },
  {
    label: 'History',
    href: '/history',
    icon: ClockCounterClockwise,
    activeFrom: '#FCD34D',
    activeTo: '#FBBF24',
    glowColor: '#FBBF24',
    inactiveFrom: '#FBBF24',
    inactiveTo: '#D97706',
    inactiveIconColor: '#FEF3C7',
    inactiveLabelColor: '#FBBF24',
  },
  {
    label: 'Method',
    href: '/method',
    icon: Scroll,
    activeFrom: '#FCA5A5',
    activeTo: '#F87171',
    glowColor: '#F87171',
    inactiveFrom: '#F87171',
    inactiveTo: '#DC2626',
    inactiveIconColor: '#FEE2E2',
    inactiveLabelColor: '#F87171',
  },
  {
    label: 'Profile',
    href: '/profile',
    icon: UserCircle,
    activeFrom: '#DDD6FE',
    activeTo: '#C084FC',
    glowColor: '#C084FC',
    inactiveFrom: '#C084FC',
    inactiveTo: '#7C3AED',
    inactiveIconColor: '#F3E8FF',
    inactiveLabelColor: '#C084FC',
  },
];

// ---------------------------------------------------------------------------
// Shadow helpers — matching layer count for smooth Framer Motion interpolation
// ---------------------------------------------------------------------------

const getActiveShadow = (glowColor: string) =>
  `0 8px 28px 6px ${glowColor}DD, 0 3px 14px 0px ${glowColor}, 0 -2px 8px 0px rgba(255,255,255,0.33)`;

const INACTIVE_SHADOW =
  '0 8px 28px 6px transparent, 0 3px 14px 0px transparent, 0 -2px 8px 0px transparent';

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const BottomNav = () => {
  const location = useLocation();
  const { user } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  // Daily progress — pulse indicator on Home tab
  const { data: profile } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const { data } = await supabase
        .from('profiles')
        .select('hands_today, postflop_hands_today')
        .eq('id', user.id)
        .single();
      return data;
    },
    enabled: !!user?.id,
    staleTime: 30_000,
  });

  const totalHandsToday =
    (profile?.hands_today ?? 0) + (profile?.postflop_hands_today ?? 0);
  const dailyGoalIncomplete =
    !!user && totalHandsToday < GAME_CONFIG.DAILY_TOTAL_REQUIRED;

  const isHidden = BOTTOM_NAV_HIDDEN_ROUTES.includes(location.pathname);

  return (
    <AnimatePresence>
      {!isHidden && (
        <motion.nav
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="fixed bottom-0 left-0 right-0 z-50"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          {/* Solid dark bar */}
          <div
            style={{
              background: '#1A1F25',
              borderTop: '1px solid rgba(255,255,255,0.04)',
              padding: '10px 12px 28px 12px',
            }}
          >
            <div className="flex items-start justify-around">
              {TAB_CONFIG.map((tab) => {
                const isActive = location.pathname === tab.href;
                const isHome = tab.href === '/home';
                const showPulse = isHome && dailyGoalIncomplete && !isActive;
                const IconComponent = tab.icon;

                const gradientFrom = isActive
                  ? tab.activeFrom
                  : tab.inactiveFrom;
                const gradientTo = isActive ? tab.activeTo : tab.inactiveTo;

                return (
                  <Link
                    key={tab.href}
                    to={tab.href}
                    className="flex-1 no-underline"
                  >
                    <motion.div
                      whileTap={{ scale: 0.85 }}
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 15,
                      }}
                      className="flex flex-col items-center gap-[3px] touch-manipulation"
                    >
                      {/* Icon background — 50×50 rounded square */}
                      <motion.div
                        animate={
                          prefersReducedMotion
                            ? {}
                            : {
                                scale: isActive ? 1.05 : 1,
                                boxShadow: isActive
                                  ? getActiveShadow(tab.glowColor)
                                  : INACTIVE_SHADOW,
                              }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 20,
                        }}
                        className="relative flex items-center justify-center"
                        style={{
                          width: 50,
                          height: 50,
                          borderRadius: 16,
                          background: `linear-gradient(180deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                        }}
                      >
                        <IconComponent
                          size={28}
                          weight="fill"
                          color={isActive ? '#FFFFFF' : tab.inactiveIconColor}
                        />

                        {/* Pulse dot — daily training incomplete */}
                        {showPulse && (
                          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                            <span className="animate-ping absolute h-full w-full rounded-full bg-red-500 opacity-75" />
                            <span
                              className="relative rounded-full h-2.5 w-2.5"
                              style={{
                                background: '#EF4444',
                                boxShadow: '0 1px 4px rgba(239,68,68,0.6)',
                              }}
                            />
                          </span>
                        )}
                      </motion.div>

                      {/* Label */}
                      <span
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: 10,
                          fontWeight: isActive ? 800 : 600,
                          color: isActive ? '#FFFFFF' : tab.inactiveLabelColor,
                          lineHeight: 1.2,
                        }}
                      >
                        {tab.label}
                      </span>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default BottomNav;
