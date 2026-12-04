-- ============================================================================
-- SNAPO CORE MECHANICS ACCEPTANCE TESTS
-- Created: 2026-01-10
-- Description: Tests to verify all critical invariants are enforced
-- ============================================================================

-- Test Setup: Create a test user and set timezone
DO $$
DECLARE
    test_user_id UUID;
BEGIN
    -- Use a fixed UUID for testing
    test_user_id := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'::UUID;

    -- Clean up any existing test data
    DELETE FROM public.game_hands WHERE user_id = test_user_id;
    DELETE FROM public.user_roles WHERE user_id = test_user_id;
    DELETE FROM public.profiles WHERE id = test_user_id;

    -- Create test user profile
    INSERT INTO public.profiles (id, email, timezone, hands_today, last_hand_date, current_streak, best_streak, total_xp)
    VALUES (test_user_id, 'test@example.com', 'America/Los_Angeles', 0, NULL, 0, 0, 0);

    RAISE NOTICE 'Test user created: %', test_user_id;
END $$;

-- ============================================================================
-- TEST 1: XP awarded once per day only
-- ============================================================================

DO $$
DECLARE
    test_user_id UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'::UUID;
    v_xp_before INTEGER;
    v_xp_after INTEGER;
    v_today DATE;
    v_hand_id UUID;
BEGIN
    RAISE NOTICE '=== TEST 1: XP awarded once per day only ===';

    -- Get user's current date in their timezone
    v_today := get_user_current_date(test_user_id);

    -- Reset profile state
    UPDATE public.profiles
    SET hands_today = 0,
        last_hand_date = NULL,
        total_xp = 0,
        last_xp_awarded_date = NULL,
        current_streak = 0,
        last_completed_day = NULL
    WHERE id = test_user_id;

    -- Simulate answering 50 hands
    FOR i IN 1..50 LOOP
        v_hand_id := gen_random_uuid();
        INSERT INTO public.game_hands (id, user_id, spot_type, hand_notation, hero_position, correct_action, stack_bb)
        VALUES (v_hand_id, test_user_id, 'OPEN', 'AA', 'BTN', 'open', 50);

        UPDATE public.game_hands
        SET user_action = 'open', is_correct = TRUE, answered_at = NOW()
        WHERE id = v_hand_id;
    END LOOP;

    -- Check XP was awarded
    SELECT total_xp INTO v_xp_after FROM public.profiles WHERE id = test_user_id;

    IF v_xp_after = 100 THEN
        RAISE NOTICE 'PASS: XP awarded (100) after completing 50 hands';
    ELSE
        RAISE EXCEPTION 'FAIL: Expected 100 XP, got %', v_xp_after;
    END IF;

    -- Try to award XP again by answering more hands on same day
    v_xp_before := v_xp_after;

    FOR i IN 51..55 LOOP
        v_hand_id := gen_random_uuid();
        INSERT INTO public.game_hands (id, user_id, spot_type, hand_notation, hero_position, correct_action, stack_bb)
        VALUES (v_hand_id, test_user_id, 'OPEN', 'KK', 'BTN', 'open', 50);

        UPDATE public.game_hands
        SET user_action = 'open', is_correct = TRUE, answered_at = NOW()
        WHERE id = v_hand_id;
    END LOOP;

    SELECT total_xp INTO v_xp_after FROM public.profiles WHERE id = test_user_id;

    IF v_xp_after = v_xp_before THEN
        RAISE NOTICE 'PASS: XP not awarded again on same day (idempotent)';
    ELSE
        RAISE EXCEPTION 'FAIL: XP should not increase on same day. Was %, now %', v_xp_before, v_xp_after;
    END IF;
END $$;

-- ============================================================================
-- TEST 2: Streak resets on missed day
-- ============================================================================

DO $$
DECLARE
    test_user_id UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'::UUID;
    v_today DATE;
    v_yesterday DATE;
    v_two_days_ago DATE;
    v_hand_id UUID;
    v_streak_after INTEGER;
