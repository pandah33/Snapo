import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Settings, Volume2, VolumeX, LogOut, RefreshCw, RotateCcw, Shield, Languages, Trash2, FileText, ChevronRight, ChevronLeft, User, Mail } from 'lucide-react';
import { useSettings } from '@/contexts/SettingsContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/safeClient';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useUserRole } from '@/hooks/useUserRole';
import { adminResetStreak, deleteAccount } from '@/lib/serverApi';
import { useTranslation } from '@/hooks/useTranslation';
import type { Language } from '@/locales';

export const SettingsSheet = () => {
  const { settings, setSoundEnabled, setLanguage } = useSettings();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const t = useTranslation();
  const [restarting, setRestarting] = useState(false);
  const [resettingStreak, setResettingStreak] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAccountView, setShowAccountView] = useState(false);
  const [showRequestDataInfo, setShowRequestDataInfo] = useState(false);
  const { isAdmin, isLoading: isLoadingRole } = useUserRole();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleRestartSession = async () => {
    setRestarting(true);
    try {
      console.log('[Settings] Restarting session...');

      // Refresh the session to get a new token
      const { data, error } = await supabase.auth.refreshSession();

      if (error) {
        console.error('[Settings] Refresh failed:', error);
        toast({
          title: 'Refresh Failed',
          description: error.message,
          variant: 'destructive',
        });
        return;
      }

      if (!data.session) {
        toast({
          title: 'No Session',
          description: 'Please log in again.',
          variant: 'destructive',
        });
        return;
      }

      console.log('[Settings] Session refreshed successfully');
      toast({
        title: 'Session Restarted',
        description: 'Your session has been refreshed. Reloading...',
      });

      // Wait a moment, then reload
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);

    } catch (err) {
      console.error('[Settings] Unexpected error:', err);
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Unknown error',
        variant: 'destructive',
      });
    } finally {
      setRestarting(false);
    }
  };

  const handleResetStreak = async () => {
    setResettingStreak(true);
    setShowResetConfirm(false);

    try {
      console.log('[Settings] Resetting streak and daily progress...');

      const result = await adminResetStreak();

      if (!result.success) {
        console.error('[Settings] Reset failed:', result.error);
        toast({
          title: 'Reset Failed',
          description: result.error || 'Failed to reset streak and progress',
          variant: 'destructive',
        });
        return;
      }

      console.log('[Settings] Reset successful:', result.profile);
      toast({
        title: 'Reset Successful',
        description: 'Your streak and daily progress have been reset. Reloading...',
      });

      // Wait a moment, then reload to refresh all UI components
      setTimeout(() => {
        window.location.href = '/';
      }, 1500);

    } catch (err) {
      console.error('[Settings] Unexpected error:', err);
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Unknown error',
        variant: 'destructive',
      });
    } finally {
      setResettingStreak(false);
    }
  };

  // GDPR: Delete user account and all data
  const handleDeleteAccount = async () => {
    setDeleting(true);
    setShowDeleteConfirm(false);

    try {
      console.log('[Settings] Deleting account...');
      const result = await deleteAccount();

      if (!result.success) {
        console.error('[Settings] Delete failed:', result.error);
        toast({
          title: t.settings.deleteError,
          description: result.error || 'Failed to delete account',
          variant: 'destructive',
        });
        return;
      }

      console.log('[Settings] Account deleted successfully');
      toast({
        title: t.settings.deleteSuccess,
        description: t.settings.deleteSuccessDesc,
      });

      // Sign out and redirect to landing page
      await signOut();
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    } catch (err) {
      console.error('[Settings] Delete error:', err);
      toast({
        title: t.settings.deleteError,
        description: err instanceof Error ? err.message : 'Unknown error',
        variant: 'destructive',
      });
    } finally {
      setDeleting(false);
    }
  };

  // Check if this is an admin user (server-side) or dev mode
  // SECURITY: Uses server-side role check instead of client-side email comparison
  const isDev = import.meta.env.DEV;
  const showRestartButton = isAdmin || isDev;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
          <Settings className="w-5 h-5 text-white/70" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="bg-background border-white/10">
        {/* Main Settings View */}
        {!showAccountView ? (
          <>
            <SheetHeader>
              <SheetTitle className="text-white">{t.settings.title}</SheetTitle>
            </SheetHeader>

            <div className="mt-6 space-y-6">
              {/* Sound toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {settings.soundEnabled ? (
                    <Volume2 className="w-5 h-5 text-primary" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-white/40" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-white">{t.settings.sound}</p>
                    <p className="text-xs text-white/50">{t.settings.soundDesc}</p>
                  </div>
                </div>
                <Switch
                  checked={settings.soundEnabled}
                  onCheckedChange={setSoundEnabled}
                />
              </div>

              {/* Language selector */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Languages className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-white">{t.settings.language}</p>
                    <p className="text-xs text-white/50">{t.settings.languageDesc}</p>
                  </div>
                </div>
                <Select value={settings.language} onValueChange={(value) => setLanguage(value as Language)}>
                  <SelectTrigger className="w-32 bg-white/5 border-white/10 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-background border-white/10">
                    <SelectItem value="en" className="text-white hover:bg-white/10 focus:bg-white/10">
                      {t.languages.en}
                    </SelectItem>
                    <SelectItem value="es" className="text-white hover:bg-white/10 focus:bg-white/10">
                      {t.languages.es}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Account navigation - only show if logged in */}
              {user && (
                <div className="pt-4 border-t border-white/10">
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-white/70 hover:text-white hover:bg-white/5"
                    onClick={() => setShowAccountView(true)}
                  >
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-primary" />
                      <div className="text-left">
                        <p className="text-sm font-medium text-white">{t.settings.account}</p>
                        <p className="text-xs text-white/50">{t.settings.accountDesc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/40" />
                  </Button>
                </div>
              )}

          {/* Admin-only section */}
          {user && isAdmin && !isLoadingRole && (
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-amber-500 mb-2 px-1">
                {t.admin.only}
              </p>
              {/* Admin Backoffice Link */}
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-amber-500 hover:text-amber-500 hover:bg-amber-500/10 mb-2"
                onClick={() => navigate('/admin')}
              >
                <Shield className="w-5 h-5" />
                Admin Backoffice
              </Button>
              {/* Reset streak button */}
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-amber-500 hover:text-amber-500 hover:bg-amber-500/10"
                onClick={() => setShowResetConfirm(true)}
                disabled={resettingStreak}
              >
                {resettingStreak ? (
                  <>
                    <RotateCcw className="w-5 h-5 animate-spin" />
                    {t.settings.resetting}
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-5 h-5" />
                    {t.admin.resetStreak}
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Restart session button - only for main account or dev mode */}
          {user && showRestartButton && (
            <div className={isAdmin && !isLoadingRole ? "pt-2" : "pt-4 border-t border-white/10"}>
              {isDev && (
                <p className="text-xs text-yellow-500 mb-2 px-1">
                  [DEV MODE: Restart button visible]
                </p>
              )}
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-primary hover:text-primary hover:bg-primary/10"
                onClick={handleRestartSession}
                disabled={restarting}
              >
                {restarting ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    {t.settings.restarting}
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5" />
                    {t.settings.restartSession}
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Sign out button - only show if logged in */}
          {user && (
            <div className={showRestartButton ? "pt-2" : "pt-4 border-t border-white/10"}>
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={handleSignOut}
              >
                <LogOut className="w-5 h-5" />
                {t.settings.signOut}
              </Button>
            </div>
          )}
            </div>
          </>
        ) : (
          /* Account Sub-View */
          <>
            <SheetHeader>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1 -ml-1 text-white/70 hover:text-white hover:bg-white/10"
                  onClick={() => setShowAccountView(false)}
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <SheetTitle className="text-white">{t.settings.accountTitle}</SheetTitle>
              </div>
            </SheetHeader>

            <div className="mt-6 space-y-4">
              {/* Privacy Policy link */}
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-white/70 hover:text-white hover:bg-white/5"
                onClick={() => navigate('/privacy')}
              >
                <FileText className="w-5 h-5" />
                <div className="text-left">
                  <p className="text-sm font-medium text-white">{t.settings.privacyPolicy}</p>
                  <p className="text-xs text-white/50">{t.settings.privacyPolicyDesc}</p>
                </div>
              </Button>

              {/* Request data button */}
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-white/70 hover:text-white hover:bg-white/5"
                onClick={() => setShowRequestDataInfo(true)}
              >
                <Mail className="w-5 h-5" />
                <div className="text-left">
                  <p className="text-sm font-medium text-white">{t.settings.requestData}</p>
                  <p className="text-xs text-white/50">{t.settings.requestDataDesc}</p>
                </div>
              </Button>

              {/* Delete account button */}
              <div className="pt-4 border-t border-white/10">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => setShowDeleteConfirm(true)}
                  disabled={deleting}
                >
                  {deleting ? (
                    <>
                      <Trash2 className="w-5 h-5 animate-pulse" />
                      <div className="text-left">
                        <p className="text-sm font-medium">{t.settings.deleting}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-5 h-5" />
                      <div className="text-left">
                        <p className="text-sm font-medium">{t.settings.deleteAccount}</p>
                        <p className="text-xs text-destructive/70">{t.settings.deleteAccountDesc}</p>
                      </div>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>

      {/* Confirmation dialog for admin reset */}
      <AlertDialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <AlertDialogContent className="bg-background border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              {t.admin.resetConfirmTitle}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/70">
              {t.admin.resetConfirmDesc}
              <p className="mt-3 font-medium text-amber-500">
                {t.admin.resetWarning}
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 hover:bg-white/10 text-white border-white/10">
              {t.cancel}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleResetStreak}
              className="bg-amber-500 hover:bg-amber-600 text-white"
            >
              {t.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Confirmation dialog for account deletion */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent className="bg-background border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              {t.settings.deleteConfirmTitle}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/70">
              {t.settings.deleteConfirmDesc}
              <p className="mt-3 font-medium text-destructive">
                {t.settings.deleteConfirmWarning}
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 hover:bg-white/10 text-white border-white/10">
              {t.cancel}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAccount}
              className="bg-destructive hover:bg-destructive/90 text-white"
            >
              {t.settings.deletePermanently}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Request data info dialog */}
      <AlertDialog open={showRequestDataInfo} onOpenChange={setShowRequestDataInfo}>
        <AlertDialogContent className="bg-background border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              {t.settings.requestDataInfoTitle}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/70">
              {t.settings.requestDataInfo}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 hover:bg-white/10 text-white border-white/10">
              {t.confirm}
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Sheet>
  );
};
