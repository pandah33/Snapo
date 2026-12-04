-- ============================================================================
-- ADD POSTFLOP DAILY LIMIT TRACKING
-- Migration: 20260124000007_add_postflop_daily_limit.sql
-- Purpose: Add separate 50 hands/day limit for postflop training mode
-- ============================================================================

-- ============================================================================
-- 1. ADD POSTFLOP COLUMNS TO PROFILES
-- ============================================================================

ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS postflop_hands_today INTEGER DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS postflop_last_hand_date DATE;

COMMENT ON COLUMN public.profiles.postflop_hands_today IS
'Daily postflop hand counter. Separate from preflop hands_today. Resets at user-local midnight.';

COMMENT ON COLUMN public.profiles.postflop_last_hand_date IS
'Date of last postflop hand played (user-local timezone). Used for day rollover detection.';

-- ============================================================================
-- 2. CHECK POSTFLOP DAILY LIMIT FUNCTION
-- ============================================================================

DROP FUNCTION IF EXISTS public.check_postflop_daily_limit_reached(UUID);

CREATE OR REPLACE FUNCTION public.check_postflop_daily_limit_reached(p_user_id UUID)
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

    -- Get user's current postflop daily progress
    SELECT postflop_hands_today, postflop_last_hand_date
    INTO v_hands_today, v_last_hand_date
    FROM public.profiles
    WHERE id = p_user_id;

    -- If last_hand_date is not today, counter will reset on next hand (not reached)
    IF v_last_hand_date IS NULL OR v_last_hand_date < v_today THEN
        RETURN FALSE;
    END IF;

    -- If postflop_hands_today >= 50 AND it's still the same day, limit is reached
    RETURN v_hands_today >= 50;
END;
$$;

COMMENT ON FUNCTION public.check_postflop_daily_limit_reached(UUID) IS
'Returns TRUE if user has reached their 50-hand postflop daily limit.
Admin users always return FALSE (no limit).
Uses user-local timezone for day calculation.';

GRANT EXECUTE ON FUNCTION public.check_postflop_daily_limit_reached(UUID) TO authenticated, anon, service_role;

-- ============================================================================
-- 3. REPLACE INCREMENT_HANDS_TODAY TRIGGER TO HANDLE BOTH MODES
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
    v_postflop_last_date DATE;
    v_hands_today INTEGER;
    v_is_admin BOOLEAN;
    v_today DATE;
    v_is_postflop BOOLEAN;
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

        -- Determine if this is a postflop hand (any street other than preflop)
        v_is_postflop := NEW.street IS NOT NULL AND NEW.street != 'preflop';

        IF v_is_postflop THEN
            -- Handle POSTFLOP counter
            SELECT postflop_last_hand_date, postflop_hands_today
            INTO v_last_date, v_hands_today
            FROM public.profiles
            WHERE id = v_user_id;

            IF v_last_date IS NULL OR v_last_date < v_today THEN
                -- New day: reset postflop counter to 1
                UPDATE public.profiles
                SET
                    postflop_hands_today = 1,
                    postflop_last_hand_date = v_today,
                    updated_at = timezone('utc'::text, now())
                WHERE id = v_user_id;
            ELSE
                -- Same day: increment postflop counter
                UPDATE public.profiles
                SET
                    postflop_hands_today = postflop_hands_today + 1,
                    postflop_last_hand_date = v_today,
                    updated_at = timezone('utc'::text, now())
                WHERE id = v_user_id;
            END IF;
        ELSE
            -- Handle PREFLOP counter (original logic)
            SELECT last_hand_date, hands_today
            INTO v_last_date, v_hands_today
            FROM public.profiles
            WHERE id = v_user_id;

            IF v_last_date IS NULL OR v_last_date < v_today THEN
                -- New day: reset preflop counter to 1
                UPDATE public.profiles
                SET
                    hands_today = 1,
                    last_hand_date = v_today,
                    updated_at = timezone('utc'::text, now())
                WHERE id = v_user_id;
            ELSE
                -- Same day: increment preflop counter
                UPDATE public.profiles
                SET
                    hands_today = hands_today + 1,
                    last_hand_date = v_today,
                    updated_at = timezone('utc'::text, now())
                WHERE id = v_user_id;
            END IF;
        END IF;
    END IF;

    RETURN NEW;
