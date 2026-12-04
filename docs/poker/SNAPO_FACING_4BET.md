# SNAPO FACING 4-BET RANGES

**Target:** €5-10 MTT 6-max tournaments
**Philosophy:** Tighter than GTO, value-heavy, no mixing, avoid marginal postflop spots
**Scenario:** We 3-bet, opponent 4-bets us. Jam or fold?

---

## CORE PRINCIPLES

1. **Never flat-call a 4-bet** — at 50bb, calling a 4-bet leaves SPR < 1. You're committed. Jam or fold.
2. **Continue range is tiny** — only AA, KK, AKs. That's 3 hands. Everything else folds.
3. **QQ is a fold** — at €5-10, 4-bet ranges are AA/KK heavy. QQ has ~18% equity vs KK+ and only ~40% vs the most generous range. Not worth it.
4. **AKo is a fold** — no flush draw, ~35-38% equity vs realistic 4-bet ranges at this level. Below break-even.
5. **No hero calls** — if you 3-bet light and got 4-bet, accept the loss and fold
6. **At 25bb, 3-bet = all-in** — you should never face a 4-bet because your 3-bet is already a jam

---

## 50bb FACING 4-BET (Jam or Fold)

At 50bb, a typical 4-bet is ~20bb. With ~10bb already in the pot, calling requires committing ~30bb more to play a ~50bb pot. SPR after calling ≈ 0.7. There is no postflop game — you're pot-committed. **Always jam or fold.**

| We 3-bet from | 4-bettor | JAM | FOLD |
|----------------|----------|-----|------|
| **Any position** | Any | AA, KK, AKs | QQ, AKo, JJ, everything else |

No positional adjustments. No exceptions. Three hands jam, everything else folds.

> **Why fold QQ?** At €5-10 MTT, 4-bets are rare and almost always AA/KK heavy. QQ has ~18% equity vs KK+ — nowhere near the ~40% needed with dead money. Even against a generous AA/KK/QQ/AKs range, QQ is borderline at best. At this level, when someone 4-bets your 3-bet, they have it.

> **Why fold AKo?** No flush draw, ~35-38% equity vs realistic 4-bet ranges. Below the break-even threshold. The suited version (AKs) gets ~3% extra equity from flush outs which pushes it over the line. AKo doesn't.

---

## 25bb FACING 4-BET

**This situation should not occur.** At 25bb, your 3-bet should already be an all-in jam (as per SNAPO_FACING_3BET). If you min-3-bet at 25bb, you're making an error — fix the 3-bet sizing, not the 4-bet response.

If for some reason you face a 4-bet jam after a min-3-bet at 25bb:

| Hand | Action |
|------|--------|
| **AA, KK** | **CALL** |
| **AKs** | **CALL** (pot odds are too good to fold with dead money) |
| **Everything else** | **FOLD** (including QQ and AKo) |

---

## QUICK DECISION TREES

### AA Facing 4-bet
- **JAM** (always, every position, every stack depth)
- Never slow-play, never flat. Get it in.

### KK Facing 4-bet
- **JAM** (always, every position, every stack depth)
- Only loses to AA. Dead money in the pot makes this a clear jam even when you're occasionally coolered.

### QQ Facing 4-bet
- **FOLD** (always, every position)
- At €5-10, 4-bet ranges are AA/KK heavy. QQ has ~18% equity vs KK+ — crushed.
- Even vs AA/KK/AKs, only ~40% — borderline at best, and many opponents don't 4-bet AKs
- This is NOT the same as QQ vs 3-bet (where 4-betting is correct)

### AKs Facing 4-bet
- **JAM** (always, every position)
- Blocks AA and KK (reduces combos of hands that crush us)
- Flips with QQ, suit gives ~3% extra equity from flush outs
- The only non-pair hand that clears the equity threshold

### AKo Facing 4-bet
- **FOLD** (always, every position)
- ~35-38% equity vs realistic 4-bet ranges — below break-even
- Without the flush draw, doesn't clear the threshold that AKs does
- Don't let the "but it's AK" instinct trick you

### JJ and below Facing 4-bet
- **FOLD** (always)
- Not even close. JJ has ~36% equity vs the widest 4-bet range, worse vs realistic ones
- This is NOT the same as JJ vs 3-bet (where calling is correct)

### AQs / AJs / KQs / any other hand Facing 4-bet
- **FOLD** (always)
- Dominated by AK in their range, crushed by QQ+

---

## THE MATH: WHY THE RANGE IS SO TIGHT

At 50bb with a 4-bet to ~20bb:
- Pot before our decision: ~30bb (open + 3-bet + 4-bet)
- We need to jam ~30bb more to play for ~80bb total
- We need **37.5% equity** to break even on a jam
- AA, KK, AKs all exceed this threshold vs realistic 4-bet ranges
- QQ is borderline (~40% vs generous range, ~18% vs realistic KK+ heavy range) — not worth it at €5-10
- AKo falls short (~35-38% equity) without the flush draw that saves AKs
- JJ falls short (~36% equity) — and that's vs a *wide* 4-bet range

---

## WHY SNAPO IS TIGHTER THAN GTO HERE

GTO might call or jam with JJ, TT, AQs, or even AKo from all positions facing a 4-bet. The theoretical cost of folding these hands is small (~0.5bb/100) because we rarely face 4-bets.

But at €5-10:
- **Opponents 4-bet tighter than GTO** — their range is often KK+, not the balanced range solvers assume
- **Flatting a 4-bet is a disaster** — you're OOP with SPR < 1 and no fold equity postflop
- **QQ and AKo are losing jams at these stakes** — opponents aren't 4-bet bluffing enough to make these profitable
- **4-bets are rare at €5-10** — when they happen, it's almost always a shove with premiums

**Snapo trades a negligible theoretical edge for a huge practical one.** The EV lost from folding QQ/AKo to 4-bets over a tournament is pennies. The EV lost from stacking off into KK+ is dollars.

---

*Last updated: February 2026*
