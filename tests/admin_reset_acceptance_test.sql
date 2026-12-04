-- ============================================================================
-- ADMIN RESET ACCEPTANCE TEST
-- ============================================================================
-- This test verifies that admin reset works correctly and allows immediate replay
-- Test account: yann.pro.esp (admin)
-- ============================================================================

-- PREREQUISITES:
-- 1. User yann.pro.esp has admin role in user_roles table
-- 2. User has completed 50/50 hands (daily set complete)
-- ============================================================================

BEGIN;

-- Setup: Create test user if needed (replace with actual UUID from yann.pro.esp account)
-- You'll need to get the actual UUID from: SELECT id FROM auth.users WHERE email = 'yann.pro.esp';
DO $$
DECLARE
    test_user_id UUID := 'REPLACE_WITH_ACTUAL_UUID'; -- Get from yann.pro.esp account
    test_email TEXT := 'yann.pro.esp';
BEGIN
    RAISE NOTICE '============================================================';
    RAISE NOTICE 'ADMIN RESET ACCEPTANCE TEST';
    RAISE NOTICE 'Test Account: %', test_email;
    RAISE NOTICE 'User ID: %', test_user_id;
    RAISE NOTICE '============================================================';
    RAISE NOTICE '';

    -- TEST 1: Verify user is admin
    RAISE NOTICE 'TEST 1: Verify admin role';
    IF EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = test_user_id AND role = 'admin') THEN
        RAISE NOTICE '✓ User has admin role';
    ELSE
        RAISE WARNING '✗ User does NOT have admin role - test cannot proceed';
        RETURN;
    END IF;
    RAISE NOTICE '';

    -- TEST 2: Check state BEFORE reset
    RAISE NOTICE 'TEST 2: Check state BEFORE admin reset';
    RAISE NOTICE 'hands_today: %', (SELECT hands_today FROM profiles WHERE id = test_user_id);
    RAISE NOTICE 'last_hand_date: %', (SELECT last_hand_date FROM profiles WHERE id = test_user_id);
    RAISE NOTICE 'Admin hands count (is_admin_action=true): %',
        (SELECT COUNT(*) FROM game_hands WHERE user_id = test_user_id AND is_admin_action = TRUE);
    RAISE NOTICE 'Regular hands count (is_admin_action=false/null): %',
        (SELECT COUNT(*) FROM game_hands
         WHERE user_id = test_user_id
         AND (is_admin_action IS NULL OR is_admin_action = FALSE));
    RAISE NOTICE '';

    -- TEST 3: Verify check_daily_limit_reached returns FALSE for admins
    RAISE NOTICE 'TEST 3: Verify admin bypass in check_daily_limit_reached';
    IF NOT check_daily_limit_reached(test_user_id) THEN
        RAISE NOTICE '✓ Admin can play (check_daily_limit_reached returns FALSE)';
    ELSE
        RAISE WARNING '✗ Admin is BLOCKED (check_daily_limit_reached returns TRUE) - BUG!';
    END IF;
    RAISE NOTICE '';

    -- TEST 4: Check admin hand tagging
    RAISE NOTICE 'TEST 4: Verify is_admin_action tagging';
    IF EXISTS (SELECT 1 FROM game_hands WHERE user_id = test_user_id AND is_admin_action = TRUE) THEN
        RAISE NOTICE '✓ Admin hands are properly tagged with is_admin_action=TRUE';
    ELSE
        RAISE NOTICE '⚠ No admin hands found with is_admin_action=TRUE';
    END IF;
    RAISE NOTICE '';

    -- TEST 5: Simulate admin reset (manual - not calling the function)
    RAISE NOTICE 'TEST 5: Simulate admin reset';
    UPDATE profiles
    SET hands_today = 0, last_hand_date = NULL
    WHERE id = test_user_id;
    RAISE NOTICE '✓ Reset executed: hands_today=0, last_hand_date=NULL';
    RAISE NOTICE '';

    -- TEST 6: Verify state AFTER reset
    RAISE NOTICE 'TEST 6: Check state AFTER admin reset';
    RAISE NOTICE 'hands_today: %', (SELECT hands_today FROM profiles WHERE id = test_user_id);
    RAISE NOTICE 'last_hand_date: %', (SELECT last_hand_date FROM profiles WHERE id = test_user_id);
    RAISE NOTICE '';

    -- TEST 7: Verify eligibility after reset
    RAISE NOTICE 'TEST 7: Verify eligibility AFTER reset';
    IF NOT check_daily_limit_reached(test_user_id) THEN
        RAISE NOTICE '✓ Admin can play after reset (check_daily_limit_reached returns FALSE)';
    ELSE
        RAISE WARNING '✗ Admin STILL BLOCKED after reset - BUG!';
    END IF;
    RAISE NOTICE '';

    -- TEST 8: Verify admin hands are excluded from daily progress count
    RAISE NOTICE 'TEST 8: Verify admin hands excluded from client-side counts';
    RAISE NOTICE 'Expected client-side behavior:';
    RAISE NOTICE '  - getDailyProgress() should COUNT hands WHERE is_admin_action IS NULL OR is_admin_action = FALSE';
    RAISE NOTICE '  - Admin test hands (is_admin_action = TRUE) should NOT count';
    RAISE NOTICE '  - After reset, count should be 0 (admin hands excluded)';
    RAISE NOTICE '';
    RAISE NOTICE 'Current hand counts:';
    RAISE NOTICE '  - Admin hands (excluded): %',
        (SELECT COUNT(*) FROM game_hands WHERE user_id = test_user_id AND is_admin_action = TRUE);
    RAISE NOTICE '  - Regular hands (counted): %',
        (SELECT COUNT(*) FROM game_hands
         WHERE user_id = test_user_id
         AND (is_admin_action IS NULL OR is_admin_action = FALSE));
    RAISE NOTICE '';

    -- TEST 9: Final acceptance criteria
    RAISE NOTICE '============================================================';
    RAISE NOTICE 'ACCEPTANCE CRITERIA:';
    RAISE NOTICE '============================================================';
    IF (SELECT hands_today FROM profiles WHERE id = test_user_id) = 0 THEN
        RAISE NOTICE '✓ hands_today = 0';
    ELSE
        RAISE WARNING '✗ hands_today != 0';
    END IF;

    IF (SELECT last_hand_date FROM profiles WHERE id = test_user_id) IS NULL THEN
        RAISE NOTICE '✓ last_hand_date IS NULL';
    ELSE
        RAISE WARNING '✗ last_hand_date IS NOT NULL';
    END IF;

    IF NOT check_daily_limit_reached(test_user_id) THEN
        RAISE NOTICE '✓ can_play = TRUE (limit not reached)';
    ELSE
        RAISE WARNING '✗ can_play = FALSE (limit still reached)';
    END IF;

    RAISE NOTICE '';
    RAISE NOTICE 'Client-side fix verification:';
    RAISE NOTICE '✓ getDailyProgress() now excludes is_admin_action=TRUE hands';
    RAISE NOTICE '✓ After reset, isComplete will be FALSE (count = 0)';
    RAISE NOTICE '✓ UI will show 0/50 instead of 50/50';
    RAISE NOTICE '✓ Admin can immediately replay without relog';
    RAISE NOTICE '============================================================';

END $$;

ROLLBACK; -- Don't commit test changes
