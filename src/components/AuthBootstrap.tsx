/**
 * AuthBootstrap Component
 *
 * Handles profile/role loading on app initialization
 * CRITICAL: Never logs out users due to profile/role fetch failures
 * Only redirects to /login if there's truly no auth session
 */

import { useEffect, useState, ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/safeClient';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUserRole } from '@/hooks/useUserRole';

interface ProfileData {
  current_streak: number | null;
  best_streak: number | null;
}

interface AuthBootstrapProps {
  children: ReactNode;
}

export const AuthBootstrap = ({ children }: AuthBootstrapProps) => {
  const { user, session, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);

  // Only fetch profile if we have a valid session
  useEffect(() => {
    if (authLoading) return;

    // If no session, let the individual pages handle redirect
    if (!session?.access_token) {
      return;
    }

    // If we already have profile, don't refetch
    if (profile) return;

    loadProfile();
  }, [session?.access_token, authLoading, user]);

  const loadProfile = async () => {
    if (!user) return;

    setProfileLoading(true);
    setProfileError(null);

    try {
      console.log('[AuthBootstrap] Loading profile for user:', user.id);

      // Try to fetch profile
      const { data, error } = await supabase
        .from('profiles')
        .select('current_streak, best_streak')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('[AuthBootstrap] Profile fetch error:', error);

        // Distinguish between different error types
        if (error.code === 'PGRST116') {
          // No profile row exists
          setProfileError('Profile not found. Please contact support.');
        } else if (error.message?.includes('permission denied') || error.message?.includes('RLS')) {
          // RLS/permission issue
          setProfileError('Permission denied. Unable to load your profile.');
        } else {
          // Other errors (network, timeout, etc.)
          setProfileError(`Failed to load profile: ${error.message}`);
        }

        // CRITICAL: Do NOT sign out - just show error state
        return;
      }

      setProfile(data);
      console.log('[AuthBootstrap] Profile loaded successfully:', {
        streak: data.current_streak,
      });

    } catch (err) {
      console.error('[AuthBootstrap] Unexpected error loading profile:', err);
      setProfileError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleRetry = () => {
    setProfile(null);
    loadProfile();
  };

  // Show loading state during auth initialization
  if (authLoading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-pulse text-accent text-2xl font-bold mb-2">
            Snapo
          </div>
          <p className="text-muted-foreground">Initializing...</p>
        </div>
      </div>
    );
  }

  // If we have a session but profile fetch failed, show error with retry
  // CRITICAL: Never sign out the user here
  if (session?.access_token && profileError && !authLoading) {
    // Only show error on protected routes that need profile
    const protectedRoutes = ['/preflop', '/results'];
    const isProtectedRoute = protectedRoutes.includes(location.pathname);

    if (!isProtectedRoute) {
      // Allow access to non-protected routes even if profile failed
      return <>{children}</>;
    }

    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background px-6">
        <div className="text-center max-w-md space-y-6">
          <AlertCircle className="w-16 h-16 text-destructive mx-auto" />

          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Profile Load Error</h2>
            <p className="text-muted-foreground">
              Your session is active but we couldn't load your profile.
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 border border-border">
            <p className="text-sm text-foreground font-mono">{profileError}</p>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              This could be a temporary issue. Try reloading your profile.
            </p>

            <div className="flex flex-col gap-2">
              <Button
                onClick={handleRetry}
                className="w-full"
                disabled={profileLoading}
              >
                {profileLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Retrying...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retry Loading Profile
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="w-full"
              >
                Back to Home
              </Button>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground mb-2">
              Still having issues? You can restart your session:
            </p>
            <SessionRestartButton />
          </div>
        </div>
      </div>
    );
  }

  // If profile is loading on protected routes, show loading state
  if (session?.access_token && profileLoading) {
    const protectedRoutes = ['/preflop', '/results'];
    const isProtectedRoute = protectedRoutes.includes(location.pathname);

    if (isProtectedRoute) {
      return (
        <div className="min-h-[100dvh] flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="animate-pulse text-accent text-2xl font-bold mb-2">
              Snapo
            </div>
            <p className="text-muted-foreground">Loading your profile...</p>
          </div>
        </div>
      );
    }
  }

  // All good - render children
  return <>{children}</>;
};

/**
 * Session Restart Button
 * Only visible for the main test account
 * Refreshes session and reloads profile without full logout
 */
const SessionRestartButton = () => {
  const { user, session } = useAuth();
  const [restarting, setRestarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { isAdmin, isLoading: isLoadingRole } = useUserRole();

  // Only show for admin users (checked server-side) or in development mode
  // SECURITY: Uses server-side role check instead of client-side email comparison
  const isDev = import.meta.env.DEV;
  const showButton = isAdmin || isDev;

  if (isLoadingRole) return null;
  if (!showButton) return null;

  const handleRestart = async () => {
    setRestarting(true);
    setError(null);

    try {
      console.log('[SessionRestart] Refreshing session...');

      // Refresh the session to get a new token
      const { data, error: refreshError } = await supabase.auth.refreshSession();

      if (refreshError) {
        console.error('[SessionRestart] Refresh failed:', refreshError);
        setError(`Refresh failed: ${refreshError.message}`);
        return;
      }

      if (!data.session) {
        setError('No session returned. Please log in again.');
        return;
      }

      console.log('[SessionRestart] Session refreshed successfully');

      // Wait a moment for auth state to propagate
      await new Promise(resolve => setTimeout(resolve, 500));

      // Force reload the page to reinitialize everything
      window.location.href = '/';

    } catch (err) {
      console.error('[SessionRestart] Unexpected error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setRestarting(false);
    }
  };

  const handleFullLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  return (
    <div className="space-y-2">
      {isDev && (
        <p className="text-xs text-yellow-500 mb-2">
          [DEV MODE: Button visible for testing]
        </p>
      )}

      <Button
        variant="secondary"
        size="sm"
        onClick={handleRestart}
        disabled={restarting}
        className="w-full text-xs"
      >
        {restarting ? (
          <>
            <RefreshCw className="w-3 h-3 mr-2 animate-spin" />
            Restarting Session...
          </>
        ) : (
          <>
            <RefreshCw className="w-3 h-3 mr-2" />
            Restart Session
          </>
        )}
      </Button>

      {error && (
        <div className="bg-destructive/10 border border-destructive/30 rounded p-2">
          <p className="text-xs text-destructive mb-2">{error}</p>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleFullLogout}
            className="w-full text-xs"
          >
            Sign Out & Log In Again
          </Button>
        </div>
      )}
    </div>
  );
};
