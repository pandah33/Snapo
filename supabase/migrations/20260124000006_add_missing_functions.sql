-- ============================================================================
-- ADD MISSING CRITICAL DATABASE FUNCTIONS
-- Migration: 20260124000006_add_missing_functions.sql
-- Purpose: Add all required RPC functions and triggers that were missing from fresh_start
-- ============================================================================

-- Drop existing functions to avoid signature conflicts
DROP FUNCTION IF EXISTS public.get_user_current_date(UUID);
DROP FUNCTION IF EXISTS public.check_daily_limit_reached(UUID);
DROP FUNCTION IF EXISTS public.increment_hands_today();
DROP FUNCTION IF EXISTS public.update_user_streak();
DROP FUNCTION IF EXISTS public.admin_reset_daily_limit();
DROP FUNCTION IF EXISTS public.admin_reset_streak_and_progress();
DROP FUNCTION IF EXISTS public.export_user_data();

-- ============================================================================
-- 1. TIMEZONE-AWARE DATE HELPER
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_user_current_date(p_user_id UUID)
RETURNS DATE
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    v_timezone TEXT;
    v_current_date DATE;
BEGIN
    -- Get user's timezone
    SELECT timezone INTO v_timezone
    FROM public.profiles
    WHERE id = p_user_id;

    -- If no timezone found, default to UTC
    IF v_timezone IS NULL THEN
        v_timezone := 'UTC';
    END IF;

    -- Get current date in user's timezone
    v_current_date := (CURRENT_TIMESTAMP AT TIME ZONE v_timezone)::DATE;

    RETURN v_current_date;
END;
$$;

COMMENT ON FUNCTION public.get_user_current_date(UUID) IS
'Returns the current date in the user''s local timezone. Server-side, deterministic.';

GRANT EXECUTE ON FUNCTION public.get_user_current_date(UUID) TO authenticated;

-- ============================================================================
-- 2. CHECK DAILY LIMIT (REQUIRED BY GENERATE-SPOTS EDGE FUNCTION)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.check_daily_limit_reached(p_user_id UUID)
RETURNS BOOLEAN
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    v_hands_today INTEGER;
    v_last_hand_date DATE;
    v_today DATE;
    v_is_admin BOOLEAN;
BEGIN
    -- Get current date in user's timezone
    v_today := get_user_current_date(p_user_id);

    -- Check if user is admin
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = p_user_id
          AND role = 'admin'
    ) INTO v_is_admin;

    -- Admins have no daily limit (for testing)
    IF v_is_admin THEN
        RETURN FALSE;
    END IF;

    -- Get user's current daily progress
    SELECT hands_today, last_hand_date
    INTO v_hands_today, v_last_hand_date
    FROM public.profiles
    WHERE id = p_user_id;

    -- If last_hand_date is not today, counter will reset on next hand (not reached)
    IF v_last_hand_date IS NULL OR v_last_hand_date < v_today THEN
        RETURN FALSE;
    END IF;

    -- If hands_today >= 50 AND it's still the same day, limit is reached
    RETURN v_hands_today >= 50;
END;
$$;

COMMENT ON FUNCTION public.check_daily_limit_reached(UUID) IS
'Returns TRUE if user has reached their 50-hand daily limit (LOCKED_TODAY state).
Admin users always return FALSE (no limit).
Uses user-local timezone for day calculation.';

GRANT EXECUTE ON FUNCTION public.check_daily_limit_reached(UUID) TO authenticated, anon, service_role;

-- ============================================================================
-- 3. INCREMENT HANDS TODAY TRIGGER
-- ============================================================================

CREATE OR REPLACE FUNCTION public.increment_hands_today()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    v_user_id UUID;
    v_last_date DATE;
    v_hands_today INTEGER;
    v_is_admin BOOLEAN;
    v_today DATE;
