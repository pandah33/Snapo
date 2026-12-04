/**
 * AdminResetKeyboard Component
 *
 * ADMIN-ONLY keyboard shortcut handler for daily reset
 *
 * TRIGGER: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows/Linux)
 *
 * SECURITY:
 * - Only renders for users with admin role (checked server-side)
 * - Hidden from normal users (not discoverable)
 * - Server validates admin status before executing reset
 *
 * BEHAVIOR:
 * - Shows confirmation toast on successful reset
 * - Shows error toast if user is not admin
 * - Provides feedback on reset status
 */

import { useEffect, useCallback } from 'react'
import { useUserRole } from '@/hooks/useUserRole'
import { adminResetDailyLimit } from '@/lib/serverApi'
import { useToast } from '@/hooks/use-toast'

interface AdminResetKeyboardProps {
  onResetComplete?: () => void
}

export function AdminResetKeyboard({ onResetComplete }: AdminResetKeyboardProps) {
  const { isAdmin, isLoading } = useUserRole()
  const { toast } = useToast()

  const handleAdminReset = useCallback(async () => {
    // Only admins can trigger this
    if (!isAdmin) {
      console.warn('[AdminReset] Non-admin user attempted reset')
      return
    }

    try {
      console.log('[AdminReset] Triggering daily limit reset...')

      const result = await adminResetDailyLimit()

      if (result.success) {
        toast({
          title: '🔄 Daily Limit Reset (Admin)',
          description: 'Daily hand limit has been reset. Streaks and XP are preserved.',
          variant: 'default',
        })

        // Notify parent component to reload data
        if (onResetComplete) {
          onResetComplete()
        }
      } else {
        toast({
          title: '❌ Reset Failed',
          description: result.error || 'Failed to reset daily limit',
          variant: 'destructive',
        })
      }
    } catch (err) {
      console.error('[AdminReset] Error:', err)
      toast({
        title: '❌ Reset Error',
        description: err instanceof Error ? err.message : 'Unknown error',
        variant: 'destructive',
      })
    }
  }, [isAdmin, toast, onResetComplete])

  useEffect(() => {
    // Don't set up keyboard listener if not admin or still loading
    if (isLoading || !isAdmin) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      // Check for Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows/Linux)
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
      const modifierKey = isMac ? event.metaKey : event.ctrlKey

      if (modifierKey && event.shiftKey && event.key.toLowerCase() === 'r') {
        event.preventDefault() // Prevent browser reload
        handleAdminReset()
      }
    }

    // Add keyboard listener
    window.addEventListener('keydown', handleKeyDown)

    // Log that admin mode is active (only in console, not visible to users)
    console.log('[AdminReset] Keyboard shortcut active: Cmd/Ctrl+Shift+R')

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAdmin, isLoading, handleAdminReset])

  // This component doesn't render anything visible
  // It only listens for keyboard shortcuts
  return null
}
