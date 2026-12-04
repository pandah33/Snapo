# Regression Guards

Minimal automated guards against critical progression system regressions.

## What's Tested

### 1. Relog Bypass Protection
- **Invariant**: Logging out and back in must NOT reset daily progress
- **Guards**:
  - `hands_today` persists across login sessions
  - `last_completed_day` persists across login sessions
- **Why**: Prevents users from resetting daily limits by relogging

### 2. XP Idempotency
- **Invariant**: XP awarded exactly once per UTC day
- **Guards**:
  - 100 XP awarded when 50 hands completed
  - `last_xp_awarded_date` prevents duplicate awards on same day
  - Answering 60+ hands on same day does NOT award XP again
- **Why**: Prevents XP farming by playing past daily limit

### 3. Streak Isolation
- **Invariant**: Streak fields ONLY modified by database triggers
- **Guards**:
  - `validate-answer` edge function does NOT UPDATE `current_streak`
  - `validate-answer` edge function does NOT UPDATE `best_streak`
  - `validate-answer` only updates `game_hands` table
  - Streak logic explicitly delegated to triggers
- **Why**: Prevents race conditions and ensures single source of truth

## How to Run

### Prerequisites
- Node.js 18+ installed
- Network access to Supabase instance
- Dependencies installed: `npm install`
- `.env` file with Supabase credentials:
  ```
  VITE_SUPABASE_URL=your_supabase_url
  VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
  ```

**Note**: Tests 1-2 require network connectivity. Test 3 (static code analysis) runs offline.

### Run All Guards
```bash
node tests/regression-guards.js
```

### Expected Output (Success)
```
🚀 MINIMAL REGRESSION GUARDS
════════════════════════════════════════════════════════════

📋 TEST 1: Relog Cannot Bypass Daily Limits
────────────────────────────────────────────────────────────
✅ PASS: Relog does not reset hands_today
✅ PASS: Relog does not reset last_completed_day

📋 TEST 2: XP Awarded Only Once Per Day
────────────────────────────────────────────────────────────
✅ PASS: XP awarded on 50th hand completion
✅ PASS: XP not awarded again on same day
✅ PASS: last_xp_awarded_date set correctly

📋 TEST 3: Streak Never Updated From Validate-Answer
────────────────────────────────────────────────────────────
✅ PASS: validate-answer does not UPDATE current_streak
✅ PASS: validate-answer does not UPDATE best_streak
✅ PASS: validate-answer documents trigger delegation
✅ PASS: validate-answer does not directly UPDATE profiles table

════════════════════════════════════════════════════════════
📊 RESULTS
════════════════════════════════════════════════════════════
✅ Passed: 9
❌ Failed: 0
📝 Total:  9

✅ ALL GUARDS PASSED - No regressions detected
```

### Failure Output
If any guard fails:
```
❌ FAIL: XP not awarded again on same day
  After 50: 100, After 60: 200

════════════════════════════════════════════════════════════
📊 RESULTS
════════════════════════════════════════════════════════════
✅ Passed: 8
❌ Failed: 1
📝 Total:  9

❌ REGRESSION DETECTED - Some guards failed!
```

**Exit codes**:
- `0` = All guards passed
- `1` = At least one guard failed (regression detected)

## What Gets Created During Tests

The script creates temporary test users to simulate real scenarios:
- Test users have email format: `test-{timestamp}@regression.test`
- All test data (hands, profiles) is cleaned up after each test
- Auth users remain in `auth.users` (require admin cleanup if needed)

## When to Run

### Locally (Before Committing)
Run guards before committing changes to progression logic:
```bash
node tests/regression-guards.js
```

### CI/CD (Recommended)
Add to your CI pipeline:
```yaml
# Example GitHub Actions
- name: Run Regression Guards
  run: node tests/regression-guards.js
  env:
    VITE_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
    VITE_SUPABASE_PUBLISHABLE_KEY: ${{ secrets.SUPABASE_KEY }}
```

## Files

- `regression-guards.js` - Main test script
- `README.md` - This file

## Limitations

**What This IS**:
- Minimal guards for 3 critical regressions
- Fast, focused, no dependencies
- Runs against real Supabase instance

**What This IS NOT**:
- Full test suite
- Unit test framework
- Mocking/stubbing infrastructure
- Performance/load testing

For broader testing needs, consider adding a proper test framework (Jest, Vitest, etc.).

## Troubleshooting

### "Missing VITE_SUPABASE_URL"
- Ensure `.env` file exists in project root
- Verify variables are correctly named

### "Failed to create test user"
- Check Supabase is running and accessible
- Verify publishable key has correct permissions

### Tests timeout
- Increase wait times in script (search for `setTimeout`)
- Check database triggers are enabled and functioning

### Auth users not cleaned up
- Test users remain in `auth.users` table
- Manually delete via Supabase dashboard or admin API if needed
