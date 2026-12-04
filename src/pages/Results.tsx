import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/safeClient';
import { Spot, AnyAction } from '@/lib/spotTypes';
import { ResultCard } from '@/components/ResultCard';
import { Button } from '@/components/ui/button';
import { Flame, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import { getUtcDayKey } from '@/lib/dateUtils';

interface LocationState {
  spots: Spot[];
  answers: { choice: AnyAction; isCorrect: boolean }[];
  score: number;
}

const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [resetting, setResetting] = useState(false);

  const state = location.state as LocationState | null;

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
      return;
    }

    if (!state) {
      navigate('/home');
      return;
    }

    // Fetch streak info
    const fetchStreak = async () => {
      if (!user) return;

      const { data: profile } = await supabase
        .from('profiles')
        .select('current_streak, best_streak')
        .eq('id', user.id)
        .single();

      if (profile) {
        setStreak(profile.current_streak || 0);
        setBestStreak(profile.best_streak || 0);
      }
    };

    fetchStreak();
  }, [user, loading, navigate, state]);

  const handleReplay = async () => {
    if (!user) return;
    setResetting(true);

    try {
      const today = getUtcDayKey();

      // Delete today's session to allow replay
      await supabase
        .from('sessions')
        .delete()
        .eq('user_id', user.id)
        .eq('session_date', today);

      // Navigate to home page to choose training mode
      navigate('/home');
    } catch (err) {
      console.error('Error resetting session:', err);
      setResetting(false);
    }
  };

  if (loading || !state) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const { spots, answers, score } = state;
  const percentage = Math.round((score / 5) * 100);

  const getScoreMessage = () => {
    if (score === 5) return "Perfect! 🔥";
    if (score >= 4) return "Great job!";
    if (score >= 3) return "Good work!";
    if (score >= 2) return "Keep practicing!";
    return "Room for improvement";
  };

  const getScoreColor = () => {
    if (score >= 4) return 'text-primary';
    if (score >= 3) return 'text-accent';
    return 'text-destructive';
  };

  return (
    <div className="min-h-[100dvh] bg-background px-4 py-6 pb-32">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gradient-gold mb-1">Session Complete</h1>
        <p className="text-muted-foreground">Here's how you did</p>
      </header>

      {/* Score card */}
      <div className="bg-card-gradient rounded-2xl p-6 mb-6 text-center border border-border/50 animate-scale-in">
        <div className={`text-6xl font-bold mb-2 ${getScoreColor()}`}>
          {score}/5
        </div>
        <p className="text-lg text-foreground mb-4">{getScoreMessage()}</p>
        
        {/* Progress bar */}
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Streak cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-card-gradient rounded-xl p-4 border border-border/50 text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <Flame className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-3xl font-bold text-accent">{streak}</div>
          <p className="text-sm text-muted-foreground">Consecutive Days</p>
        </div>
        <div className="bg-card-gradient rounded-xl p-4 border border-border/50 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Trophy className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-3xl font-bold text-primary">{bestStreak}</div>
          <p className="text-sm text-muted-foreground">Best Consecutive Days</p>
        </div>
      </div>

      {/* Spot explanations */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Hand Review</h2>
        <div className="space-y-3">
          {spots.map((spot, index) => (
            <ResultCard
              key={index}
              spot={spot}
              userChoice={answers[index].choice}
              isCorrect={answers[index].isCorrect}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            className="flex-1"
            onClick={handleReplay}
            disabled={resetting}
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            {resetting ? 'Resetting...' : 'Replay'}
          </Button>
          <Button
            variant="hero"
            size="lg"
            className="flex-1"
            onClick={() => navigate('/')}
          >
            <span>Home</span>
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Results;
