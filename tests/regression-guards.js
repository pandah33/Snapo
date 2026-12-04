#!/usr/bin/env node
/**
 * MINIMAL REGRESSION GUARDS
 *
 * Tests three critical invariants:
 * 1. Relog cannot bypass daily limits (hands_today, last_completed_day persist)
 * 2. XP awarded only once per day (last_xp_awarded_date prevents duplicates)
 * 3. Streak never updated from validate-answer (only triggers modify streak fields)
 *
 * Usage: node tests/regression-guards.js
 */

import { createClient } from '@supabase/supabase-js';

// Load environment variables from .env file
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const envPath = join(__dirname, '..', '.env');

let SUPABASE_URL, SUPABASE_KEY;
try {
  const envContent = readFileSync(envPath, 'utf8');
  const urlMatch = envContent.match(/VITE_SUPABASE_URL=(.+)/);
  const keyMatch = envContent.match(/VITE_SUPABASE_PUBLISHABLE_KEY=(.+)/);
  // Remove quotes and trim
  SUPABASE_URL = urlMatch ? urlMatch[1].trim().replace(/^["']|["']$/g, '') : null;
  SUPABASE_KEY = keyMatch ? keyMatch[1].trim().replace(/^["']|["']$/g, '') : null;
} catch (err) {
  console.error('❌ Failed to load .env file:', err.message);
  process.exit(1);
}

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('❌ Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in .env');
  process.exit(1);
}

// Create admin client (bypasses RLS for testing)
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Test results
const results = {
  passed: 0,
  failed: 0,
  tests: []
};

function logTest(name, passed, message) {
  const status = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${status}: ${name}`);
  if (message) console.log(`  ${message}`);

  results.tests.push({ name, passed, message });
  if (passed) results.passed++;
  else results.failed++;
}

async function createTestUser() {
  const email = `test-${Date.now()}@regression.test`;
  const password = 'Test123!@#';

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) throw new Error(`Failed to create test user: ${error.message}`);
  return { email, password, userId: data.user.id };
}

async function cleanupTestUser(userId) {
  // Delete user's game hands
  await supabase.from('game_hands').delete().eq('user_id', userId);
  // Delete user's profile
  await supabase.from('profiles').delete().eq('id', userId);
  // Note: We can't delete auth.users via client, admin would need to do that
}

async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw new Error(`Failed to get profile: ${error.message}`);
  return data;
}

async function simulateHandAnswer(userId, handId) {
  // Simulate answering a hand by updating game_hands
  const { error } = await supabase
    .from('game_hands')
    .update({
      user_action: 'fold',
      is_correct: true,
      answered_at: new Date().toISOString()
    })
    .eq('id', handId)
    .eq('user_id', userId);

  if (error) throw new Error(`Failed to answer hand: ${error.message}`);
}

async function createHand(userId) {
  const { data, error } = await supabase
    .from('game_hands')
    .insert({
      user_id: userId,
      position: 'BTN',
      hero_hand: 'AhKh',
      action_context: 'open',
      correct_action: 'fold',
      street: 'preflop'
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create hand: ${error.message}`);
  return data.id;
}

// ============================================================================
// TEST 1: Relog Cannot Bypass Daily Limits
// ============================================================================
async function testRelogBypass() {
  console.log('\n📋 TEST 1: Relog Cannot Bypass Daily Limits');
  console.log('─'.repeat(60));

  let testUser = null;

  try {
    // Create test user and sign in
    testUser = await createTestUser();

    // Sign in as test user
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: testUser.email,
      password: testUser.password
    });

    if (signInError) throw new Error(`Sign in failed: ${signInError.message}`);

    // Create and answer 5 hands to simulate progress
    for (let i = 0; i < 5; i++) {
      const handId = await createHand(testUser.userId);
      await simulateHandAnswer(testUser.userId, handId);
    }

    // Wait for trigger to process
    await new Promise(resolve => setTimeout(resolve, 500));

    // Get profile state after answering hands
    const beforeRelog = await getProfile(testUser.userId);

    // Sign out
    await supabase.auth.signOut();

    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 200));

    // Sign back in (relog)
    await supabase.auth.signInWithPassword({
      email: testUser.email,
      password: testUser.password
    });

    // Get profile state after relog
    const afterRelog = await getProfile(testUser.userId);

    // ASSERTION: hands_today and last_completed_day should be unchanged
    const handsUnchanged = beforeRelog.hands_today === afterRelog.hands_today;
    const completedDayUnchanged = beforeRelog.last_completed_day === afterRelog.last_completed_day;

    logTest(
      'Relog does not reset hands_today',
      handsUnchanged,
      `Before: ${beforeRelog.hands_today}, After: ${afterRelog.hands_today}`
    );

    logTest(
      'Relog does not reset last_completed_day',
      completedDayUnchanged,
      `Before: ${beforeRelog.last_completed_day}, After: ${afterRelog.last_completed_day}`
    );

  } catch (error) {
    logTest('Relog bypass test', false, error.message);
  } finally {
    if (testUser) await cleanupTestUser(testUser.userId);
    await supabase.auth.signOut();
  }
}