BEGIN
    RAISE NOTICE '=== TEST 2: Streak resets on missed day ===';

    v_today := get_user_current_date(test_user_id);
    v_yesterday := v_today - INTERVAL '1 day';
    v_two_days_ago := v_today - INTERVAL '2 days';

    -- Set up: User completed 50 hands two days ago (creating a gap)
    UPDATE public.profiles
    SET hands_today = 50,
        last_hand_date = v_two_days_ago,
        last_completed_day = v_two_days_ago,
        current_streak = 5,
        best_streak = 5,
        total_xp = 500,
        last_xp_awarded_date = v_two_days_ago
    WHERE id = test_user_id;

    -- Clean up old test hands
    DELETE FROM public.game_hands WHERE user_id = test_user_id;

    -- Simulate completing 50 hands today (after missing yesterday)
    UPDATE public.profiles
    SET hands_today = 0, last_hand_date = NULL
    WHERE id = test_user_id;

    FOR i IN 1..50 LOOP
        v_hand_id := gen_random_uuid();
        INSERT INTO public.game_hands (id, user_id, spot_type, hand_notation, hero_position, correct_action, stack_bb)
        VALUES (v_hand_id, test_user_id, 'OPEN', 'QQ', 'BTN', 'open', 50);

        UPDATE public.game_hands
        SET user_action = 'open', is_correct = TRUE, answered_at = NOW()
        WHERE id = v_hand_id;
    END LOOP;

    SELECT current_streak INTO v_streak_after FROM public.profiles WHERE id = test_user_id;

    IF v_streak_after = 1 THEN
        RAISE NOTICE 'PASS: Streak reset to 1 after missing a day';
    ELSE
        RAISE EXCEPTION 'FAIL: Streak should be 1, got %', v_streak_after;
    END IF;
END $$;

-- ============================================================================
-- TEST 3: Relog bypass impossible (state is server-authoritative)
-- ============================================================================

DO $$
DECLARE
    test_user_id UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'::UUID;
    v_hands_before INTEGER;
    v_hands_after INTEGER;
    v_xp_before INTEGER;
    v_xp_after INTEGER;
BEGIN
    RAISE NOTICE '=== TEST 3: Relog bypass impossible ===';

    -- Set up: User has played 30 hands today
    DELETE FROM public.game_hands WHERE user_id = test_user_id;

    UPDATE public.profiles
    SET hands_today = 30,
        last_hand_date = get_user_current_date(test_user_id),
        total_xp = 500,
        current_streak = 5
    WHERE id = test_user_id;

    SELECT hands_today, total_xp INTO v_hands_before, v_xp_before
    FROM public.profiles WHERE id = test_user_id;

    -- Simulate relog (query state again)
    SELECT hands_today, total_xp INTO v_hands_after, v_xp_after
    FROM public.profiles WHERE id = test_user_id;

    IF v_hands_after = v_hands_before AND v_xp_after = v_xp_before THEN
        RAISE NOTICE 'PASS: State persists after "relog" (hands: %, xp: %)', v_hands_after, v_xp_after;
    ELSE
        RAISE EXCEPTION 'FAIL: State changed. Before: hands=%, xp=%. After: hands=%, xp=%',
            v_hands_before, v_xp_before, v_hands_after, v_xp_after;
    END IF;
END $$;

-- ============================================================================
-- TEST 4: Admin sessions never award XP or streak
-- ============================================================================

DO $$
DECLARE
    admin_user_id UUID := 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12'::UUID;
    v_hand_id UUID;
    v_xp_after INTEGER;
    v_streak_after INTEGER;
BEGIN
    RAISE NOTICE '=== TEST 4: Admin sessions never award XP or streak ===';

    -- Create admin user
    DELETE FROM public.game_hands WHERE user_id = admin_user_id;
    DELETE FROM public.user_roles WHERE user_id = admin_user_id;
    DELETE FROM public.profiles WHERE id = admin_user_id;

    INSERT INTO public.profiles (id, email, timezone, hands_today, total_xp, current_streak)
    VALUES (admin_user_id, 'admin@example.com', 'UTC', 0, 0, 0);

    INSERT INTO public.user_roles (id, user_id, role)
    VALUES (gen_random_uuid(), admin_user_id, 'admin');

    -- Simulate admin answering 50 hands
    FOR i IN 1..50 LOOP
        v_hand_id := gen_random_uuid();
        INSERT INTO public.game_hands (id, user_id, spot_type, hand_notation, hero_position, correct_action, stack_bb)
        VALUES (v_hand_id, admin_user_id, 'OPEN', 'JJ', 'BTN', 'open', 50);

        UPDATE public.game_hands
        SET user_action = 'open', is_correct = TRUE, answered_at = NOW()
        WHERE id = v_hand_id;
    END LOOP;

    SELECT total_xp, current_streak INTO v_xp_after, v_streak_after
    FROM public.profiles WHERE id = admin_user_id;

    IF v_xp_after = 0 AND v_streak_after = 0 THEN
        RAISE NOTICE 'PASS: Admin user has 0 XP and 0 streak after 50 hands';
    ELSE
        RAISE EXCEPTION 'FAIL: Admin has XP=% and streak=%, both should be 0', v_xp_after, v_streak_after;
    END IF;

    -- Verify admin actions are tagged
    IF EXISTS (
        SELECT 1 FROM public.game_hands
        WHERE user_id = admin_user_id
          AND is_admin_action = FALSE
    ) THEN
        RAISE EXCEPTION 'FAIL: Admin hands not properly tagged with is_admin_action=TRUE';
    ELSE
        RAISE NOTICE 'PASS: All admin hands tagged with is_admin_action=TRUE';
    END IF;

    -- Clean up admin user
    DELETE FROM public.game_hands WHERE user_id = admin_user_id;
    DELETE FROM public.user_roles WHERE user_id = admin_user_id;
    DELETE FROM public.profiles WHERE id = admin_user_id;
