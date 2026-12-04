# Snapo – Postflop BB vs BTN Strategy

## Context

BB vs BTN single-raised pot, postflop. Low-stakes online MTT (Winamax Spain, 5-10E, 6-max).

**Core principle:** BTN has position. BB has a discipline edge.
BB checks to BTN 100% of the time on the flop. The entire strategy is about what to do after BTN acts.

**One-liner:** BB vs BTN at low stakes: call once with a reason, fold without one. Discipline prints more than aggression.

---

## General Rules

1. BB always checks to BTN on the flop
2. BB never donk-bets (no exceptions)
3. BB defends based on hand strength vs board texture
4. Calling once and folding to a second barrel is a valid, profitable line
5. Check-raising is reserved for monster hands only
6. Low-stakes aggression from BTN is guilty until proven innocent

---

## Board Type 1: High Dry Boards (Axx / Kxx / Qxx Rainbow)

**Dynamic:** BTN has nut advantage, c-bets range at 1/3 pot. BB never fights for initiative.

BB checks 100%.

| Action | Hands |
|--------|-------|
| **Check-call** | Top pair (any kicker), overpairs, middle pair, sets, any flush draw, OESD |
| **Check-raise** | Two pair+, monster combo draws (NFD + OESD, NFD + pair + overcards) |
| **Check-fold** | Bottom pair, bare gutshots, bare BDFD, unpaired no-draw hands |

### Key Rules

- Top pair any kicker calls once -- even weak kickers on dry boards
- Middle pair calls once, folds to second barrel
- Any flush draw (nut or low) calls -- 9 outs is 9 outs on the flop
- OESD calls once
- No "range raises", no ego plays
- Bottom pair is not worth defending even against a small c-bet

### Examples

- Board: As 7d 2c | Hand: Ah 9c -> Check-call (top pair)
- Board: Ks 8d 3h | Hand: Jh 8h -> Check-call (middle pair, fold to turn bet)
- Board: Qs 7s 4d | Hand: 9s 6s -> Check-call (flush draw)
- Board: As Kd 7c | Hand: 5h 5c -> Check-fold (bottom pair, no equity)

---

## Board Type 2: Low Disconnected Boards (872 / 953 / T62)

**Dynamic:** BB connects better with these boards. BTN checks often, occasionally stabs.

| Action | Hands |
|--------|-------|
| **Check-call** | Any pair, OESD, any flush draw, BDFD + overcard |
| **Check-raise** | Sets, two pair, strong combo draws (FD + OESD, FD + pair) |
| **Check-fold** | Unpaired no-draw hands, bare gutshots |

### Key Rules

- Any pair calls once -- BB's pairs are live on these textures
- BTN should barely be betting these boards; when BTN does bet, pairs have equity
- Flush draws (any) call once
- OESD calls once
- Check-raise is strong because BTN's betting range is capped on these boards

### Examples

- Board: 8d 7c 2s | Hand: Th Tc -> Check-call (overpair)
- Board: 9s 5d 3c | Hand: 6h 5h -> Check-call (middle pair)
- Board: Ts 6d 2c | Hand: 8s 4s -> Check-call (flush draw)
- Board: 8d 7c 2s | Hand: 8h 7h -> Check-raise (top two pair)

---

## Board Type 3: Medium / Connected Boards (JT6 / QJ7 / 987) -- LEAK ZONE

**Dynamic:** Dynamic boards with many draws and strong hands possible. Pot control > aggression.

| Action | Hands |
|--------|-------|
| **Check-call** | Any pair, OESD, any flush draw, combo draws |
| **Check-raise** | Nut hands only -- sets, straights, monster combo draws |
| **Check-fold** | Unpaired no-draw, bare gutshots, bare BDFD |

### Key Rules

