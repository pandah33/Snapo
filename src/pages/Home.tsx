import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Crosshair, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import StreakMilestoneBar from '@/components/home/StreakMilestoneBar';
import AccuracyRing from '@/components/home/AccuracyRing';
import HomeTopBar from '@/components/HomeTopBar';
import { useTranslation } from '@/hooks/useTranslation';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/safeClient';
import { GAME_CONFIG } from '@/config/game';

const Home = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const t = useTranslation();

  // Fetch profile: daily progress + streak
  const { data: profile } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const { data } = await supabase
        .from('profiles')
        .select('hands_today, postflop_hands_today, current_streak')
        .eq('id', user.id)
        .single();
      return data;
    },
    enabled: !!user?.id,
    staleTime: 30_000,
  });

  // Fetch accuracy + total hands count (last 500 answered hands)
  const { data: statsData } = useQuery({
    queryKey: ['home-stats', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const [handsResult, countResult] = await Promise.all([
        supabase
          .from('game_hands')
          .select('is_correct')
          .eq('user_id', user.id)
          .not('answered_at', 'is', null)
          .order('answered_at', { ascending: false })
          .limit(500),
        supabase
          .from('game_hands')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', user.id)
          .not('answered_at', 'is', null),
      ]);
      const hands = handsResult.data || [];
      const answered = hands.filter((h) => h.is_correct !== null);
      const correct = answered.filter((h) => h.is_correct === true);
      const accuracy = answered.length > 0
        ? Math.round((correct.length / answered.length) * 100)
        : 0;
      return {
        accuracy,
        totalHands: countResult.count ?? 0,
      };
    },
    enabled: !!user?.id,
    staleTime: 60_000,
  });

  const preflopHandsToday = profile?.hands_today ?? 0;
  const postflopHandsToday = profile?.postflop_hands_today ?? 0;
  const totalHandsToday = preflopHandsToday + postflopHandsToday;
  const trainingIncomplete = totalHandsToday < GAME_CONFIG.DAILY_TOTAL_REQUIRED;
  const currentStreak = profile?.current_streak ?? 0;
  const accuracy = statsData?.accuracy ?? 0;
  const totalHands = statsData?.totalHands ?? 0;

  // Redirect to landing if not logged in
  if (!loading && !user) {
    navigate('/', { replace: true });
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">{t.loading}</div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100dvh-var(--bottom-nav-offset))] flex flex-col">
      <HomeTopBar />
      {/* Top bar spacer */}
      <div style={{ height: 'var(--top-bar-offset)' }} />

      {/* Content */}
      <div className="flex-1 flex flex-col gap-4 max-w-md mx-auto w-full px-6 py-6">
        {/* Daily Training Card — big hero CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onClick={() => navigate('/training')}
          className={`group relative rounded-2xl border-2 bg-card p-5 xs:p-6 text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent/50 active:scale-[0.98] overflow-hidden ${
            trainingIncomplete
              ? 'border-accent/60 shadow-[0_0_30px_hsl(25_85%_55%/0.3)]'
              : 'border-accent/30'
          } hover:border-accent/70 hover:shadow-[0_0_35px_hsl(25_85%_72%/0.25)]`}
        >
          {/* Animated breathing glow behind the card */}
          {trainingIncomplete && (
            <motion.div
              className="absolute -inset-[3px] rounded-2xl bg-gradient-to-r from-accent/50 via-accent/25 to-accent/50 blur-md -z-10"
              animate={{
                opacity: [0.5, 0.8, 0.5],
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}

          {/* Gradient background fill */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/12 via-accent/5 to-transparent" />

          {/* Animated shimmer sweep */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
          />

          <div className="relative z-10">
            {/* Icon + Title + Badge row */}
            <div className="flex items-center gap-3 mb-3">
              <div className={`flex items-center justify-center w-12 h-12 rounded-xl text-accent transition-all duration-300 group-hover:shadow-[0_0_16px_hsl(25_85%_72%/0.4)] ${
                trainingIncomplete ? 'bg-accent/25' : 'bg-accent/15'
              }`}>
                <Crosshair className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-foreground">
                    {t.home.dailyTraining}
                  </h2>
                  <span className={`px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full border ${
                    trainingIncomplete
                      ? 'bg-accent/20 text-accent border-accent/30'
                      : 'bg-green-500/20 text-green-400 border-green-500/30'
                  }`}>
                    {totalHandsToday}/{GAME_CONFIG.DAILY_TOTAL_REQUIRED}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <span>{t.home.dailyTrainingDesc}</span>
                  <span className="text-muted-foreground/50">·</span>
                  <span className="text-muted-foreground/70">{t.home.dailyTrainingHint}</span>
                </div>
              </div>
            </div>

            {/* Action hint */}
            <div className="flex items-center justify-end gap-1 text-accent/70 text-xs font-medium">
              <span>{trainingIncomplete ? 'Start training' : 'Review'}</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </div>
        </motion.button>

        {/* Streak + Next Goal | Accuracy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex flex-col gap-3"
        >
          <StreakMilestoneBar currentStreak={currentStreak} accuracy={accuracy} totalHands={totalHands} />
          <AccuracyRing accuracy={accuracy} totalHands={totalHands} />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