BEGIN
    -- Only process if user_action is being set (hand is being answered)
    IF OLD.user_action IS NULL AND NEW.user_action IS NOT NULL THEN
        v_user_id := NEW.user_id;

        -- Get current date in user's timezone
        v_today := get_user_current_date(v_user_id);

        -- Check if user is admin
        SELECT EXISTS (
            SELECT 1
            FROM public.user_roles
            WHERE user_id = v_user_id
              AND role = 'admin'
        ) INTO v_is_admin;

        -- Tag admin actions
        IF v_is_admin THEN
            NEW.is_admin_action := TRUE;
        END IF;

        -- Get current hands_today and last_hand_date
        SELECT last_hand_date, hands_today
        INTO v_last_date, v_hands_today
        FROM public.profiles
        WHERE id = v_user_id;

        -- If last_hand_date is not today (in user's timezone), reset to 1
        -- Otherwise increment
        IF v_last_date IS NULL OR v_last_date < v_today THEN
            UPDATE public.profiles
            SET
                hands_today = 1,
                last_hand_date = v_today,
                updated_at = timezone('utc'::text, now())
            WHERE id = v_user_id;
        ELSE
            UPDATE public.profiles
            SET
                hands_today = hands_today + 1,
                last_hand_date = v_today,
                updated_at = timezone('utc'::text, now())
            WHERE id = v_user_id;
        END IF;
    END IF;

    RETURN NEW;
END;
$$;

COMMENT ON FUNCTION public.increment_hands_today() IS
'Trigger function that increments hands_today counter using user-local timezone.
Automatically resets counter on day rollover (user-local midnight).';

-- Create the trigger if it doesn't exist
DROP TRIGGER IF EXISTS increment_hands_today_trigger ON public.game_hands;
CREATE TRIGGER increment_hands_today_trigger
    BEFORE UPDATE ON public.game_hands
    FOR EACH ROW
    EXECUTE FUNCTION public.increment_hands_today();

-- ============================================================================
-- 4. UPDATE USER STREAK TRIGGER
-- ============================================================================

CREATE OR REPLACE FUNCTION public.update_user_streak()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    v_profile RECORD;
    v_today DATE;
    v_yesterday DATE;
    v_new_current_streak INTEGER;
    v_new_best_streak INTEGER;
    v_is_admin BOOLEAN;
BEGIN
    -- Only update when a hand is answered (user_action is set)
    IF NEW.user_action IS NOT NULL AND NEW.answered_at IS NOT NULL THEN

        -- Get current date in user's timezone
        v_today := get_user_current_date(NEW.user_id);
        v_yesterday := v_today - INTERVAL '1 day';

        -- Check if user is admin (admins are excluded from streaks/analytics)
        SELECT EXISTS (
            SELECT 1
            FROM public.user_roles
            WHERE user_id = NEW.user_id
              AND role = 'admin'
        ) INTO v_is_admin;

        -- Skip streak update for admin users
        IF v_is_admin THEN
            RETURN NEW;
        END IF;

        -- Get user's current profile data
        SELECT
            current_streak,
            best_streak,
            last_session_date,
            last_completed_day,
            hands_today
        INTO v_profile
        FROM public.profiles
        WHERE id = NEW.user_id;

        -- If no profile found, skip (shouldn't happen due to FK constraint)
        IF NOT FOUND THEN
            RETURN NEW;
        END IF;

        -- CRITICAL: Only award streak if user has completed 50/50 hands today
        -- AND hasn't already been awarded for today
        IF v_profile.hands_today >= 50 AND
           (v_profile.last_completed_day IS NULL OR v_profile.last_completed_day < v_today) THEN

            -- User just completed their 50th hand for the day
            -- Calculate new streak based on last_completed_day (not last_session_date)

            IF v_profile.last_completed_day IS NULL THEN
                -- First time completing 50 hands
                v_new_current_streak := 1;

            ELSIF v_profile.last_completed_day = v_yesterday THEN
                -- Completed 50 hands yesterday - continue streak
                v_new_current_streak := v_profile.current_streak + 1;

            ELSE
                -- Gap in 50-hand completions - reset streak
                v_new_current_streak := 1;
            END IF;

            -- Update best streak if current streak is higher
            v_new_best_streak := GREATEST(
                COALESCE(v_profile.best_streak, 0),
                v_new_current_streak
            );

            -- Update the profile with new streak data
            UPDATE public.profiles
            SET
                current_streak = v_new_current_streak,
                best_streak = v_new_best_streak,
                last_completed_day = v_today,
                last_session_date = v_today,
                xp_awarded_today = true,
                xp_awarded_at = now(),
                xp = xp + 100, -- Award 100 XP for daily completion
                updated_at = timezone('utc'::text, now())
            WHERE id = NEW.user_id;

        ELSE
            -- User hasn't completed 50 hands yet, or already awarded today
            -- Just update last_session_date if needed
            IF v_profile.last_session_date IS NULL OR v_profile.last_session_date < v_today THEN
                UPDATE public.profiles
                SET
                    last_session_date = v_today,
                    updated_at = timezone('utc'::text, now())
                WHERE id = NEW.user_id;
            END IF;
        END IF;

    END IF;

    RETURN NEW;
END;
$$;

COMMENT ON FUNCTION public.update_user_streak() IS
'Trigger function that awards streaks and XP when user completes 50/50 hands per day.
Uses user-local timezone for all day calculations.

INVARIANTS ENFORCED:
- Streaks only increment on 50/50 daily completion (user-local days)
- XP awarded once per calendar day (user-local)
- Admin users never receive streaks or XP
- Missing a day (no 50/50 completion) resets streak
- Multiple completions same day do not award streak/XP again';

-- Create the trigger if it doesn't exist
DROP TRIGGER IF EXISTS update_user_streak_trigger ON public.game_hands;
CREATE TRIGGER update_user_streak_trigger
    AFTER UPDATE ON public.game_hands
    FOR EACH ROW
    EXECUTE FUNCTION public.update_user_streak();

-- ============================================================================
-- 5. ADMIN RESET DAILY LIMIT
-- ============================================================================

CREATE OR REPLACE FUNCTION public.admin_reset_daily_limit()
RETURNS JSON
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    v_user_id UUID;
    v_is_admin BOOLEAN;
BEGIN
    -- Get authenticated user ID
    v_user_id := auth.uid();

    IF v_user_id IS NULL THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Not authenticated'
        );
    END IF;

    -- Check if user is admin
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = v_user_id
          AND role = 'admin'
    ) INTO v_is_admin;

    IF NOT v_is_admin THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Unauthorized: admin role required'
        );
    END IF;

    -- Reset daily limit (timezone-aware dates will auto-update on next hand)
    UPDATE public.profiles
    SET
        hands_today = 0,
        last_hand_date = NULL,
        updated_at = timezone('utc'::text, now())
    WHERE id = v_user_id;

    RETURN json_build_object(
        'success', true,
        'message', 'Daily limit reset successfully'
    );