- Default = check-call. This is the leak zone -- resist the urge to raise
- Any pair calls once, folds to aggression
- Any flush draw calls once (bare or nut, doesn't matter on the flop)
- OESD calls once
- **NEVER raise:** one pair, weak two pair, "protection raises"
- These boards are where most money is lost -- discipline is everything

### Examples

- Board: Js Td 6c | Hand: Jh 4h -> Check-call (top pair, fold to raise)
- Board: Qs Jd 7c | Hand: 9s 8s -> Check-call (OESD)
- Board: 9h 8d 7c | Hand: Ah 8h -> Check-call (middle pair)
- Board: Js Ts 6d | Hand: 7s 5s -> Check-call (flush draw)
- Board: Qs Jd 7c | Hand: Qs Js -> Check-raise (top two pair)

---

## Board Type 4: Paired Boards (772 / TT4 / 883)

**Dynamic:** BTN stabs, then gives up. Narrow continuing ranges for both players.

| Action | Hands |
|--------|-------|
| **Check-call** | Any pair, ace-high |
| **Check-raise** | Trips, full houses |
| **Check-fold** | Unpaired below ace-high, no draw |

### Key Rules

- BTN's c-bet range is narrow on paired boards -- when BTN bets, it means something
- But BTN also gives up on the turn with air, so calling once is the exploit
- Any pair calls once -- if BTN bets turn, fold
- Ace-high has enough showdown value to call one street
- Check-raise ONLY with trips or better -- raising light here is suicide
- You cannot "put pressure" by calling. Calling once and letting BTN give up IS the pressure

### Examples

- Board: 7s 7d 2c | Hand: Th Td -> Check-call (overpair)
- Board: Ts Td 4c | Hand: Ah Kh -> Check-call (ace-high, fold to turn barrel)
- Board: 8s 8d 3c | Hand: 8h 5h -> Check-raise (trips)
- Board: 7s 7d 2c | Hand: Jh 4c -> Check-fold (no pair, no draw)

---

## C-bet Sizing Defense

BTN's sizing tells you how wide to defend.

| BTN Sizing | BB Response |
|------------|-------------|
| **1/3 pot** | Defend wide per tables above -- BTN is betting range |
| **1/2 pot+** | Tighten up -- drop bare draws, keep pairs + combo draws only |

### Rules

- Small c-bet = BTN is betting wide, defend with the full tables above
- Larger c-bet = BTN is polarized, respect it. Only continue with pairs and combo draws
- Never fancy-raise against a big c-bet -- BTN has it

---

## Turn Rules

After calling the flop, two questions:

1. **Did the turn help my range or his?**
2. **Do I still have enough equity to continue?**

### Defaults

- Called flop with middle pair, turn is a blank -> Check-fold to a bet (BTN has it)
- Called flop with a draw, turn completes it -> Check-call or check-raise for value
- Called flop with a draw, turn misses -> Check-fold to a bet (don't chase)
- Called flop with top pair, scary turn card -> Check-fold to aggression

**Hard rule:** If BTN barrels the turn after you called flop with a marginal hand, fold. Two barrels at low stakes = value.

---

## River Rules

River play is confidence-only.

### Betting

- Bet only if clear worse hands call
- No thin value
- No missed-draw bluffs

### Facing Bets

- Big river bets are underbluffed at low stakes
- Default = fold

**Rule:** If I'm hoping instead of knowing -> check or fold.

---

## Facing Aggression (All Streets)

Low-stakes aggression is guilty until proven innocent.

### Check-Raises from BTN

| Hand Strength | Action |
|---------------|--------|
| One pair | Fold |
| Medium strength (weak two pair) | Fold |
| Combo draws (FD + pair, FD + OESD) | Call once |
| Strong value (sets, straights, nut two pair) | Continue / re-raise |

**Rule:** Bare flush draw (even nut) = fold to a check-raise. Need combo equity to continue vs aggression.

### Big Bets / Shoves

- If I beat bluffs but lose to all value -> Fold
- If I can't name the bluffs instantly -> Fold

---

## Red-Flag Auto-Fails

These are automatic mistakes -- never do them:

1. Raising flop with one pair on connected boards
2. "I don't want to give a free card" reasoning
3. Turning medium-strength hands into bluffs
4. Playing big pots OOP without nut advantage
5. Calling bare gutshots anywhere
6. Donk-betting into BTN

---

## Summary Matrix

| Board Type | Check-Call | Check-Raise | Check-Fold |
|------------|-----------|-------------|------------|
| **High dry (Axx/Kxx/Qxx)** | TP, MP, overpairs, sets, any FD, OESD | 2p+, monster combos | Bottom pair, gutshots, BDFD, air |
| **Low disconnected (872/953)** | Any pair, OESD, any FD, BDFD+overcard | Sets, 2p, strong combos | Unpaired no-draw, gutshots |
| **Medium connected (JT6/QJ7)** | Any pair, OESD, any FD, combos | Nuts only (sets, straights) | Unpaired no-draw, gutshots, BDFD |
| **Paired (772/TT4)** | Any pair, ace-high | Trips, full houses | Unpaired below A-high |

---

## Success Criteria

This strategy is successful if it:

1. Reduces big losing sessions from OOP play
2. Prevents raising one-pair on dynamic boards
3. Makes the player fold more and win more
4. Enforces the "call once, evaluate turn" discipline

**Snapo is a discipline enforcer, not a solver.**

---

*Last updated: 2026-02-01*
*Companion doc: POSTFLOP_BTN_VS_BB.md (BTN perspective)*
