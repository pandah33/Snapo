# Snapo — Lovable Prompt Template (UI Work)

**(No Vibes Allowed — UI Edition)**

## 1. Screen(s) in Scope

List exactly which screens/components are being designed/edited:

- …
- …

**Out of scope (must not be changed):**

- core mechanics behavior
- copy that defines rules (streak/XP meaning)
- any admin-only UI visibility rules

## 2. UX Invariants (Must Stay True)

Lovable must not introduce UI that implies any of the following unless confirmed by server state:

- streak increased
- XP awarded
- daily limit reset
- progress saved

**UI must remain consistent with these truths:**

- streak increments only when the daily set is completed
- XP is awarded only on daily completion, once per day
- missing a day resets streak
- no streak freezes, no recovery tokens (MVP)

## 3. MVP Discipline (Hard Gate)

Lovable must NOT introduce:

- new game mechanics (boosters, multipliers, shops, currencies)
- progression trees
- "claim rewards" flows
- quests/missions
- anything that adds cognitive load or "it depends"

**If it feels clever, it's not MVP.**

## 4. Information Hierarchy

UI must make these clear at a glance:

- What the user should do now (play daily hands)
- Current streak status
- XP as secondary (supporting signal)

**Cards remain the brightest visual anchor.**

## 5. Visual Style Constraints (From PRD)

- Retro arcade / pastel synthwave
- Bright, playful, clean contrast
- No crypto-neon / cyberpunk heavy glow
- Background: warm dark gray or deep blue (not pure black)
- Accents: pastel cyan, soft purple, muted orange, cream

## 6. Output Requirements

Lovable must output:

- final screen designs
- badge/achievement visual direction (names + levels)
- component notes (what is dynamic vs static)
- copy text exactly as intended (no ambiguous wording)

## 7. Accuracy Check (No Misleading UI)

Before finalizing, confirm:

- [ ] streak UI reflects actual streak logic
- [ ] XP UI reflects actual XP awarding logic
- [ ] no UI implies rewards were granted when they weren't
- [ ] admin tools are not visible to normal users

## 8. Acceptance Criteria

This UI work is "done" only if:

- it is visually improved without changing product meaning
- it strengthens clarity and habit formation
- it introduces zero new mechanics
- it does not contradict server-side truth

---

## Bottom Line

**Make it more fun and alive — without adding vibes that change behavior.**