END;
$$;

COMMENT ON FUNCTION public.admin_reset_daily_limit() IS
'Admin-only RPC to reset daily hand counter. Preserves streak, XP, and other progression data.';

GRANT EXECUTE ON FUNCTION public.admin_reset_daily_limit() TO authenticated;

-- ============================================================================
-- 6. ADMIN RESET STREAK AND PROGRESS
-- ============================================================================

CREATE OR REPLACE FUNCTION public.admin_reset_streak_and_progress()
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  requesting_user_id uuid;
  is_admin boolean;
  result json;
  profile_record RECORD;
BEGIN
  -- Get the requesting user's ID from auth context
  requesting_user_id := auth.uid();

  -- Check if user is authenticated
  IF requesting_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated'
      USING HINT = 'User must be logged in',
            ERRCODE = '42501'; -- insufficient_privilege
  END IF;

  -- Check if user has admin role (SERVER-SIDE ONLY)
  SELECT public.has_role('admin'::public.app_role, requesting_user_id) INTO is_admin;

  IF NOT is_admin THEN
    RAISE EXCEPTION 'Access denied: Admin role required'
      USING HINT = 'Only users with admin role can reset streak and progress',
            ERRCODE = '42501'; -- insufficient_privilege
  END IF;

  -- Reset daily progress AND streak
  -- NEVER touch: best_streak, xp, total_sessions
  UPDATE public.profiles
  SET
    hands_today = 0,
    last_hand_date = NULL,
    current_streak = 0,
    last_session_date = NULL,
    updated_at = NOW()
  WHERE id = requesting_user_id
  RETURNING
    hands_today,
    last_hand_date,
    current_streak,
    best_streak,
    last_session_date,
    xp
  INTO profile_record;

  -- Verify update actually happened
  IF NOT FOUND THEN
    RETURN json_build_object(
      'success', false,
      'error', 'Profile not found or update failed',
      'user_id', requesting_user_id
    );
  END IF;

  -- Return success response with updated values
  SELECT json_build_object(
    'success', true,
    'user_id', requesting_user_id,
    'reset_at', NOW(),
    'message', 'Streak and daily progress reset successfully (admin only)',
    'profile', json_build_object(
      'hands_today', profile_record.hands_today,
      'last_hand_date', profile_record.last_hand_date,
      'current_streak', profile_record.current_streak,
      'best_streak', profile_record.best_streak,
      'last_session_date', profile_record.last_session_date,
      'xp', profile_record.xp
    )
  ) INTO result;

  RETURN result;

