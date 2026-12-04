import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/safeClient';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Mail } from 'lucide-react';
import { z } from 'zod';


// In Lovable's in-editor preview, the app often runs on *.lovableproject.com (iframe).
// The backend redirect allow-list typically includes the public preview domain on *.lovable.app.
// If we send redirectTo=emailRedirectTo with the iframe origin, the backend may reject it with 403.
function getPublicRedirectOrigin(): string {
  if (typeof window === 'undefined') return '';

  const { protocol, hostname, origin } = window.location;
  if (protocol !== 'https:') return origin;

  // Transform: <id>.lovableproject.com -> id-preview--<id>.lovable.app
  if (hostname.endsWith('.lovableproject.com')) {
    const projectHost = hostname.split('.')[0];
    return `https://id-preview--${projectHost}.lovable.app`;
  }

  return origin;
}

// Google icon component
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const emailSchema = z.string().email('Please enter a valid email address');

const Auth = () => {
  const navigate = useNavigate();
  const { user, session, loading } = useAuth();
  const { toast } = useToast();

  const redirectOrigin = getPublicRedirectOrigin() || window.location.origin;

  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [awaitingCode, setAwaitingCode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    console.log('[Auth] Checking redirect:', {
      loading,
      hasUser: !!user,
      hasSession: !!session,
      hasAccessToken: !!session?.access_token
    });

    // Only redirect when we have both user AND a valid access token
    if (user && session?.access_token && !loading) {
      console.log('[Auth] Auth OK, redirecting to /home');
      localStorage.setItem('snapo_has_account', 'true');
      navigate('/home', { replace: true });
    }
  }, [user, session, session?.access_token, loading, navigate]);

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${redirectOrigin}/home`,
          queryParams: {
            scope: 'openid email',
          },
        },
      });

      if (error) {
        toast({
          title: 'Google Sign-in Failed',
          description: error.message,
          variant: 'destructive',
        });
      }
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Something went wrong with Google sign-in.',
        variant: 'destructive',
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailResult = emailSchema.safeParse(email.trim());
    if (!emailResult.success) {
      toast({
        title: 'Invalid email',
        description: emailResult.error.issues[0].message,
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          emailRedirectTo: `${redirectOrigin}/home`,
        },
      });

      if (error) {
        toast({
          title: 'Error',
          description: error.message,
          variant: 'destructive',
        });
        return;
      }

      setAwaitingCode(true);
      toast({
        title: 'Code sent!',
        description: 'Check your email for a 6-digit verification code.',
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();

    if (verificationCode.length !== 6) {
      toast({
        title: 'Invalid code',
        description: 'Please enter the 6-digit code from your email.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: verificationCode,
        type: 'email',
      });

      if (error) {
        toast({
          title: 'Verification failed',
          description: error.message,
          variant: 'destructive',
        });
        return;
      }

      toast({
        title: 'Success!',
        description: 'You are now signed in.',
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-40 right-10 w-40 h-40 rounded-full bg-purple-400/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-orange-400/5 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-sm mx-auto w-full px-6">
        {/* Logo and Title */}
        <div className="text-center mb-10">
          <div className="relative inline-block mb-4">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-orange-400/20 blur-2xl scale-150" />
            <h1 className="relative font-arcade text-4xl bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
              Snapo
            </h1>
          </div>
          <p className="text-lg text-slate-300">
            Your daily poker warmup starts here.
          </p>
        </div>

        {/* Form Card */}
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-cyan-400/20 rounded-3xl blur-lg opacity-50" />

          <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 space-y-5">
            {/* Google Sign-in Button */}
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleGoogleSignIn}
              disabled={googleLoading || submitting}
              className="w-full h-14 rounded-xl text-base font-medium bg-white hover:bg-slate-100 text-slate-800 border-slate-300 hover:border-slate-400 transition-all"
            >
              {googleLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-slate-400/30 border-t-slate-600 rounded-full animate-spin" />
                  Connecting...
                </span>
              ) : (
                <span className="flex items-center gap-3">
                  <GoogleIcon />
                  Continue with Google
                </span>
              )}
            </Button>

            <div className="relative">
              <Separator className="bg-slate-700/50" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-800 px-3 text-xs text-slate-500">
                or
              </span>
            </div>

            {/* Email + OTP form */}
            {!awaitingCode ? (
              <form onSubmit={handleSendCode} className="space-y-4">
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-14 bg-slate-900/50 border-slate-600/50 rounded-xl text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                    required
                    autoComplete="email"
                    disabled={submitting}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 rounded-xl text-base font-semibold bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 bg-[length:200%_100%] hover:bg-[position:100%_0] text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-500 disabled:opacity-50 disabled:shadow-none"
                  disabled={submitting || googleLoading || !email.trim()}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending code...
                    </span>
                  ) : 'Send me a code'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyCode} className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm text-slate-400 text-center">
                    We sent a code to <span className="text-cyan-400">{email}</span>
                  </p>
                  <Input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={6}
                    placeholder="000000"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                    className="h-14 bg-slate-900/50 border-slate-600/50 rounded-xl text-slate-100 text-center text-2xl tracking-widest placeholder:text-slate-600 focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                    required
                    autoComplete="one-time-code"
                    disabled={submitting}
                    autoFocus
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 rounded-xl text-base font-semibold bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 bg-[length:200%_100%] hover:bg-[position:100%_0] text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-500 disabled:opacity-50 disabled:shadow-none"
                  disabled={submitting || verificationCode.length !== 6}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Verifying...
                    </span>
                  ) : 'Verify code'}
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setAwaitingCode(false);
                    setVerificationCode('');
                  }}
                  className="w-full text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  disabled={submitting}
                >
                  Use a different email
                </button>
              </form>
            )}

            {/* Terms notice */}
            <p className="text-xs text-slate-500 text-center pt-2">
              By continuing, you agree to our{' '}
              <Link to="/terms" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                Terms & Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Auth;
