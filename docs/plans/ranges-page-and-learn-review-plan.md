# Ranges Page UI & Learn Page Review Plan

**Status:** Implemented  
**Last updated:** 2026-02-04

## 1. Ranges Page UI – Validated Spec

### Purpose
- **Ranges** = quick reference (situation-first: “I have AJs facing a 3bet, what do I do?”).
- **Learn** = study by position (position-first: “What do I open from CO?”).
- Both are free, read-only; no user editing.

### Stack buckets (final)
- **40+** → use 50bb content (deep play).
- **20–40** → use 25bb content (main strategy; shove or fold vs 3bet, tighter opens).
- **<20** → use 15bb content (push/fold, shove first in).

### Ranges page layout
- **Top bar (sticky):** Search (hand/situation/board type), Quick / Study mode toggle. No global stack selector.
- **Main content:** Always **20–40bb as the main strategy**. In each section, two small addenda:
  - **40bb+:** Short list/table of what’s different when deeper (e.g. “Can call 3bets with JJ, AQs from BTN vs blinds”).
  - **<20bb:** One or two lines (e.g. “Shove or fold only; use shove ranges when first in”).
- **Sidebar (desktop):** Accordion nav: Preflop (Opens, 3bet, Facing 3bet, Call vs open), Postflop (BB vs BTN → board types, placeholders for BTN vs BB, 3bet pots).
- **Mobile:** Same content; sidebar in a Sheet opened by a “Sections” / menu button.
- **Search:** Single bar; results show action + situation; Quick mode = big action only; Study mode = + reasoning/examples.

### Stack presentation on Ranges
- Each section shows:
  1. **Main strategy (20–40bb)** – full table/decision tree (25bb content).
  2. **40bb+** – collapsible or small box: differences only (50bb vs 25bb).
  3. **<20bb** – collapsible or small box: differences only (15bb vs 25bb).

---

## 2. Learn Page Review – Align with Ranges Design

### Current Learn page
- **Route:** `/learn` (Header: “Range”).
- **Structure:** Position-first (UTG, HJ, CO, BTN, SB, BB) × Phase (Preflop, Postflop).
- **Stacks today:** Labels “50bb Deep”, “25bb Deep”, “15bb Shove Range” (data: `stack50bb`, `stack25bb`, 15bb shove).
- **Content:** Opens (50bb + 25bb), Shove (15bb), 3bet (50 + 25), Call vs open (50 + 25), BB defense (50 + 25). Postflop: BTN vs BB board types.

### Review checklist

#### 2.1 Stack terminology (Learn vs Ranges)
- [ ] **Decide policy:** Keep Learn as “50bb / 25bb / 15bb” (exact depths) **or** align labels with Ranges (“40+ / 20–40 / <20”).
- **Option A – Keep 50/25/15 on Learn:** Add a short note at top of Learn: “For quick lookup by stack range (40+, 20–40, <20), use **Ranges**.”
- **Option B – Align labels on Learn:** Rename section headers to “40+ (deep)”, “20–40bb (medium)”, “<20bb (short)” and map to same 50/25/15 data. Ensures one shared vocabulary across app.
- **Recommendation:** Option B for consistency; minimal code change (labels + optional tooltip “Uses 50bb / 25bb / 15bb reference ranges”).

#### 2.2 Learn content structure
- [ ] **Order of sections (preflop):** Currently Opens → Shove → 3bet → Call vs open (BB: defense + 3bet). Consider ordering to mirror Ranges (Opens, 3bet, Facing 3bet, Call vs open) so “Facing 3bet” is discoverable. **Note:** Learn is position-based so “Facing 3bet” would be “when someone 3bets your open” per position; Ranges has a dedicated Facing 3bet section. Either add a “Facing 3bet” subsection under each position on Learn or rely on Ranges for that.
- [ ] **15bb on Learn:** Currently “15bb Shove Range”. Align label with Ranges: e.g. “<20bb – Shove range” and add one line: “Use when under 20bb.”