// ============================================================================
// TEST 2: XP Awarded Only Once Per Day
// ============================================================================
async function testXPIdempotency() {
  console.log('\n📋 TEST 2: XP Awarded Only Once Per Day');
  console.log('─'.repeat(60));

  let testUser = null;

  try {
    testUser = await createTestUser();

    await supabase.auth.signInWithPassword({
      email: testUser.email,
      password: testUser.password
    });

    // Answer exactly 50 hands to trigger XP award
    for (let i = 0; i < 50; i++) {
      const handId = await createHand(testUser.userId);
      await simulateHandAnswer(testUser.userId, handId);
    }

    // Wait for trigger
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Get profile after first 50 hands
    const afterFirst50 = await getProfile(testUser.userId);

    // Answer 10 more hands on the same day
    for (let i = 0; i < 10; i++) {
      const handId = await createHand(testUser.userId);
      await simulateHandAnswer(testUser.userId, handId);
    }

    // Wait for trigger
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Get profile after 60 hands total
    const afterMore = await getProfile(testUser.userId);

    // ASSERTION: XP should be same (not awarded again)
    const xpUnchanged = afterFirst50.total_xp === afterMore.total_xp;
    const xpIs100 = afterFirst50.total_xp === 100;

    logTest(
      'XP awarded on 50th hand completion',
      xpIs100,
      `XP after 50 hands: ${afterFirst50.total_xp} (expected: 100)`
    );

    logTest(
      'XP not awarded again on same day',
      xpUnchanged,
      `After 50: ${afterFirst50.total_xp}, After 60: ${afterMore.total_xp}`
    );

    // Check last_xp_awarded_date is set
    const dateSet = afterFirst50.last_xp_awarded_date !== null;
    logTest(
      'last_xp_awarded_date set correctly',
      dateSet,
      `Date: ${afterFirst50.last_xp_awarded_date}`
    );

  } catch (error) {
    logTest('XP idempotency test', false, error.message);
  } finally {
    if (testUser) await cleanupTestUser(testUser.userId);
    await supabase.auth.signOut();
  }
}

// ============================================================================
// TEST 3: Streak Never Updated From Validate-Answer
// ============================================================================
async function testStreakNotFromValidateAnswer() {
  console.log('\n📋 TEST 3: Streak Never Updated From Validate-Answer');
  console.log('─'.repeat(60));

  try {
    // Read validate-answer function source
    const validateAnswerPath = join(__dirname, '..', 'supabase', 'functions', 'validate-answer', 'index.ts');
    const validateAnswerSource = readFileSync(validateAnswerPath, 'utf8');

    // ASSERTION 1: No direct UPDATE to profiles.current_streak
    const hasDirectStreakUpdate = /UPDATE\s+.*profiles.*SET.*current_streak/is.test(validateAnswerSource);

    logTest(
      'validate-answer does not UPDATE current_streak',
      !hasDirectStreakUpdate,
      hasDirectStreakUpdate ? 'Found direct streak update!' : 'No direct streak updates found'
    );

    // ASSERTION 2: No direct UPDATE to profiles.best_streak
    const hasDirectBestStreakUpdate = /UPDATE\s+.*profiles.*SET.*best_streak/is.test(validateAnswerSource);

    logTest(
      'validate-answer does not UPDATE best_streak',
      !hasDirectBestStreakUpdate,
      hasDirectBestStreakUpdate ? 'Found direct best_streak update!' : 'No direct best_streak updates found'
    );

    // ASSERTION 3: Contains explicit comment about trigger delegation
    const hasTriggerComment = /trigger/i.test(validateAnswerSource) && /streak/i.test(validateAnswerSource);

    logTest(
      'validate-answer documents trigger delegation',
      hasTriggerComment,
      hasTriggerComment ? 'Found trigger delegation comment' : 'No trigger documentation found'
    );

    // ASSERTION 4: Only updates game_hands table (not profiles)
    const updatesOnlyGameHands = validateAnswerSource.match(/UPDATE\s+([a-z_]+)/gi) || [];
    const profileUpdates = updatesOnlyGameHands.filter(u => /profiles/i.test(u));

    logTest(
      'validate-answer does not directly UPDATE profiles table',
      profileUpdates.length === 0,
      profileUpdates.length > 0 ? `Found ${profileUpdates.length} profile updates` : 'Only updates game_hands'
    );

  } catch (error) {
    logTest('Streak validation test', false, error.message);
  }
}