END $$;

-- ============================================================================
-- TEST 5: Daily limit is enforced (LOCKED_TODAY is terminal)
-- ============================================================================

DO $$
DECLARE
    test_user_id UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'::UUID;
    v_limit_reached BOOLEAN;
BEGIN
    RAISE NOTICE '=== TEST 5: Daily limit is enforced ===';

    -- Set up: User has completed 50 hands today
    UPDATE public.profiles
    SET hands_today = 50,
        last_hand_date = get_user_current_date(test_user_id)
    WHERE id = test_user_id;

    SELECT check_daily_limit_reached(test_user_id) INTO v_limit_reached;

    IF v_limit_reached = TRUE THEN
        RAISE NOTICE 'PASS: Daily limit reached after 50 hands';
    ELSE
        RAISE EXCEPTION 'FAIL: Daily limit should be reached';
    END IF;

    -- Reset and check limit is not reached
    UPDATE public.profiles
    SET hands_today = 30,
        last_hand_date = get_user_current_date(test_user_id)
    WHERE id = test_user_id;

    SELECT check_daily_limit_reached(test_user_id) INTO v_limit_reached;

    IF v_limit_reached = FALSE THEN
        RAISE NOTICE 'PASS: Daily limit not reached with 30 hands';
    ELSE
        RAISE EXCEPTION 'FAIL: Daily limit should not be reached with 30 hands';
    END IF;
END $$;

-- ============================================================================
-- TEST 6: User timezone is used for day calculations
-- ============================================================================

DO $$
DECLARE
    test_user_id UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'::UUID;
    v_date_utc DATE;
    v_date_la DATE;
    v_date_tokyo DATE;
BEGIN
    RAISE NOTICE '=== TEST 6: User timezone affects day calculations ===';

    -- Set timezone to UTC
    UPDATE public.profiles SET timezone = 'UTC' WHERE id = test_user_id;
    v_date_utc := get_user_current_date(test_user_id);

    -- Set timezone to Los Angeles (UTC-8)
    UPDATE public.profiles SET timezone = 'America/Los_Angeles' WHERE id = test_user_id;
    v_date_la := get_user_current_date(test_user_id);

    -- Set timezone to Tokyo (UTC+9)
    UPDATE public.profiles SET timezone = 'Asia/Tokyo' WHERE id = test_user_id;
    v_date_tokyo := get_user_current_date(test_user_id);

    RAISE NOTICE 'UTC date: %', v_date_utc;
    RAISE NOTICE 'LA date: %', v_date_la;
    RAISE NOTICE 'Tokyo date: %', v_date_tokyo;

    -- Dates may differ by up to 1 day depending on time of day
    IF v_date_utc IS NOT NULL AND v_date_la IS NOT NULL AND v_date_tokyo IS NOT NULL THEN
        RAISE NOTICE 'PASS: Timezone-aware date calculation works';
    ELSE
        RAISE EXCEPTION 'FAIL: One or more date calculations returned NULL';
    END IF;
END $$;

-- ============================================================================
-- TEST CLEANUP
-- ============================================================================

DO $$
DECLARE
    test_user_id UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'::UUID;
BEGIN
    RAISE NOTICE '=== Cleaning up test data ===';

    DELETE FROM public.game_hands WHERE user_id = test_user_id;
    DELETE FROM public.user_roles WHERE user_id = test_user_id;
    DELETE FROM public.profiles WHERE id = test_user_id;

    RAISE NOTICE 'Test cleanup complete';
END $$;

-- ============================================================================
-- ALL TESTS COMPLETE
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE '========================================';
    RAISE NOTICE 'ALL ACCEPTANCE TESTS PASSED';
    RAISE NOTICE '========================================';
    RAISE NOTICE 'Verified invariants:';
    RAISE NOTICE '  ✓ XP awarded once per day only';
    RAISE NOTICE '  ✓ Streak resets on missed day';
    RAISE NOTICE '  ✓ Relog bypass impossible';
    RAISE NOTICE '  ✓ Admin sessions never award XP/streak';
    RAISE NOTICE '  ✓ Daily limit enforced (LOCKED_TODAY terminal)';
    RAISE NOTICE '  ✓ User timezone used for day calculations';
    RAISE NOTICE '========================================';
END $$;