EXCEPTION
  WHEN insufficient_privilege THEN
    -- Return proper error for non-admin users
    RETURN json_build_object(
      'success', false,
      'error', 'Access denied',
      'message', 'Admin role required'
    );
  WHEN OTHERS THEN
    -- Catch any other errors
    RETURN json_build_object(
      'success', false,
      'error', SQLERRM
    );
END;
$$;

COMMENT ON FUNCTION public.admin_reset_streak_and_progress() IS
'Admin-only function to reset streak AND daily progress. Does NOT affect best_streak, xp, or total_sessions.';

GRANT EXECUTE ON FUNCTION public.admin_reset_streak_and_progress() TO authenticated;

-- ============================================================================
-- 7. EXPORT USER DATA (GDPR)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.export_user_data()
RETURNS JSON
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    v_user_id UUID;
    v_export JSON;
    v_profile JSON;
    v_game_hands JSON;
    v_sessions JSON;
BEGIN
    -- Get authenticated user ID
    v_user_id := auth.uid();

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Not authenticated';
    END IF;

    -- Export profile data
    SELECT json_build_object(
        'created_at', p.created_at,
        'updated_at', p.updated_at,
        'current_streak', p.current_streak,
        'best_streak', p.best_streak,
        'total_sessions', p.total_sessions,
        'last_session_date', p.last_session_date,
        'xp', p.xp,
        'hands_today', p.hands_today,
        'last_hand_date', p.last_hand_date,
        'timezone', p.timezone
    )
    INTO v_profile
    FROM public.profiles p
    WHERE p.id = v_user_id;

    -- Export game hands (training history)
    SELECT COALESCE(json_agg(json_build_object(
        'created_at', gh.created_at,
        'answered_at', gh.answered_at,
        'spot_type', gh.spot_type,
        'hand_notation', gh.hand_notation,
        'hero_position', gh.hero_position,
        'villain_position', gh.villain_position,
        'stack_bb', gh.stack_bb,
        'correct_action', gh.correct_action,
        'user_action', gh.user_action,
        'is_correct', gh.is_correct
    ) ORDER BY gh.created_at DESC), '[]'::json)
    INTO v_game_hands
    FROM public.game_hands gh
    WHERE gh.user_id = v_user_id;

    -- Export sessions
    SELECT COALESCE(json_agg(json_build_object(
        'created_at', s.created_at,
        'session_date', s.session_date,
        'completed', s.completed,
        'score', s.score
    ) ORDER BY s.created_at DESC), '[]'::json)
    INTO v_sessions
    FROM public.sessions s
    WHERE s.user_id = v_user_id;

    -- Build complete export
    v_export := json_build_object(
        'export_date', NOW(),
        'user_id', v_user_id,
        'profile', v_profile,
        'game_hands', v_game_hands,
        'sessions', v_sessions
    );

    RETURN v_export;
END;
$$;

COMMENT ON FUNCTION public.export_user_data() IS
'GDPR data export function. Returns all user data as JSON.';

GRANT EXECUTE ON FUNCTION public.export_user_data() TO authenticated;

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

-- Summary of functions added:
-- ✅ get_user_current_date() - Timezone-aware date helper
-- ✅ check_daily_limit_reached() - Required by generate-spots Edge Function
-- ✅ increment_hands_today() - Trigger for hand counting
-- ✅ update_user_streak() - Trigger for streak/XP awarding
-- ✅ admin_reset_daily_limit() - Admin function
-- ✅ admin_reset_streak_and_progress() - Admin function
-- ✅ export_user_data() - GDPR export function
