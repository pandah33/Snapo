import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { SettingsProvider } from "@/contexts/SettingsContext";
import { AuthBootstrap } from "@/components/AuthBootstrap";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { backendConfigOk } from "@/integrations/supabase/safeClient";
import BottomNav from "@/components/BottomNav";
import { BOTTOM_NAV_HIDDEN_ROUTES } from "@/config/layout";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Home from "./pages/Home";
import Preflop from "./pages/Preflop";
import Results from "./pages/Results";
import NotFound from "./pages/NotFound";
import Onboarding from "./pages/Onboarding";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import AdminDebug from "./pages/AdminDebug";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Method from "./pages/Method";
import PostflopDrill from "./pages/PostflopDrill";
import DailyTraining from "./pages/DailyTraining";
import History from "./pages/History";
// Lazy-load Learn page for better initial load performance
const Learn = lazy(() => import("./pages/Learn"));

const queryClient = new QueryClient();

// Configuration error screen - shown when backend env vars are missing
const getConfigChecks = () => {
  const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID as string | undefined;
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;

  // Accept either naming convention.
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

  return {
    hasProjectId: Boolean(projectId),
    hasUrl: Boolean(url),
    hasPublishableKey: Boolean(publishableKey),
    hasAnonKey: Boolean(anonKey),
    hasDerivedUrl: Boolean(url || projectId),
    hasUsableKey: Boolean(publishableKey || anonKey),
  };
};

const ConfigurationError = () => {
  const checks = getConfigChecks();

  const missing: string[] = [];
  if (!checks.hasDerivedUrl) missing.push("VITE_SUPABASE_URL (or VITE_SUPABASE_PROJECT_ID)");
  if (!checks.hasUsableKey) missing.push("VITE_SUPABASE_PUBLISHABLE_KEY (or VITE_SUPABASE_ANON_KEY)");

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-lg text-center space-y-5">
        <div className="text-5xl">⚙️</div>

        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Configuration Error</h1>
          <p className="text-muted-foreground">
            The app can’t connect to the backend because required configuration is missing.
          </p>
        </header>

        <section className="rounded-lg border bg-muted/40 p-4 text-left">
          <p className="text-sm font-mono text-destructive break-words">
            {missing.length ? `Missing: ${missing.join(", ")}` : "Missing required configuration."}
          </p>

          <ul className="mt-3 space-y-1 text-xs font-mono text-muted-foreground">
            <li>VITE_SUPABASE_PROJECT_ID: {checks.hasProjectId ? "✓ set" : "✗ missing"}</li>
            <li>VITE_SUPABASE_URL: {checks.hasUrl ? "✓ set" : "✗ missing"}</li>
            <li>VITE_SUPABASE_PUBLISHABLE_KEY: {checks.hasPublishableKey ? "✓ set" : "✗ missing"}</li>
            <li>VITE_SUPABASE_ANON_KEY: {checks.hasAnonKey ? "✓ set" : "✗ missing"}</li>
          </ul>
        </section>

        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <Button onClick={() => window.location.reload()}>Reload</Button>
          <Button variant="outline" onClick={() => (window.location.href = "/")}>
            Go to Home
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          If this is happening in preview, try a hard refresh (Ctrl/Cmd+Shift+R).
        </p>
      </div>
    </div>
  );
};

/** Spacer for fixed bottom nav — adds bottom padding on pages where nav is visible */
const BottomNavSpacer = () => {
  const { pathname } = useLocation();
  if (BOTTOM_NAV_HIDDEN_ROUTES.includes(pathname)) return null;
  return <div style={{ height: 'var(--bottom-nav-offset)' }} />;
};

const App = () => {
  // Show configuration error only if we truly can't build a usable backend config.
  // (Some environments expose ANON_KEY instead of PUBLISHABLE_KEY.)
  if (!backendConfigOk) {
    return <ConfigurationError />;
  }

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <SettingsProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AuthProvider>
                <AuthBootstrap>
                  <Routes>
                    <Route path="/onboarding" element={<Onboarding />} />
                    <Route path="/" element={<Index />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/training" element={<DailyTraining />} />
                    <Route path="/preflop" element={<Navigate to="/training" replace />} />
                    <Route path="/postflop" element={<Navigate to="/training" replace />} />
                    <Route path="/results" element={<Results />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/admin/debug" element={<AdminDebug />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/method" element={<Method />} />
                    <Route path="/history" element={<History />} />
                    <Route
                      path="/learn"
                      element={
                        <Suspense
                          fallback={
                            <div className="min-h-screen flex items-center justify-center">
                              <div className="text-center">
                                <div className="animate-pulse text-accent text-2xl font-bold mb-2">
                                  Snapo
                                </div>
                                <p className="text-muted-foreground">Loading...</p>
                              </div>
                            </div>
                          }
                        >
                          <Learn />
                        </Suspense>
                      }
                    />
                    <Route path="/feedback" element={<Index />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                  <BottomNavSpacer />
                  <BottomNav />
                </AuthBootstrap>
              </AuthProvider>
            </BrowserRouter>
          </TooltipProvider>
        </SettingsProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
