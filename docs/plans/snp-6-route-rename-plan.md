# Feature Implementation Plan: Route Rename /play → /preflop

**Overall Progress:** `100%`

## TLDR
Rename `/play` route to `/preflop` for cleaner URL structure. Mode selection now happens on the Home page (Today tab) - no more ModeSelector screen in the training flow.

## Critical Decisions
- **Route rename**: `/play` → `/preflop` - clearer URL structure for multiple training modes
- **Landing page (logged-in)**: → `/home` instead of `/play` - let users choose mode
- **Results replay**: → `/home` instead of `/play` - same reason
- **No backward compatibility**: No redirects from `/play`
- **File rename**: `Play.tsx` → `Preflop.tsx` for clarity
- **Remove ModeSelector**: No longer needed in Preflop.tsx

## Tasks

- [x] 🟩 **Step 1: Rename Play.tsx to Preflop.tsx**
  - [x] 🟩 Rename file `src/pages/Play.tsx` → `src/pages/Preflop.tsx`
  - [x] 🟩 Rename component `Play` → `Preflop`
  - [x] 🟩 Update console logs from `[Play]` → `[Preflop]`

- [x] 🟩 **Step 2: Remove ModeSelector logic from Preflop.tsx**
  - [x] 🟩 Remove `useLocation` import and usage
  - [x] 🟩 Remove `preSelectedMode` variable and related code
  - [x] 🟩 Remove `showModeSelector` state and all references
  - [x] 🟩 Remove `handleModeSelect` callback
  - [x] 🟩 Remove `preSelectedModeHandledRef` and its useEffect
  - [x] 🟩 Remove ModeSelector import and render block
  - [x] 🟩 Update initialization to auto-trigger preflop flow on mount

- [x] 🟩 **Step 3: Update App.tsx routing**
  - [x] 🟩 Change import from `Play` → `Preflop`
  - [x] 🟩 Change route from `/play` → `/preflop`

- [x] 🟩 **Step 4: Update navigation references**
  - [x] 🟩 `Home.tsx`: Change `/play` → `/preflop`, remove state passing
  - [x] 🟩 `Landing.tsx`: Change `/play` → `/home` for logged-in users
  - [x] 🟩 `Results.tsx`: Change both `/play` → `/home`

- [x] 🟩 **Step 5: Update auth and header**
  - [x] 🟩 `AuthBootstrap.tsx`: Update protected routes `/play` → `/preflop`
  - [x] 🟩 `Header.tsx`: Update tab active detection `/play` → `/preflop`

- [x] 🟩 **Step 6: Cleanup**
  - [x] 🟩 Delete `src/components/play/ModeSelector.tsx`
  - [x] 🟩 Update `src/components/play/index.ts` to remove ModeSelector export
  - [x] 🟩 Verify build passes
  - [x] 🟩 Test navigation flows
