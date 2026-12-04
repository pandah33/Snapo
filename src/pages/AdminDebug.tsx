/**
 * Admin Debug Page
 *
 * This page helps diagnose admin access issues by showing:
 * 1. Current user info
 * 2. Admin role status from database
 * 3. RLS policy check results
 * 4. What data the user can actually access
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/safeClient';
import { ChevronLeft, Shield, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DebugInfo {
  userId: string | null;
  userEmail: string | null;
  hasRoleCheck: boolean | null;
  adminRoleInDb: boolean | null;
  canViewOwnProfile: boolean | null;
  canViewAllProfiles: boolean | null;
  profilesCount: number | null;
  error: string | null;
}

const AdminDebug = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [debug, setDebug] = useState<DebugInfo>({
    userId: null,
    userEmail: null,
    hasRoleCheck: null,
    adminRoleInDb: null,
    canViewOwnProfile: null,
    canViewAllProfiles: null,
    profilesCount: null,
    error: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && user) {
      runDiagnostics();
    } else if (!authLoading && !user) {
      navigate('/auth', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const runDiagnostics = async () => {
    if (!user) return;

    setLoading(true);
    const results: DebugInfo = {
      userId: user.id,
      userEmail: user.email || null,
      hasRoleCheck: null,
      adminRoleInDb: null,
      canViewOwnProfile: null,
      canViewAllProfiles: null,
      profilesCount: null,
      error: null,
    };

    try {
      // Test 1: Check has_role() function
      const { data: hasRoleData, error: hasRoleError } = await supabase.rpc('has_role', {
        _role: 'admin',
        _user_id: user.id,
      });

      if (hasRoleError) {
        results.error = `has_role() error: ${hasRoleError.message}`;
      } else {
        results.hasRoleCheck = hasRoleData === true;
      }

      // Test 2: Check admin role directly in database
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();

      if (roleError) {
        if (roleError.code === 'PGRST116') {
          // No rows returned - user doesn't have admin role
          results.adminRoleInDb = false;
        } else {
          results.error = `user_roles query error: ${roleError.message}`;
        }
      } else {
        results.adminRoleInDb = roleData?.role === 'admin';
      }

      // Test 3: Check if user can view their own profile
      const { data: ownProfile, error: ownProfileError } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .single();

      results.canViewOwnProfile = !ownProfileError && ownProfile !== null;

      // Test 4: Check if user can view all profiles
      const { data: allProfiles, error: allProfilesError } = await supabase
        .from('profiles')
        .select('id');

      if (allProfilesError) {
        results.canViewAllProfiles = false;
        results.profilesCount = 0;
      } else {
        results.canViewAllProfiles = allProfiles && allProfiles.length > 1;
        results.profilesCount = allProfiles?.length || 0;
      }

    } catch (err) {
      results.error = `Unexpected error: ${err instanceof Error ? err.message : String(err)}`;
    }

    setDebug(results);
    setLoading(false);
  };

  const StatusIcon = ({ status }: { status: boolean | null }) => {
    if (status === null) return <AlertCircle className="w-5 h-5 text-gray-400" />;
    if (status) return <CheckCircle className="w-5 h-5 text-green-500" />;
    return <XCircle className="w-5 h-5 text-red-500" />;
  };

  const StatusText = ({ status }: { status: boolean | null }) => {
    if (status === null) return <span className="text-gray-400">Unknown</span>;
    if (status) return <span className="text-green-500">✓ Pass</span>;
    return <span className="text-red-500">✗ Fail</span>;
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-850 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse text-primary font-arcade text-xl mb-2">SNAPO</div>
          <p className="text-gray-500 text-sm">Running diagnostics...</p>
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
              <h1 className="font-arcade text-lg tracking-wider text-primary">ADMIN DEBUG</h1>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={runDiagnostics}
            className="text-gray-400 hover:text-white"
          >
            Re-run Tests
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* User Info */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-white/10">
          <h2 className="text-lg font-semibold mb-4 text-white">User Information</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">User ID:</span>
              <span className="text-white font-mono">{debug.userId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Email:</span>
              <span className="text-white">{debug.userEmail}</span>
            </div>
          </div>
        </div>

        {/* Diagnostic Results */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-white/10">
          <h2 className="text-lg font-semibold mb-4 text-white">Diagnostic Results</h2>
          <div className="space-y-4">
            {/* Test 1: has_role() function */}
            <div className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-lg">
              <StatusIcon status={debug.hasRoleCheck} />
              <div className="flex-1">
                <div className="font-medium text-white">has_role() Function Check</div>
                <div className="text-sm text-gray-400 mt-1">
                  Tests if <code className="text-primary">has_role('admin', user_id)</code> returns true
                </div>
                <div className="mt-2">
                  <StatusText status={debug.hasRoleCheck} />
                </div>
              </div>
            </div>

            {/* Test 2: Admin role in database */}
            <div className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-lg">
              <StatusIcon status={debug.adminRoleInDb} />
              <div className="flex-1">
                <div className="font-medium text-white">Admin Role in Database</div>
                <div className="text-sm text-gray-400 mt-1">
                  Checks if user has 'admin' entry in <code className="text-primary">user_roles</code> table
                </div>
                <div className="mt-2">
                  <StatusText status={debug.adminRoleInDb} />
                </div>
              </div>
            </div>

            {/* Test 3: Can view own profile */}
            <div className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-lg">
              <StatusIcon status={debug.canViewOwnProfile} />
              <div className="flex-1">
                <div className="font-medium text-white">Can View Own Profile</div>
                <div className="text-sm text-gray-400 mt-1">
                  Tests basic RLS policy: "Users can view their own profile"
                </div>
                <div className="mt-2">
                  <StatusText status={debug.canViewOwnProfile} />
                </div>
              </div>
            </div>

            {/* Test 4: Can view all profiles */}
            <div className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-lg">
              <StatusIcon status={debug.canViewAllProfiles} />
              <div className="flex-1">
                <div className="font-medium text-white">Can View All Profiles</div>
                <div className="text-sm text-gray-400 mt-1">
                  Tests admin RLS policy: "Admins can view all profiles"
                </div>
                <div className="mt-2">
                  <StatusText status={debug.canViewAllProfiles} />
                  {debug.profilesCount !== null && (
                    <span className="ml-3 text-gray-400">
                      ({debug.profilesCount} profile{debug.profilesCount !== 1 ? 's' : ''} visible)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {debug.error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-red-400">Error Detected</div>
                <div className="text-sm text-red-300 mt-1">{debug.error}</div>
              </div>
            </div>
          </div>
        )}

        {/* Diagnosis */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-white/10">
          <h2 className="text-lg font-semibold mb-4 text-white">Diagnosis</h2>
          <div className="text-sm text-gray-300 space-y-3">
            {debug.hasRoleCheck === false && debug.adminRoleInDb === false && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <div className="font-medium text-red-400 mb-2">❌ Admin Role Not Assigned</div>
                <p className="text-red-300">
                  Your account does not have the admin role in the database. The migrations may not have
                  assigned the role correctly, or you signed up after the migration ran.
                </p>
                <p className="text-red-300 mt-2">
                  <strong>Fix:</strong> Apply the new migration files that were just created to properly
                  assign your admin role.
                </p>
              </div>
            )}

            {debug.hasRoleCheck === true && debug.canViewAllProfiles === false && (
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <div className="font-medium text-yellow-400 mb-2">⚠️ RLS Policy Issue</div>
                <p className="text-yellow-300">
                  You have the admin role, but the RLS policy is not granting access to all profiles.
                  This suggests a policy configuration issue.
                </p>
              </div>
            )}

            {debug.hasRoleCheck === true && debug.canViewAllProfiles === true && (
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="font-medium text-green-400 mb-2">✅ Admin Access Working</div>
                <p className="text-green-300">
                  All tests passed! You have proper admin access and can view all user data.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            onClick={() => navigate('/admin')}
            className="flex-1"
            disabled={!debug.canViewAllProfiles}
          >
            Go to Admin Panel
          </Button>
          <Button
            onClick={runDiagnostics}
            variant="outline"
            className="flex-1"
          >
            Re-run Diagnostics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdminDebug;