END;
$$;

COMMENT ON FUNCTION public.increment_hands_today() IS
'Trigger function that increments either hands_today (preflop) or postflop_hands_today
based on the street column. Uses user-local timezone for day rollover detection.';

-- ============================================================================
-- 4. ADMIN RESET FUNCTIONS (UPDATED FOR POSTFLOP)
-- ============================================================================

-- Update admin_reset_daily_limit to include postflop counter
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
    v_user_id := auth.uid();

    IF v_user_id IS NULL THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Not authenticated'
        );
    END IF;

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

    -- Reset both preflop AND postflop daily limits
    UPDATE public.profiles
    SET
        hands_today = 0,
        last_hand_date = NULL,
        postflop_hands_today = 0,
        postflop_last_hand_date = NULL,
        updated_at = timezone('utc'::text, now())
    WHERE id = v_user_id;

    RETURN json_build_object(
        'success', true,
        'message', 'Daily limits reset successfully (preflop and postflop)'
    );
END;
$$;

-- ============================================================================
-- 5. INSERT TRIGGER FOR POSTFLOP HANDS
-- ============================================================================

-- Postflop hands are created with the answer in a single INSERT (unlike preflop
-- which uses INSERT then UPDATE). This trigger handles the INSERT case.

CREATE OR REPLACE FUNCTION public.increment_postflop_hands_on_insert()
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
    -- Only process postflop hands that have an answer (street != 'preflop' and user_action is set)
    IF NEW.street IS NOT NULL AND NEW.street != 'preflop' AND NEW.user_action IS NOT NULL THEN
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

        -- Get current postflop progress
        SELECT postflop_last_hand_date, postflop_hands_today
        INTO v_last_date, v_hands_today
        FROM public.profiles
        WHERE id = v_user_id;

        IF v_last_date IS NULL OR v_last_date < v_today THEN
            -- New day: reset postflop counter to 1
            UPDATE public.profiles
            SET
                postflop_hands_today = 1,
                postflop_last_hand_date = v_today,
                updated_at = timezone('utc'::text, now())
            WHERE id = v_user_id;
        ELSE
            -- Same day: increment postflop counter
            UPDATE public.profiles
            SET
                postflop_hands_today = postflop_hands_today + 1,
                postflop_last_hand_date = v_today,
                updated_at = timezone('utc'::text, now())
            WHERE id = v_user_id;
        END IF;
    END IF;

    RETURN NEW;
END;
$$;

COMMENT ON FUNCTION public.increment_postflop_hands_on_insert() IS
'Trigger function for INSERT operations on postflop hands. Increments postflop_hands_today counter.
Only fires for non-preflop hands that have user_action set on INSERT.';

-- Create the INSERT trigger for postflop
DROP TRIGGER IF EXISTS increment_postflop_hands_insert_trigger ON public.game_hands;
CREATE TRIGGER increment_postflop_hands_insert_trigger
    BEFORE INSERT ON public.game_hands
    FOR EACH ROW
    EXECUTE FUNCTION public.increment_postflop_hands_on_insert();

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

-- Summary:
-- ✅ Added profiles.postflop_hands_today column
-- ✅ Added profiles.postflop_last_hand_date column
-- ✅ Created check_postflop_daily_limit_reached() function
-- ✅ Updated increment_hands_today() trigger to handle both modes (for UPDATE)
-- ✅ Added increment_postflop_hands_on_insert() trigger (for INSERT)
-- ✅ Updated admin_reset_daily_limit() to reset both counters
