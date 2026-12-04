import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/safeClient';
import { syncUserTimezone } from '@/lib/serverApi';

// DEV MODE: Set to true to bypass authentication during development
const DEV_SKIP_AUTH = false;

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: Error | null;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user and session for dev mode
const MOCK_USER = {
  id: 'dev-user-id',
  email: 'dev@example.com',
  aud: 'authenticated',
  role: 'authenticated',
  created_at: new Date().toISOString(),
} as unknown as User;

const MOCK_SESSION = {
  access_token: 'dev-mock-token', // public-hygiene: allow (local dev mock, not a credential)
  refresh_token: 'dev-mock-refresh',
  expires_in: 3600,
  token_type: 'bearer',
  user: MOCK_USER,
} as unknown as Session;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(DEV_SKIP_AUTH ? MOCK_USER : null);
  const [session, setSession] = useState<Session | null>(DEV_SKIP_AUTH ? MOCK_SESSION : null);
  const [loading, setLoading] = useState(!DEV_SKIP_AUTH);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // In dev mode, skip all auth logic
    if (DEV_SKIP_AUTH) return;

    let mounted = true;
    let initializing = true;
    let listenerHadNonNullSession = false;
    let justSignedIn = false;

    console.log('[AuthContext] 🚀 Boot: Initializing auth system');

    // Timeout to prevent indefinite loading if network requests hang
    // (e.g., when Lovable dev-server connections are cancelled)
    const AUTH_TIMEOUT_MS = 8000;
    const authTimeout = setTimeout(() => {
      if (mounted && initializing) {
        console.warn('[AuthContext] ⏰ Auth initialization timed out after', AUTH_TIMEOUT_MS, 'ms');
        initializing = false;
        setLoading(false);
        // Don't set error - just proceed with null session
        // Individual pages will handle unauthenticated state
      }
    }, AUTH_TIMEOUT_MS);

    const applySession = (nextSession: Session | null) => {
      if (!mounted) return;
      console.log('[AuthContext] 📝 Session update:', {
        hasSession: !!nextSession,
        hasAccessToken: !!nextSession?.access_token,
        userId: nextSession?.user?.id,
        justSignedIn
      });
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
    };

    // Only validate session on initial load, not after fresh sign-in.
    // This prevents a race condition where we clear a just-created session.
    const validateSessionOnce = async (sessionToCheck: Session | null) => {
      if (!sessionToCheck?.access_token) return;

      // Skip validation if this is a fresh sign-in (security check should not invalidate new sessions)
      if (justSignedIn) {
        console.log('[AuthContext] ⏭️  Skipping validation for fresh sign-in session');
        return;
      }

      // Defer validation longer to allow fresh sessions to fully settle
      setTimeout(async () => {
        if (!mounted) return;

        try {
          const { error } = await supabase.auth.getUser();

          if (error) {
            const msg = error.message ?? String(error);
            const looksLikeJwtIssue = /invalid jwt|jwt expired|expired jwt/i.test(msg);

            if (looksLikeJwtIssue) {
              console.warn('[AuthContext] ⚠️  Session validation failed, clearing auth:', msg);
              await supabase.auth.signOut({ scope: 'local' }).catch(() => null);
              applySession(null);
            }
          }
        } catch (err) {
          console.error('[AuthContext] ❌ Validation error:', err);
          // Don't clear session on validation errors - might be network issue
        }
      }, 500);
    };

    try {
      // Listen for future changes, but don't flip `loading` to false until
      // we've checked the existing session at least once.
      console.log('[AuthContext] 👂 Setting up auth state listener...');
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event, nextSession) => {
        console.log('[AuthContext] 🔔 Auth state change:', event, {
          hasSession: !!nextSession,
          hasAccessToken: !!nextSession?.access_token,
          initializing
        });

        // Detect fresh sign-ins to skip validation
        if (event === 'SIGNED_IN' || event === 'USER_UPDATED') {
          console.log('[AuthContext] 🆕 Fresh sign-in detected, skipping validation');
          justSignedIn = true;
          // Sync user timezone on sign-in
          syncUserTimezone().then((synced) => {
            if (synced) {
              console.log('[AuthContext] 🌍 Timezone synced on sign-in');
            }
          });
          // Reset flag after a delay to allow normal validation later
          setTimeout(() => {
            console.log('[AuthContext] 🔄 Resetting justSignedIn flag');
            justSignedIn = false;
          }, 2000);
        }

        if (nextSession?.access_token) listenerHadNonNullSession = true;
        applySession(nextSession);
        // Don't validate on every auth change - only on initial load below
        if (!initializing) setLoading(false);
      });

      // Load initial session
      console.log('[AuthContext] 🔍 Loading initial session...');
      supabase.auth
        .getSession()
        .then(({ data: { session } }) => {
          if (!mounted) return;

          console.log('[AuthContext] 📊 Initial session loaded:', {
            hasSession: !!session,
            hasAccessToken: !!session?.access_token,
            listenerHadNonNullSession,
            justSignedIn
          });

          // Avoid clobbering a freshly established session (race between sign-in and getSession())
          if (!session && listenerHadNonNullSession) {
            console.log('[AuthContext] ⏭️  Skipping null session - listener already has session');
            return;
          }

          applySession(session);
          // Only validate on initial load to catch stale persisted sessions
          // Don't validate fresh sign-ins
          if (!justSignedIn) {
            console.log('[AuthContext] 🔐 Validating initial session...');
            validateSessionOnce(session);
            // Sync timezone for returning users (on session restore)
            if (session?.access_token) {
              syncUserTimezone().then((synced) => {
                if (synced) {
                  console.log('[AuthContext] 🌍 Timezone synced on session restore');
                }
              });
            }
          } else {
            console.log('[AuthContext] ⏭️  Skipping validation for fresh sign-in on initial load');
          }

          console.log('[AuthContext] ✅ Auth initialization complete');
        })
        .catch((err) => {
          console.error('[AuthContext] ❌ Failed to load initial session:', err);
          if (mounted) {
            setError(err instanceof Error ? err : new Error('Failed to load session'));
          }
        })
        .finally(() => {
          if (!mounted) return;
          initializing = false;
          clearTimeout(authTimeout);
          setLoading(false);
        });

      return () => {
        mounted = false;
        clearTimeout(authTimeout);
        subscription.unsubscribe();
      };
    } catch (err) {
      console.error('[AuthContext] ❌ Fatal initialization error:', err);
      clearTimeout(authTimeout);
      setError(err instanceof Error ? err : new Error('Auth initialization failed'));
      setLoading(false);
      return () => {
        mounted = false;
        clearTimeout(authTimeout);
      };
    }
  }, []);

  // In dev mode, skip all auth logic (after hooks, so hook order never changes)
  if (DEV_SKIP_AUTH) {
    return (
      <AuthContext.Provider value={{ user: MOCK_USER, session: MOCK_SESSION, loading: false, error: null, signOut: async () => {} }}>
        {children}
      </AuthContext.Provider>
    );
  }

  const signOut = async () => {
    try {
      // If the access token is already invalid, a remote sign-out can fail.
      // Ensure we still clear local auth state.
      const { error } = await supabase.auth.signOut();
      if (error) {
        await supabase.auth.signOut({ scope: 'local' }).catch(() => null);
      }
    } catch (err) {
      console.error('[AuthContext] Sign out error:', err);
      // Even if sign out fails, we should still clear local state
      setUser(null);
      setSession(null);
    }
  };

  // If there's a fatal initialization error, show error UI instead of black screen
  if (error && !loading) {
    return (
      <AuthContext.Provider value={{ user: null, session: null, loading: false, error, signOut }}>
        <div className="min-h-[100dvh] flex items-center justify-center bg-background px-6">
          <div className="text-center max-w-md space-y-6">
            <div className="text-destructive text-6xl mb-4">⚠️</div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Authentication Error</h2>
              <p className="text-muted-foreground">
                Failed to initialize authentication system
              </p>
            </div>
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <p className="text-sm text-foreground font-mono">{error.message}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-accent hover:bg-accent/90"
            >
              Reload Page
            </button>
          </div>
        </div>
      </AuthContext.Provider>
    );
  }

  return (
    <AuthContext.Provider value={{ user, session, loading, error, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
