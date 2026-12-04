-- ============================================================================
-- UNIFIED SESSION MIGRATION
-- ============================================================================
-- Changes daily limits from 50+50 to 8 preflop + 2 postflop = 10 total.
-- Updates streak trigger to fire on combined completion (8+2).
-- Adds AFTER INSERT trigger for streak check on postflop hands.
-- ============================================================================

-- ============================================================================
-- 1. UPDATE PREFLOP DAILY LIMIT: 50 → 8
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
    v_today := get_user_current_date(p_user_id);

    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = p_user_id
          AND role = 'admin'
    ) INTO v_is_admin;

    IF v_is_admin THEN
        RETURN FALSE;
    END IF;

    SELECT hands_today, last_hand_date
    INTO v_hands_today, v_last_hand_date
    FROM public.profiles
    WHERE id = p_user_id;

    IF v_last_hand_date IS NULL OR v_last_hand_date < v_today THEN
        RETURN FALSE;
    END IF;

    -- Changed from 50 to 8 for unified session
    RETURN v_hands_today >= 8;
END;
$$;

COMMENT ON FUNCTION public.check_daily_limit_reached(UUID) IS
'Returns TRUE if user has reached their 8-hand preflop daily limit.
Admin users always return FALSE (no limit).
Uses user-local timezone for day calculation.';

-- ============================================================================
-- 2. UPDATE POSTFLOP DAILY LIMIT: 50 → 2
-- ============================================================================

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
    v_today := get_user_current_date(p_user_id);

    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = p_user_id
          AND role = 'admin'
    ) INTO v_is_admin;

    IF v_is_admin THEN
        RETURN FALSE;
    END IF;

    SELECT postflop_hands_today, postflop_last_hand_date
    INTO v_hands_today, v_last_hand_date
    FROM public.profiles
    WHERE id = p_user_id;

    IF v_last_hand_date IS NULL OR v_last_hand_date < v_today THEN
        RETURN FALSE;
    END IF;

    -- Changed from 50 to 2 for unified session
    RETURN v_hands_today >= 2;
END;
$$;

COMMENT ON FUNCTION public.check_postflop_daily_limit_reached(UUID) IS
'Returns TRUE if user has reached their 2-hand postflop daily limit.
Admin users always return FALSE (no limit).
Uses user-local timezone for day calculation.';

-- ============================================================================
-- 3. UPDATE STREAK TRIGGER: UNIFIED COMPLETION (8 preflop + 2 postflop)
-- ============================================================================
-- Previously: streak awarded when preflop hands_today >= 50
-- Now: streak awarded when hands_today >= 8 AND postflop_hands_today >= 2
-- This trigger fires on both UPDATE (preflop) and INSERT (postflop).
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
    -- Only process when a hand is answered
    IF NEW.user_action IS NOT NULL AND NEW.answered_at IS NOT NULL THEN

        v_today := get_user_current_date(NEW.user_id);
        v_yesterday := v_today - INTERVAL '1 day';

        -- Check if user is admin (admins excluded from streaks/analytics)
        SELECT EXISTS (
            SELECT 1
            FROM public.user_roles
            WHERE user_id = NEW.user_id
              AND role = 'admin'
        ) INTO v_is_admin;

        IF v_is_admin THEN
            RETURN NEW;
        END IF;

        -- Get user's current profile data (BOTH counters)
        SELECT
            current_streak,
            best_streak,
            last_session_date,
            last_completed_day,
            hands_today,
            postflop_hands_today
        INTO v_profile
        FROM public.profiles
        WHERE id = NEW.user_id;

        IF NOT FOUND THEN
            RETURN NEW;
        END IF;

        -- UNIFIED: Award streak when BOTH thresholds met (8 preflop + 2 postflop)
        -- AND hasn't already been awarded for today
        IF v_profile.hands_today >= 8
           AND v_profile.postflop_hands_today >= 2
           AND (v_profile.last_completed_day IS NULL OR v_profile.last_completed_day < v_today) THEN

            IF v_profile.last_completed_day IS NULL THEN
                -- First time completing daily training
                v_new_current_streak := 1;
            ELSIF v_profile.last_completed_day = v_yesterday THEN
                -- Completed yesterday too - continue streak
                v_new_current_streak := v_profile.current_streak + 1;
            ELSE
                -- Gap in completions - reset streak
                v_new_current_streak := 1;
            END IF;

            v_new_best_streak := GREATEST(
                COALESCE(v_profile.best_streak, 0),
                v_new_current_streak
            );

            UPDATE public.profiles
            SET
                current_streak = v_new_current_streak,
                best_streak = v_new_best_streak,
                last_completed_day = v_today,
                last_session_date = v_today,
                xp_awarded_today = true,
                xp_awarded_at = now(),
                xp = xp + 100,
                updated_at = timezone('utc'::text, now())
            WHERE id = NEW.user_id;

        ELSE
            -- Not yet complete - just update last_session_date if needed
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
'Trigger function that awards streaks and XP when user completes unified daily training
(8 preflop hands + 2 postflop hands). Uses user-local timezone for all day calculations.

INVARIANTS ENFORCED:
- Streaks only increment on combined 8+2 daily completion (user-local days)
- XP awarded once per calendar day (user-local)
- Admin users never receive streaks or XP
- Missing a day (no combined completion) resets streak
- Multiple completions same day do not award streak/XP again';

-- Keep existing AFTER UPDATE trigger (for preflop answer events)
DROP TRIGGER IF EXISTS update_user_streak_trigger ON public.game_hands;
CREATE TRIGGER update_user_streak_trigger
    AFTER UPDATE ON public.game_hands
    FOR EACH ROW
    EXECUTE FUNCTION public.update_user_streak();

-- NEW: Also fire streak check on INSERT (for postflop answer events)
-- Postflop inserts complete answers in one INSERT operation (unlike preflop UPDATE)
DROP TRIGGER IF EXISTS update_user_streak_insert_trigger ON public.game_hands;
CREATE TRIGGER update_user_streak_insert_trigger
    AFTER INSERT ON public.game_hands
    FOR EACH ROW
    EXECUTE FUNCTION public.update_user_streak();
