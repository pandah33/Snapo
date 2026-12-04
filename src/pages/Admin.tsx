import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRole } from '@/hooks/useUserRole';
import { supabase } from '@/integrations/supabase/safeClient';
import { ChevronLeft, Users, Calendar, Trash2, RefreshCw, Shield, Bug } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { useToast } from '@/hooks/use-toast';

interface UserStats {
  id: string;
  current_streak: number | null;
  best_streak: number | null;
  total_sessions: number | null;
  hands_today: number | null;
  created_at: string | null;
}

interface AdminStats {
  totalUsers: number;
  totalSessions: number;
  activeToday: number;
}

const Admin = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, isLoading: roleLoading } = useUserRole();
  const { toast } = useToast();

  const [users, setUsers] = useState<UserStats[]>([]);
  const [stats, setStats] = useState<AdminStats>({ totalUsers: 0, totalSessions: 0, activeToday: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Load admin data
  const loadAdminData = useCallback(async () => {
    try {
      // Get all profiles (admin RLS policy required)
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, current_streak, best_streak, total_sessions, hands_today, created_at')
        .order('created_at', { ascending: false });

      if (profilesError) {
        console.error('Failed to load profiles:', profilesError);
        toast({
          title: 'Error',
          description: 'Failed to load user data. Make sure you have admin access.',
          variant: 'destructive',
        });
        return;
      }

      // Get session count
      const { count: sessionCount, error: sessionError } = await supabase
        .from('sessions')
        .select('*', { count: 'exact', head: true });

      if (sessionError) {
        console.error('Failed to count sessions:', sessionError);
      }

      // Calculate stats
      const today = new Date().toISOString().split('T')[0];
      const activeToday = profiles?.filter(p => (p.hands_today ?? 0) > 0).length || 0;

      setUsers(profiles || []);
      setStats({
        totalUsers: profiles?.length || 0,
        totalSessions: sessionCount || 0,
        activeToday,
      });
    } catch (err) {
      console.error('Error loading admin data:', err);
      toast({
        title: 'Error',
        description: 'Failed to load admin data.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [toast]);

  // Initial load
  useEffect(() => {
    if (!authLoading && !roleLoading) {
      if (!user) {
        navigate('/auth', { replace: true });
        return;
      }
      if (!isAdmin) {
        toast({
          title: 'Access Denied',
          description: 'You do not have admin privileges.',
          variant: 'destructive',
        });
        navigate('/', { replace: true });
        return;
      }
      loadAdminData();
    }
  }, [user, isAdmin, authLoading, roleLoading, navigate, toast, loadAdminData]);

  // Handle refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    await loadAdminData();
  };

  // Handle delete user - Not implemented yet (requires service role)
  const handleDeleteUser = async () => {
    toast({
      title: 'Not Available',
      description: 'User deletion is not yet implemented.',
      variant: 'destructive',
    });
    setDeleteUserId(null);
  };

  // Format date
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (authLoading || roleLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-850 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse text-primary font-arcade text-xl mb-2">SNAPO</div>
          <p className="text-gray-500 text-sm">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#0a0f14] to-gray-900 text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-500 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-500" />
              <h1 className="font-arcade text-lg tracking-wider text-primary">ADMIN</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/admin/debug')}
              className="text-gray-400 hover:text-white"
              title="Debug admin access issues"
            >
              <Bug className="w-4 h-4 mr-2" />
              Debug
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              disabled={refreshing}
              className="text-gray-400 hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-800/50 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-sm text-gray-400">Total Users</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.totalUsers}</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-accent" />
              <span className="text-sm text-gray-400">Total Sessions</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.totalSessions}</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-400">Active Today</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.activeToday}</div>
          </div>
        </div>

        {/* Users List */}
        <div className="bg-gray-800/30 rounded-xl border border-white/10 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10">
            <h2 className="font-semibold text-white">Users ({users.length})</h2>
          </div>
          <div className="divide-y divide-white/5">
            {users.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-500">
                No users found
              </div>
            ) : (
              users.map((u) => (
                <div
                  key={u.id}
                  className="px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white truncate">
                        {u.id.slice(0, 8)}...
                      </span>
                      {u.id === user?.id && (
                        <span className="px-1.5 py-0.5 text-[10px] bg-primary/20 text-primary rounded">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                      <span>Days: {u.current_streak ?? 0}</span>
                      <span>Best Days: {u.best_streak ?? 0}</span>
                      <span>Today: {u.hands_today ?? 0}</span>
                      <span>Joined: {u.created_at ? formatDate(u.created_at) : 'N/A'}</span>
                    </div>
                  </div>
                  {u.id !== user?.id && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeleteUserId(u.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10 ml-4"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteUserId} onOpenChange={(open) => !open && setDeleteUserId(null)}>
        <AlertDialogContent className="bg-gray-900 border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Delete User?</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This will permanently delete the user account and all their data including:
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Profile and streak history</li>
                <li>All training sessions</li>
                <li>Game hands and statistics</li>
              </ul>
              <p className="mt-3 font-medium text-red-400">
                This action cannot be undone.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 hover:bg-white/10 text-white border-white/10">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteUser}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {deleting ? 'Deleting...' : 'Delete User'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Admin;