#### 2.3 Cross-links between Learn and Ranges
- [ ] **Learn → Ranges:** Add a link or button on Learn (e.g. in header or after preflop sections): “Quick lookup by hand or situation → **Ranges**” linking to `/ranges`.
- [ ] **Ranges → Learn:** In Ranges sidebar or top bar, add “Study by position → **Range (Learn)**” linking to `/learn`.
- [ ] **Placement:** One clear link per page (e.g. top-right or under page title).

#### 2.4 Postflop on Learn
- [ ] **Scope:** Learn already has Postflop (BTN vs BB board types). Ranges will have BB vs BTN (and later BTN vs BB, 3bet pots). Confirm Learn postflop stays “study by position” (BTN/BB) and Ranges stays “lookup by situation/board type”; no duplicate content, only cross-links.
- [ ] **Stack on postflop:** If postflop content is stack-dependent, add same stack note (20–40 main, 40+ / <20 differences) or a single line: “Typical for 20–40bb; adjust when 40+ or <20.”

#### 2.5 Data and copy
- [ ] **Single source of truth:** Learn uses `learnContent.ts` (50/25/15). Ranges will use same underlying 50/25/15 content, with 20–40 as main and 40+ / <20 as addenda. No duplicate range data; Ranges can import from `learnContent` or a shared `rangesMaster` that Learn also uses (to be decided at implementation).
- [ ] **Copy:** Ensure any new strings (e.g. “Main strategy (20–40bb)”, “40bb+”, “<20bb”) are in locale files if the app is translated.

#### 2.6 Accessibility and mobile
- [ ] **Learn:** Already has sticky header, sidebar on desktop, Sheet on mobile. Verify focus order and aria-labels; ensure “Range” tab and back button are clear.
- [ ] **Ranges (when built):** Same patterns (sticky bar, sidebar/Sheet, search). Plan aria-labels for search, mode toggle, and stack addenda (e.g. “When 40bb or more”, “When under 20bb”).

---

## 3. Implementation Order (for Ranges + Learn alignment)

1. **Ranges page (new):** Route `/ranges`, layout (top bar, sidebar, content), stack presentation (20–40 main + 40+ / <20 addenda), data from existing docs/learnContent.
2. **Header:** Add “Ranges” (or “Reference”) nav item; decide label and position (e.g. Today | Range | Ranges | Profile or Today | Range ▼ (Study / Reference)).
3. **Learn review:** Apply checklist §2 (stack labels, cross-links, 15bb → <20bb note, optional “Facing 3bet” mention or link to Ranges).
4. **Shared data:** If needed, introduce `rangesMaster` or ensure Ranges reads from same source as Learn; avoid duplicate edits.

---

## 4. Open Decisions

- **Header:** Separate tab “Ranges” vs dropdown under “Range” (Study = Learn, Reference = Ranges). Prefer separate tab for one-tap access.
- **Learn “Facing 3bet”:** Full subsection per position on Learn vs “See Ranges for facing 3bet” link. Prefer link to Ranges to avoid duplication and keep Learn position-centric.
- **Postflop stack:** One line on Learn postflop (“For 20–40bb; see Ranges for 40+ / <20”) vs no stack mention. Prefer one line for consistency.

---

## 5. Summary

| Item | Action |
|------|--------|
| Ranges UI | Validated: 20–40 main, 40+ / <20 addenda per section; search; Quick/Study; sidebar/Sheet. |
| Stack buckets | 40+, 20–40, <20; map to 50bb, 25bb, 15bb content. |
| Learn stack labels | Align with 40+ / 20–40 / <20 (or keep 50/25/15 and add pointer to Ranges). |
| Learn ↔ Ranges | Add one clear cross-link each way. |
| Learn 15bb | Relabel to “<20bb” and add one-line note. |
| Data | Single source (learnContent or rangesMaster); Ranges consumes same 50/25/15 data. |