// ============================================================================
// TEST 4: Quit Training Never Logs Out User
// ============================================================================
async function testQuitTrainingNoLogout() {
  console.log('\n📋 TEST 4: Quit Training Never Logs Out User');
  console.log('─'.repeat(60));

  try {
    // Read Play.tsx source
    const playPath = join(__dirname, '..', 'src', 'pages', 'Play.tsx');
    const playSource = readFileSync(playPath, 'utf8');

    // ASSERTION 1: handleQuitTraining function exists
    const hasQuitHandler = /const\s+handleQuitTraining\s*=/.test(playSource);

    logTest(
      'Play.tsx has handleQuitTraining function',
      hasQuitHandler,
      hasQuitHandler ? 'handleQuitTraining found' : 'handleQuitTraining not found!'
    );

    if (!hasQuitHandler) {
      return; // Skip remaining tests if handler doesn't exist
    }

    // Extract handleQuitTraining function body
    const quitHandlerMatch = playSource.match(/const\s+handleQuitTraining\s*=\s*async\s*\(\)\s*=>\s*\{([\s\S]*?)\n\s*\};/);

    if (!quitHandlerMatch) {
      logTest('Extract handleQuitTraining body', false, 'Could not extract function body');
      return;
    }

    const quitHandlerBody = quitHandlerMatch[1];

    // ASSERTION 2: handleQuitTraining does NOT call signOut()
    const callsSignOut = /signOut\s*\(/.test(quitHandlerBody);

    logTest(
      'handleQuitTraining does NOT call signOut()',
      !callsSignOut,
      callsSignOut ? '❌ CRITICAL: Found signOut() call in quit handler!' : 'No signOut() calls'
    );

    // ASSERTION 3: handleQuitTraining only calls navigate()
    const callsNavigate = /navigate\s*\(/.test(quitHandlerBody);

    logTest(
      'handleQuitTraining calls navigate()',
      callsNavigate,
      callsNavigate ? 'Calls navigate() for routing' : 'navigate() not found'
    );

    // ASSERTION 4: No auth storage clearing
    const clearsStorage = /(localStorage|sessionStorage|IndexedDB).*clear/i.test(quitHandlerBody);

    logTest(
      'handleQuitTraining does NOT clear auth storage',
      !clearsStorage,
      clearsStorage ? '❌ Found storage clearing!' : 'No storage clearing'
    );

    // ASSERTION 5: Has warning comment about not logging out
    const hasWarningComment = /IMPORTANT.*Do NOT call signOut|CRITICAL INVARIANT.*NEVER log out/i.test(quitHandlerBody);

    logTest(
      'handleQuitTraining has warning comment',
      hasWarningComment,
      hasWarningComment ? 'Warning comment found' : 'No warning comment'
    );

    // ASSERTION 6: Quit button uses handleQuitTraining (not handleSignOut)
    const quitButtonMatch = playSource.match(/Quit training button[\s\S]*?onClick=\{(\w+)\}/);
    const quitButtonHandler = quitButtonMatch ? quitButtonMatch[1] : null;

    logTest(
      'Quit button calls handleQuitTraining',
      quitButtonHandler === 'handleQuitTraining',
      quitButtonHandler === 'handleQuitTraining'
        ? 'Button correctly wired to handleQuitTraining'
        : `Button calls ${quitButtonHandler} instead!`
    );

    // ASSERTION 7: No signOut in button's event chain
    const quitButtonSection = playSource.match(/Quit training button[\s\S]{0,500}?<\/button>/);
    const buttonCallsSignOut = quitButtonSection && /signOut/i.test(quitButtonSection[0]);

    logTest(
      'Quit button section has no signOut references',
      !buttonCallsSignOut,
      buttonCallsSignOut ? '❌ signOut found near quit button!' : 'No signOut in button area'
    );

  } catch (error) {
    logTest('Quit training validation test', false, error.message);
  }
}

// ============================================================================
// RUN ALL TESTS
// ============================================================================
async function runAllTests() {
  console.log('🚀 MINIMAL REGRESSION GUARDS');
  console.log('═'.repeat(60));

  await testRelogBypass();
  await testXPIdempotency();
  await testStreakNotFromValidateAnswer();
  await testQuitTrainingNoLogout();

  console.log('\n' + '═'.repeat(60));
  console.log('📊 RESULTS');
  console.log('═'.repeat(60));
  console.log(`✅ Passed: ${results.passed}`);
  console.log(`❌ Failed: ${results.failed}`);
  console.log(`📝 Total:  ${results.tests.length}`);

  if (results.failed > 0) {
    console.log('\n❌ REGRESSION DETECTED - Some guards failed!');
    process.exit(1);
  } else {
    console.log('\n✅ ALL GUARDS PASSED - No regressions detected');
    process.exit(0);
  }
}

// Run tests
runAllTests().catch(err => {
  console.error('💥 Unexpected error:', err);
  process.exit(1);
});
