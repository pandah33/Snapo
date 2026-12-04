-- DATA INTEGRITY VERIFICATION QUERIES
-- Run this to check for data integrity issues before applying PHASE 4 fixes
-- Usage: npx supabase db execute -f supabase/verify_data_integrity.sql

-- ============================================================================
-- ISSUE 1: NULL is_correct on answered hands
-- ============================================================================
SELECT
  '1. NULL is_correct on answered hands' as check_name,
  COUNT(*) as issue_count,
  CASE WHEN COUNT(*) > 0 THEN '❌ CRITICAL' ELSE '✅ PASS' END as status
FROM public.game_hands
WHERE user_action IS NOT NULL AND is_correct IS NULL;

-- ============================================================================
-- ISSUE 2: Answered hands without timestamp
-- ============================================================================
SELECT
  '2. Answered hands without timestamp' as check_name,
  COUNT(*) as issue_count,
  CASE WHEN COUNT(*) > 0 THEN '❌ CRITICAL' ELSE '✅ PASS' END as status
FROM public.game_hands
WHERE user_action IS NOT NULL AND answered_at IS NULL;

-- ============================================================================
-- ISSUE 3: Hands without spot_type
-- ============================================================================
SELECT
  '3. Hands without spot_type' as check_name,
  COUNT(*) as issue_count,
  CASE WHEN COUNT(*) > 0 THEN '❌ CRITICAL' ELSE '✅ PASS' END as status
FROM public.game_hands
WHERE spot_type IS NULL;

-- ============================================================================
-- ISSUE 4: Unanswered hands with is_correct set
-- ============================================================================
SELECT
  '4. Unanswered hands with is_correct set' as check_name,
  COUNT(*) as issue_count,
  CASE WHEN COUNT(*) > 0 THEN '⚠️ WARNING' ELSE '✅ PASS' END as status
FROM public.game_hands
WHERE user_action IS NULL AND is_correct IS NOT NULL;

-- ============================================================================
-- ISSUE 5: Admin users with progression (streak or XP)
-- ============================================================================
SELECT
  '5. Admin users with progression' as check_name,
  COUNT(*) as issue_count,
  CASE WHEN COUNT(*) > 0 THEN '❌ CRITICAL' ELSE '✅ PASS' END as status
FROM public.profiles p
INNER JOIN public.user_roles ur ON ur.user_id = p.id
WHERE ur.role = 'admin' AND (p.current_streak > 0 OR p.total_xp > 0);

-- ============================================================================
-- SUMMARY: Total game_hands and profiles
-- ============================================================================
SELECT 'SUMMARY: Total hands' as info, COUNT(*) as count FROM public.game_hands;
SELECT 'SUMMARY: Answered hands' as info, COUNT(*) as count FROM public.game_hands WHERE user_action IS NOT NULL;
SELECT 'SUMMARY: Total users' as info, COUNT(*) as count FROM public.profiles;
SELECT 'SUMMARY: Admin users' as info, COUNT(*) as count FROM public.user_roles WHERE role = 'admin';
