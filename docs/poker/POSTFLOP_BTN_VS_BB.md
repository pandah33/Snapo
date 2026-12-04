# Snapo – Postflop Training Module

## Context

You are designing a postflop training module for a low-stakes online MTT player (Winamax Spain, 5–10€, 6-max).
Player has strong math/tech background, understands theory, but over-applies high-stakes concepts, especially postflop.

**Goal of this module:**
👉 Reduce EV leaks, prevent spew, and enforce discipline, not solver balance.

**Target outcome:**
- Become a consistent winner at 5–10€
- Build robust, repeatable defaults
- Avoid ego, thin edges, and curiosity plays

---

## Core Philosophy (Must Be Enforced)

| Principle | Priority |
|-----------|----------|
| Exploitative | > theoretical |
| Simplicity | > balance |
| Folding | is winning at low stakes |
| Aggression faced | is value-heavy and underbluffed |
| Big pots | require certainty, not hope |

**Snapo should challenge bad reasoning, not validate it.**

---

## Module Structure (Postflop Drills)

The module is **board-first, not hand-first**.

Each drill asks:
- Bet / Check / Fold / Call — and why

**Feedback must be rule-based, not solver-based.**

---

## FLOP RULES

### Mandatory CHECK Boards

- Low, connected boards (e.g. 876, 765)
- Paired low boards (e.g. 662, 553)
- All multiway pots

**Rule:**
> If BB has more strong hands than me → check entire range.

### Mandatory BET Boards

- High-card, dry boards (Axx, Kxx, Qxx rainbow)
- Broadway-heavy static boards

**Rule:**
> On dry high-card boards, bet small (25–33%) with range.

No creativity. No checking "to trap".

### Small Pocket Pairs on High-Card Dry Boards

Outside of ICM spots, small pocket pairs (22-66) on high-card dry boards should:
1. **Bet flop** — thin value/protection against overcards
2. **Check turn** — if called, opponent has a pair or better
3. **Check river** — realize showdown value, don't bluff

**Rule:**
> Small pairs on dry boards = bet once, then shut down.

### Combo Draws on Dynamic Boards

On high-card dynamic boards (QJ6, KT9, AJ8), BET → CALL with combo draws that include **at least TWO** of the following:

- Flush draw
- Open-ended straight draw
- Pair
- Two overcards

**Examples:**
- NFD + OESD → BET → CALL
- NFD + two overcards → BET → CALL
- NFD + pair → BET → CALL
- NFD alone → CHECK
- OESD alone → CHECK

**Rule:**
> Combo draws (2+ components) on dynamic boards = bet/call. Single draws = check.

---

## TURN RULES

Turn decision is based on two questions only:

1. Did the turn help my range or his range?
2. Do I still have a clear value edge?

### Defaults

- Bad turns (draw-completing, low connectors, scary cards) → **CHECK**
- Turn bets = value only
- No improvement, no added equity → no second barrel

**Hard rule:**
> If a check-raise would make me uncomfortable → I should not be betting.

---

## RIVER RULES

River play is **confidence-only**.

### Betting

- Bet only if clear worse hands call
- No thin value
- No missed-draw bluffs by default

### Facing Bets

- Big river bets are underbluffed
- Default response = **fold**

**Rule:**
> If I'm hoping instead of knowing → check or fold.

---

## FACING AGGRESSION (ALL STREETS)

**Low-stakes aggression is guilty until proven innocent.**

### Check-Raises

| Hand Strength | Action |
|---------------|--------|
| One-pair hands | fold |
| Medium strength | fold |
| Strong draws | call once |
| Big value | continue |

**What qualifies as "strong draw" vs check-raise?**
- Nut flush draw alone is NOT enough to call — need additional equity
- Call requires: NFD + pair, NFD + overcards, NFD + straight draw, or combo draw
- Bare flush draw (even nut) = fold to check-raise

**Rule:**
> Nut flush draw alone ≠ strong draw. Need combo equity to continue vs aggression.

### Donk Bets

- Raise only strong value
- Call only with clear equity
- Otherwise **fold**

### Big Bets / Shoves

- If I beat bluffs but lose to all value → **fold**
- If bluffs can't be named instantly → **fold**

---

## ICM + AGGRESSION RULES

**Under ICM:**
- Chips lost hurt more than chips won
- Calling aggression becomes extremely tight

### Defaults

- One pair vs big bet → **fold**
- No hero calls
- No "he's abusing ICM" assumptions

**Rule:**
> If calling can cripple or bust me → fold unless near-nuts.

---

## Snapo Drill Design Requirements

1. Board-based quizzes (not full hand trees)
2. One decision per scenario
3. Binary feedback: ✅ correct / ❌ mistake / ⚠ acceptable
4. End every drill with: **One reusable takeaway rule**

### Optional Advanced Filters

- "Big Pot Only" mode
- "ICM Mode" toggle
- "Facing Aggression" focused drills

---

## Success Criteria

This module is successful if it:

1. Reduces big losing sessions
2. Increases fold discipline
3. Makes the user less creative and more profitable

**Snapo is a discipline enforcer, not a solver.**

---

*Last updated: 2026-01-21*
