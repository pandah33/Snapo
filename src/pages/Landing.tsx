import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

import { useTranslation } from '@/hooks/useTranslation';

const Landing = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const t = useTranslation();

  const handleStart = () => {
    if (user) {
      navigate('/home');
    } else {
      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background overflow-x-clip">
      {/* Brand mark */}
      <div className="relative z-10 pt-6 px-5 xs:px-8 sm:px-10">
        <span className="text-lg font-extrabold tracking-tight text-gradient-gold arcade-text opacity-70">
          SNAPO
        </span>
      </div>

      {/* Hero section — left-aligned */}
      <div className="flex-1 flex flex-col justify-center px-5 xs:px-8 sm:px-10 relative">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-2xl animate-pulse-glow" style={{ animationDelay: '0.5s' }} />

        <div className="relative z-10 max-w-md">
          {/* Title */}
          <h1 className="text-[1.3rem] xs:text-4xl sm:text-5xl font-extrabold tracking-normal mb-6 animate-slide-up arcade-text leading-tight" >
            <span className="text-gradient-gold animate-neon-flicker whitespace-pre-line">{t.landing.title}</span>
          </h1>

          {/* Subtitle lines */}
          <div className="space-y-1 mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <p className="text-lg xs:text-xl text-muted-foreground">
              {t.landing.tagline} {t.landing.tagline2}
            </p>
            <p className="text-lg xs:text-xl text-accent font-semibold">
              {t.landing.taglineHighlight}
            </p>
          </div>

          {/* CTA Button */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button
              variant="hero"
              size="xl"
              onClick={handleStart}
              disabled={loading}
              className="min-w-[240px]"
            >
              {loading ? t.landing.ctaLoading : user ? t.landing.ctaContinue : t.landing.ctaStart}
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Landing;
