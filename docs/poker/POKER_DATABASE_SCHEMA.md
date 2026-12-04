# Poker Database Schema Documentation

## Overview

This document describes the improved poker database schema designed to comprehensively track poker decisions for training purposes. The schema supports both **preflop** and **postflop** scenarios with complete action history, bet sizing, position information, and decision tracking.

## Table of Contents

1. [Core Concepts](#core-concepts)
2. [Database Structure](#database-structure)
3. [Data Fields Explained](#data-fields-explained)
4. [Usage Examples](#usage-examples)
5. [Querying Patterns](#querying-patterns)
6. [Best Practices](#best-practices)

---

## Core Concepts

### Street Differentiation
The schema clearly distinguishes between different streets of play:
- **Preflop**: No board cards, focus on position and hand strength
- **Flop**: 3 community cards, includes preflop action history
- **Turn**: 4 community cards, includes all previous action
- **River**: 5 community cards, complete action history

### Action Tracking
The system tracks:
1. **What action the player faces** (`facing_action`)
2. **How much they need to call/act on** (`facing_amount_bb`)
3. **Complete history of all actions** (`action_history`)
4. **Preflop context for postflop decisions** (`preflop_action`)

### Position Awareness
Every hand records:
- Hero's position
- Opponent's position(s)
- Number of players at the table
- Effective stack sizes

---

## Database Structure

### Main Table: `game_hands`

```sql
CREATE TABLE public.game_hands (
    -- Core fields for identification and tracking
    id UUID PRIMARY KEY,
    session_id UUID,
    user_id UUID NOT NULL,
    created_at TIMESTAMP,
    answered_at TIMESTAMP,

    -- Game context
    street poker_street NOT NULL,
    spot_type TEXT NOT NULL,
    stack_bb DECIMAL(10,2) NOT NULL,

    -- Position
    hero_position TEXT NOT NULL,
    villain_position TEXT,
    num_players INTEGER DEFAULT 9,

    -- Action facing hero
    facing_action facing_action_type NOT NULL,
    facing_amount_bb DECIMAL(10,2),
    pot_size_bb DECIMAL(10,2) NOT NULL,
    effective_stack_bb DECIMAL(10,2),

    -- Board (postflop)
    board_cards TEXT[],

    -- Hand
    hero_cards TEXT[] NOT NULL,
    hand_notation TEXT NOT NULL,

    -- History
    preflop_action JSONB,
    action_history JSONB,
    situation_description TEXT,

    -- Decision
    correct_action player_action NOT NULL,
    correct_sizing_bb DECIMAL(10,2),
    user_action player_action,
    user_sizing_bb DECIMAL(10,2),
    is_correct BOOLEAN,
    is_sizing_correct BOOLEAN,

    -- Learning
    solver_ev DECIMAL(10,4),
    alternative_actions JSONB,
    tags TEXT[],
    difficulty_level INTEGER,
    notes TEXT
);
```

### Enums

#### poker_street
```sql
CREATE TYPE poker_street AS ENUM ('preflop', 'flop', 'turn', 'river');
```

#### facing_action_type
```sql
CREATE TYPE facing_action_type AS ENUM (
    'none',    -- First to act
    'limp',    -- Someone limped
    'open',    -- First raise
    'call',    -- Someone called
    'raise',   -- Generic raise
    '3bet',    -- Three-bet
    '4bet',    -- Four-bet
    '5bet',    -- Five-bet+
    'check',   -- Someone checked
    'allin'    -- All-in
);
```

#### player_action
```sql
CREATE TYPE player_action AS ENUM (
    'fold', 'check', 'call', 'raise',
    'open', '3bet', '4bet', 'allin', 'limp'
);
```

---

## Data Fields Explained

### Street (`street`)
Indicates which betting round the decision occurs on:
- `preflop`: Before community cards
- `flop`: After first 3 community cards
- `turn`: After 4th community card
- `river`: After 5th community card

### Spot Type (`spot_type`)
Categories of poker situations:
- **Preflop**: `OPEN`, `DEFEND_VS_OPEN`, `3BET`, `4BET`, `SQUEEZE`, `ISO`, `SHOVE`
- **Postflop**: `CBET`, `DEFEND_CBET`, `FLOAT`, `PROBE`, `CHECK_RAISE`, `DONK_BET`

### Facing Action (`facing_action`)
What action the player must respond to:
- `none`: Hero is first to act
- `open`: Facing an open raise
- `3bet`: Facing a three-bet
- `4bet`: Facing a four-bet
- `check`: Facing a check
- etc.

### Facing Amount (`facing_amount_bb`)
How many big blinds the player needs to call. `NULL` if no bet to call.

### Pot Size (`pot_size_bb`)
Total pot size in big blinds before hero acts.

### Board Cards (`board_cards`)
Array of community cards (postflop only):
- Flop: `['Ah', 'Kd', '7s']`
- Turn: `['Ah', 'Kd', '7s', '2c']`
- River: `['Ah', 'Kd', '7s', '2c', 'Qh']`

### Action History (`action_history`)
Complete JSONB record of all actions:

```json
{
  "preflop": {
    "actions": [
      {"position": "CO", "action": "fold"},
      {"position": "BTN", "action": "raise", "amount_bb": 2.5},
      {"position": "SB", "action": "fold"}
    ],
    "pot_bb": 3.5
  },
  "flop": {
    "cards": ["Ah", "Kd", "7s"],
    "actions": [
      {"position": "BB", "action": "check"},
      {"position": "BTN", "action": "bet", "amount_bb": 15}
    ],
    "pot_bb": 35
  }
}
```

### Preflop Action (`preflop_action`)
Specifically tracks preflop action sequence (crucial for postflop decisions):

```json
{
  "actions": [
    {"position": "BTN", "action": "raise", "amount_bb": 2.5},
    {"position": "SB", "action": "fold"},
    {"position": "BB", "action": "call", "amount_bb": 1.5}
  ],
  "pot_bb": 5
}
```

### Alternative Actions (`alternative_actions`)
Shows other viable options with expected values:

```json
{
  "fold": {"ev": 0, "frequency": 0.1},
  "call": {"ev": 0.5, "frequency": 0.3},
  "raise": {"ev": 1.2, "frequency": 0.6}
}
```

### Tags (`tags`)
Categorization tags for filtering:
- `['3bet-pot', 'in-position', 'deep-stacked']`
- `['multiway', 'oop', 'bluff']`

### Explanation (`explanation`)
Educational text shown to users after they answer (especially useful when they fail). This should provide:
- Opening/defending ranges for the specific position and stack depth
- GTO strategy explanation
- Key concepts for the situation
- Range charts or percentages

**Example explanations:**

**BB 50BB Opening Range:**
```
"At 50BB effective, the BB should defend against a BTN open with approximately 40-45% of hands.
This includes:
- All pocket pairs (22+)
- All broadway cards (KQ+, KJ+, QJ+)
- Suited connectors (76s+, 65s+, 54s)
- Suited Aces (A2s+)
- Offsuit hands like KQo, KJo, QJo

The correct action with 72o is to fold as it's too weak to defend profitably, even in position."
```

**CO Opening Strategy:**
```
"From CO at 100BB, you should open approximately 25-30% of hands with a min-raise.
Your opening range includes:
- All pocket pairs (22+)
- All suited broadway (AKs, AQs, AJs, ATs, KQs, KJs, KTs, QJs, QTs, JTs)
- All offsuit broadway (AKo, AQo, AJo, ATo, KQo, KJo)
- Suited connectors and one-gappers (T9s, 98s, 87s, 76s, 65s, 54s)
- Suited Aces (A9s+, sometimes A5s-A2s for balance)

With this hand, raising 2.5BB is the GTO play."
```

**3bet vs BTN Open:**
```
"When BTN opens and you're in the BB with 100BB, your 3-bet range should be polarized:

Value (Strong hands):
- Premium pairs: QQ+, AK
- Sometimes AQs, JJ for balance

Bluffs (Hands with good blockers):
- A5s-A2s (blocks AA, AK)
- K5s-K2s (blocks KK, AK)
- Some suited connectors (76s, 65s, 54s)

With this hand (QQ), you should 3-bet to approximately 10BB (3.5-4x the open size).
Calling is also acceptable but 3-betting is higher EV and builds the pot with a strong hand."
```

**Postflop Cbet Explanation:**
```
"As the preflop raiser on an Ace-high board (A♥K♦7♠), you should continuation bet with a high frequency.

Your range has more Aces and strong hands than the BB's calling range.
This is a favorable board for your range advantage.

Recommended sizing: 33-40% pot (3-4BB into 10BB pot)
Frequency: ~70-80% of your range

With top pair (AQ), betting for value is clearly correct. You're targeting:
- Second pairs (KJ, K9, 77)
- Weak Aces (A9, A8, A7)
- Draws that might call

Bet 3.5BB and continue on most turns."
```

---

## Usage Examples

### Example 1: Preflop Open Decision

```sql
INSERT INTO game_hands (
    user_id,
    street,
    spot_type,
    hero_position,
    stack_bb,
    facing_action,
    pot_size_bb,
    hero_cards,
    hand_notation,
    correct_action,
    correct_sizing_bb,
    num_players,
    situation_description,
    explanation
) VALUES (
    'user-uuid-here',
    'preflop',
    'OPEN',
    'CO',
    100,
    'none',
    1.5,
    ARRAY['As', 'Ks'],
    'AKs',
    'open',
    2.5,
    9,
    'CO opens AKs in 9-handed game, 100BB deep',
    'From CO at 100BB, you should open approximately 25-30% of hands. AKs is a premium hand and should always be opened for 2.5BB. Your opening range includes all pocket pairs, all suited broadway, suited connectors, and suited Aces.'
);
```

### Example 2: Preflop 3bet Decision (BB vs BTN at 100BB)

```sql
INSERT INTO game_hands (
    user_id,
    street,
    spot_type,
    hero_position,
    villain_position,
    stack_bb,
    facing_action,
    facing_amount_bb,
    pot_size_bb,
    hero_cards,
    hand_notation,
    correct_action,
    correct_sizing_bb,
    preflop_action,
    situation_description,
    explanation
) VALUES (
    'user-uuid-here',
    'preflop',
    'DEFEND_VS_OPEN',
    'BB',
    'BTN',
    100,
    'open',
    2.5,
    4,
    ARRAY['Qh', 'Qs'],
    'QQ',
    '3bet',
    10,
    '{
        "actions": [
            {"position": "BTN", "action": "raise", "amount_bb": 2.5},
            {"position": "SB", "action": "fold"}
        ],
        "pot_bb": 4
    }'::jsonb,
    'BTN opens to 2.5BB, action on BB with QQ',
    'When BTN opens and you''re in BB at 100BB, your 3-bet range should be polarized. QQ is a premium value hand that should 3-bet to approximately 10BB (3.5-4x the open). Your 3-bet range includes QQ+, AK for value, plus bluffs like suited wheel Aces (A5s-A2s) and suited Kings (K5s-K2s) that block villain''s continuing range.'
);
```

### Example 2b: BB Defending at 50BB (Educational Example)

```sql
INSERT INTO game_hands (
    user_id,
    street,
    spot_type,
    hero_position,
    villain_position,
    stack_bb,
    facing_action,
    facing_amount_bb,
    pot_size_bb,
    hero_cards,
    hand_notation,
    correct_action,
    preflop_action,
    situation_description,
    explanation,
    difficulty_level
) VALUES (
    'user-uuid-here',
    'preflop',
    'DEFEND_VS_OPEN',
    'BB',
    'BTN',
    50,
    'open',
    2.5,
    4,
    ARRAY['7h', '2c'],
    '72o',
    'fold',
    '{
        "actions": [
            {"position": "BTN", "action": "raise", "amount_bb": 2.5},
            {"position": "SB", "action": "fold"}
        ],
        "pot_bb": 4
    }'::jsonb,
    'BTN opens to 2.5BB at 50BB effective, action on BB with 72o',
    'At 50BB effective, BB should defend against BTN open with approximately 40-45% of hands.

Your defending range includes:
- All pocket pairs (22+)
- All broadway combinations (any two cards T+)
- Suited connectors (76s+, 65s+, 54s)
- All suited Aces (A2s+)
- Strong offsuit hands (KQo, KJo, QJo, ATo+)

72o is the worst hand in poker and should always be folded against a raise. It has poor playability, no high-card value, and almost never flops well. Even getting 2.6:1 pot odds, this hand loses money in the long run when calling.',
    1
);
```

### Example 3: Postflop Continuation Bet

```sql
INSERT INTO game_hands (
    user_id,
    street,
    spot_type,
    hero_position,
    villain_position,
    stack_bb,
    facing_action,
    pot_size_bb,
    effective_stack_bb,
    board_cards,
    hero_cards,
    hand_notation,
    correct_action,
    correct_sizing_bb,
    preflop_action,
    action_history,
    tags,
    situation_description
) VALUES (
    'user-uuid-here',
    'flop',
    'CBET',
    'BTN',
    'BB',
    97.5,
    'check',
    5,
    97.5,
    ARRAY['Ah', 'Kd', '7s'],
    ARRAY['As', 'Qc'],
    'AQo',
    'raise',
    3.75,
    '{
        "actions": [
            {"position": "BTN", "action": "raise", "amount_bb": 2.5},
            {"position": "BB", "action": "call", "amount_bb": 1.5}
        ],
        "pot_bb": 5
    }'::jsonb,
    '{
        "preflop": {
            "actions": [
                {"position": "BTN", "action": "raise", "amount_bb": 2.5},
                {"position": "BB", "action": "call", "amount_bb": 1.5}
            ],
            "pot_bb": 5
        },
        "flop": {
            "cards": ["Ah", "Kd", "7s"],
            "actions": [
                {"position": "BB", "action": "check"}
            ],
            "pot_bb": 5
        }
    }'::jsonb,
    ARRAY['srp', 'in-position', 'top-pair'],
    'BTN opened preflop, BB called. Flop AK7r, BB checks. Hero has top pair with AQ.'
);
```

### Example 4: Postflop Facing a Bet

```sql
INSERT INTO game_hands (
    user_id,
    street,
    spot_type,
    hero_position,
    villain_position,
    stack_bb,
    facing_action,
    facing_amount_bb,
    pot_size_bb,
    effective_stack_bb,
    board_cards,
    hero_cards,
    hand_notation,
    correct_action,
    preflop_action,
    action_history,
    alternative_actions,
    tags,
    difficulty_level,
    situation_description
) VALUES (
    'user-uuid-here',
    'turn',
    'DEFEND_CBET',
    'BB',
    'BTN',
    90,
    'raise',
    15,
    38.75,
    90,
    ARRAY['9h', '8d', '7c', '2s'],
    ARRAY['Th', '9s'],
    'T9s',
    'call',
    '{
        "actions": [
            {"position": "BTN", "action": "raise", "amount_bb": 2.5},
            {"position": "BB", "action": "call", "amount_bb": 1.5}
        ],
        "pot_bb": 5
    }'::jsonb,
    '{
        "preflop": {
            "actions": [
                {"position": "BTN", "action": "raise", "amount_bb": 2.5},
                {"position": "BB", "action": "call", "amount_bb": 1.5}
            ],
            "pot_bb": 5
        },
        "flop": {
            "cards": ["9h", "8d", "7c"],
            "actions": [
                {"position": "BB", "action": "check"},
                {"position": "BTN", "action": "bet", "amount_bb": 3.75},
                {"position": "BB", "action": "call", "amount_bb": 3.75}
            ],
            "pot_bb": 12.5
        },
        "turn": {
            "cards": ["9h", "8d", "7c", "2s"],
            "actions": [
                {"position": "BB", "action": "check"},
                {"position": "BTN", "action": "bet", "amount_bb": 15}
            ],
            "pot_bb": 27.5
        }
    }'::jsonb,
    '{
        "fold": {"ev": 0, "frequency": 0.15},
        "call": {"ev": 2.3, "frequency": 0.55},
        "raise": {"ev": 2.1, "frequency": 0.30}
    }'::jsonb,
    ARRAY['srp', 'oop', 'draw', 'top-pair'],
    3,
    'OOP in single-raised pot. Flop 987r with T9s (top pair + OESD). Called flop cbet. Turn 2s, villain bets 15BB into 12.5BB pot.'
);
```

---

## Querying Patterns

### Get All Preflop Hands for a User

```sql
SELECT * FROM game_hands
WHERE user_id = 'user-uuid'
  AND street = 'preflop'
ORDER BY created_at DESC;
```

### Get Hands Facing a 3bet

```sql
SELECT * FROM game_hands
WHERE user_id = 'user-uuid'
  AND facing_action = '3bet'
ORDER BY created_at DESC;
```

### Get Postflop Hands with Complete History

```sql
SELECT
    id,
    street,
    hero_position,
    board_cards,
    preflop_action,
    action_history,
    facing_amount_bb,
    pot_size_bb,
    correct_action,
    user_action,
    is_correct
FROM game_hands
WHERE user_id = 'user-uuid'
  AND street IN ('flop', 'turn', 'river')
ORDER BY created_at DESC;
```

### Get Accuracy by Position

```sql
SELECT
    hero_position,
    COUNT(*) as total_hands,
    SUM(CASE WHEN is_correct THEN 1 ELSE 0 END) as correct_hands,
    ROUND(AVG(CASE WHEN is_correct THEN 100.0 ELSE 0 END), 2) as accuracy_pct
FROM game_hands
WHERE user_id = 'user-uuid'
  AND is_correct IS NOT NULL
GROUP BY hero_position
ORDER BY accuracy_pct DESC;
```

### Get Hands by Difficulty and Street

```sql
SELECT
    street,
    difficulty_level,
    COUNT(*) as total,
    ROUND(AVG(CASE WHEN is_correct THEN 100.0 ELSE 0 END), 2) as accuracy_pct
FROM game_hands
WHERE user_id = 'user-uuid'
  AND difficulty_level IS NOT NULL
  AND is_correct IS NOT NULL
GROUP BY street, difficulty_level
ORDER BY street, difficulty_level;
```

### Get Hands with Specific Tags

```sql
SELECT * FROM game_hands
WHERE user_id = 'user-uuid'
  AND tags && ARRAY['3bet-pot', 'in-position']
ORDER BY created_at DESC;
```

---

## Best Practices

### 1. Always Include Complete Context for Postflop

When creating postflop hands, always include:
- `preflop_action`: What happened preflop
- `action_history`: Complete history including current street
- `board_cards`: All community cards
- `situation_description`: Human-readable explanation

### 2. Use Consistent Positioning Notation

Stick to standard positions:
- BTN (Button)
- CO (Cutoff)
- HJ (Hijack)
- MP (Middle Position)
- EP (Early Position)
- SB (Small Blind)
- BB (Big Blind)

### 3. Track Bet Sizing Accurately

Always use big blinds (BB) as the unit:
- `stack_bb`: 100 (for 100BB)
- `facing_amount_bb`: 2.5 (for 2.5BB raise)
- `pot_size_bb`: 5 (for 5BB pot)

### 4. Tag Appropriately

Use tags to make hands easily filterable:
- Position: `in-position`, `oop`
- Pot type: `srp`, `3bet-pot`, `4bet-pot`
- Stack depth: `deep-stacked`, `short-stacked`
- Hand type: `draw`, `made-hand`, `bluff`, `value`
- Player count: `heads-up`, `multiway`

### 5. Set Difficulty Levels

Help users practice progressively:
- 1: Beginner (obvious folds/calls)
- 2: Easy (clear-cut situations)
- 3: Intermediate (some nuance)
- 4: Advanced (close decisions)
- 5: Expert (very close, solver-dependent)

### 6. Include Alternative Actions for Learning

When creating training hands, include `alternative_actions` to show:
- Why one action is superior
- How close other options are
- Frequencies for mixed strategies

---

## Migration from Old Schema

If you have existing data in the old `game_hands` table, you'll need to:

1. **Backup your data** before running the migration
2. **Map old fields to new fields**:
   - Old `spot_type` → Use to determine `street` and new `spot_type`
   - Old `hand_notation` → Keep same
   - Old `hero_position` → Keep same
   - Old `stack_bb` → Keep same
   - Add new required fields with sensible defaults

3. **Run the migration**: `supabase/migrations/20260107000000_improve_poker_database.sql`

4. **Update application code** to use new types from `src/types/poker-hands.ts`

---

## Summary

The improved poker database schema provides:

✓ Clear **preflop/postflop** differentiation
✓ Complete **action history** tracking
✓ Detailed **position** information
✓ **Bet sizing** and **pot odds** data
✓ **Board cards** for postflop situations
✓ **GTO solver** integration (EVs and frequencies)
✓ Flexible **tagging** and **difficulty** levels
✓ **Type-safe** TypeScript definitions

This schema supports building a comprehensive poker training application with accurate situation tracking and detailed performance analytics.
