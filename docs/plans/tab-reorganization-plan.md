# Tab Reorganization Plan

**Overall Progress:** `100%`

## TLDR
Reorganize navigation from 4 tabs (Train, Postflop, Learn, Profile) to 3 tabs (Today, Range, Profile). The Today tab consolidates daily training (preflop + postflop + coming soon lesson). Range tab is renamed Learn. UI reorganization only - no new features.

## Critical Decisions
- **Use existing Home page as Today hub** - Already shows preflop/postflop/ranges cards, needs minimal changes
- **Keep routes as-is** - `/home` becomes Today tab destination, `/learn` stays (just rename label to Range)
- **Preserve independent daily limits** - Preflop (50) and postflop (50) remain separate per existing schema
- **Add "Daily Lesson" placeholder** - Coming soon section, no functionality yet

## Tasks

- [x] 🟩 **Step 1: Update Header Navigation**
  - [x] 🟩 Change navItems from 4 tabs to 3 (Today, Range, Profile)
  - [x] 🟩 Update Today tab to point to `/home`
  - [x] 🟩 Rename Learn to Range (keep `/learn` route)
  - [x] 🟩 Fetch both `hands_today` + `postflop_hands_today` for progress indicator

- [x] 🟩 **Step 2: Update Translation Keys**
  - [x] 🟩 Add `header.today` in en.ts and es.ts
  - [x] 🟩 Add `header.range` in en.ts and es.ts

- [x] 🟩 **Step 3: Enhance Home Page as Today Hub**
  - [x] 🟩 Add dual progress indicators (preflop X/50, postflop Y/50)
  - [x] 🟩 Add "Daily Lesson - Coming Soon" placeholder card
  - [x] 🟩 Ensure pulse/glow on incomplete training cards

- [x] 🟩 **Step 4: Update Header Active State**
  - [x] 🟩 Highlight Today tab when on `/home`, `/play`, or `/postflop`
  - [x] 🟩 Highlight Range tab when on `/learn`

- [x] 🟩 **Step 5: Test & Verify**
  - [x] 🟩 Verify all tab navigation works
  - [x] 🟩 Check mobile responsiveness
  - [x] 🟩 Confirm daily limits display correctly

## Completion Notes
- Build passes without errors
- Dev server starts successfully
- All 3 tabs implemented: Today, Range, Profile
