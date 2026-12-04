/**
 * useUserRole Hook
 *
 * SECURITY: Checks user role from DATABASE (server-side)
 * NEVER trust client-side role determination
 *
 * Returns:
 * - isAdmin: boolean (true if user has admin role)
 * - isLoading: boolean (while checking role)
 * - error: Error | null (if role check fails)
 */

import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/safeClient'

interface UserRoleState {
  isAdmin: boolean
  isLoading: boolean
  error: Error | null
}

export function useUserRole(): UserRoleState {
  const [state, setState] = useState<UserRoleState>({
    isAdmin: false,
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    let mounted = true

    async function checkUserRole() {
      try {
        // Get current user
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser()

        if (authError || !user) {
          if (mounted) {
            setState({
              isAdmin: false,
              isLoading: false,
              error: authError || new Error('Not authenticated'),
            })
          }
          return
        }

        // Call server-side function to check admin role
        // CRITICAL: This uses has_role() which checks the user_roles table server-side
        // NOTE: has_role signature is has_role(_role app_role, _user_id UUID)
        const { data, error } = await supabase.rpc('has_role', {
          _role: 'admin',
          _user_id: user.id,
        })

        if (error) {
          console.error('Error checking user role:', error)
          if (mounted) {
            setState({
              isAdmin: false,
              isLoading: false,
              error,
            })
          }
          return
        }

        if (mounted) {
          setState({
            isAdmin: data === true,
            isLoading: false,
            error: null,
          })
        }
      } catch (err) {
        console.error('Unexpected error checking user role:', err)
        if (mounted) {
          setState({
            isAdmin: false,
            isLoading: false,
            error: err instanceof Error ? err : new Error('Unknown error'),
          })
        }
      }
    }

    checkUserRole()

    return () => {
      mounted = false
    }
  }, [])

  return state
}
