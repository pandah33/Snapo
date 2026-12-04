import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getProfileData, ProfileData } from '@/lib/serverApi';
import { GAME_CONFIG } from '@/config/game';
import CorrectnessCard from '@/components/profile/CorrectnessCard';
import CurrentStreakCard from '@/components/profile/CurrentStreakCard';
import PositionAccuracyCard from '@/components/profile/PositionAccuracyCard';
import LegalFooter from '@/components/LegalFooter';
import { useTranslation } from '@/hooks/useTranslation';

const Profile = () => {
  const navigate = useNavigate();
  const { user, session, loading } = useAuth();
  const t = useTranslation();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Redirect if not logged in
  useEffect(() => {
    if (loading) return;
    if (!session?.access_token) {
      navigate('/auth', { replace: true });
    }
  }, [session?.access_token, loading, navigate]);

  // Load profile data
  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;

      try {
        setLoadingProfile(true);
        setError(null);
        const data = await getProfileData();
        setProfileData(data);
      } catch (err) {
        console.error('Failed to load profile:', err);
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoadingProfile(false);
      }
    };

    if (user) {
      loadProfile();
    }
  }, [user]);

  // Format training since date
  const getTrainingSinceText = (createdAt: string) => {
    const date = new Date(createdAt);
    const monthKeys = [
      'january', 'february', 'march', 'april', 'may', 'june',
      'july', 'august', 'september', 'october', 'november', 'december'
    ] as const;
    const monthKey = monthKeys[date.getMonth()];
    return `${t.profile.months[monthKey]} ${date.getFullYear()}`;
  };

  if (loading || loadingProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-850 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse text-primary font-arcade text-xl mb-2">SNAPO</div>
          <p className="text-gray-500 text-sm">{t.profile.loading}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-850 to-gray-900 flex items-center justify-center">
        <div className="text-rose-400 text-lg">{error}</div>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-850 to-gray-900 flex items-center justify-center">
        <div className="text-gray-400 text-lg">{t.profile.noData}</div>
      </div>
    );
  }

  const { currentStreak, correctnessPercentage, handsCount, createdAt, positionStats } = profileData;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#0a0f14] to-gray-900 text-white overflow-hidden relative">
      {/* Subtle dot pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }} 
      />
      
      {/* Content */}
      <div className="relative max-w-lg mx-auto px-4 py-4 flex flex-col items-center min-h-screen">

        {/* Header */}
        <div className="w-full flex items-center justify-center mb-1">
          <h1 className="font-arcade text-lg tracking-wider text-primary">
            {t.profile.title.toUpperCase()}
          </h1>
        </div>

        {/* Training since */}
        <p className="text-gray-600 text-[10px] tracking-[0.2em] uppercase mb-2">
          {t.profile.trainingSince} {getTrainingSinceText(createdAt)}
        </p>

        {/* ===== TOP: CORRECTNESS PERCENTAGE ===== */}
        <CorrectnessCard
          correctnessPercentage={correctnessPercentage}
          handsCount={handsCount}
        />

        {/* Divider */}
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-4" />

        {/* ===== CURRENT STREAK ===== */}
        <CurrentStreakCard currentStreak={currentStreak} />

        {/* Divider */}
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-4" />

        {/* ===== POSITION ACCURACY ===== */}
        <PositionAccuracyCard positionStats={positionStats} />

        {/* Footer */}
        <div className="mt-auto pt-6 pb-4 text-center space-y-3">
          <p className="text-[10px] text-gray-600 max-w-xs mx-auto leading-relaxed tracking-wide">
            Complete {GAME_CONFIG.DAILY_HANDS_REQUIRED} hands every day to maintain your streak
          </p>
          <LegalFooter />
        </div>

      </div>
    </div>
  );
};

export default Profile;
