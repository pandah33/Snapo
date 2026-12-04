#!/usr/bin/env python3
"""
Fix completeRanges.json:
1. Correct action mismatches against documented rules
2. Reassign difficulty levels with balanced d3 pool
"""

import json
from collections import Counter

RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2']
RANK_VAL = {r: 14 - i for i, r in enumerate(RANKS)}


def pairs_plus(low):
    low_val = RANK_VAL[low[0]]
    return [r + r for r in RANKS if RANK_VAL[r] >= low_val]


def pairs_range(low, high):
    lo = RANK_VAL[low[0]]
    hi = RANK_VAL[high[0]]
    return [r + r for r in RANKS if lo <= RANK_VAL[r] <= hi]


def suited_plus(prefix, low_kicker):
    lo = RANK_VAL[low_kicker[0]]
    return [prefix + r + 's' for r in RANKS if lo <= RANK_VAL[r] < RANK_VAL[prefix]]


def suited_range(prefix, low, high):
    lo_v = RANK_VAL[low[0]]
    hi_v = RANK_VAL[high[0]]
    return [prefix + r + 's' for r in RANKS if lo_v <= RANK_VAL[r] <= hi_v]


def offsuit_plus(prefix, low_kicker):
    lo = RANK_VAL[low_kicker[0]]
    return [prefix + r + 'o' for r in RANKS if lo <= RANK_VAL[r] < RANK_VAL[prefix]]


# --- 50bb OPEN ranges ---
OPEN_50BB = {
    'UTG': set(
        pairs_plus('22') +
        suited_range('A', '2', '5') + suited_plus('A', 'J') +
        offsuit_plus('A', 'Q') + ['KQs']
    ),
    'HJ': set(
        pairs_plus('22') +
        suited_range('A', '2', '5') + suited_plus('A', 'T') +
        offsuit_plus('A', 'T') + ['KQs', 'QJs', 'JTs', 'KQo']
    ),
    'CO': set(
        pairs_plus('22') +
        suited_plus('A', '2') + offsuit_plus('A', '8') +
        suited_plus('K', '9') +
        ['KTs', 'KJs', 'KQs', 'QTs', 'QJs', 'JTs'] +
        offsuit_plus('K', 'J') + ['T9s', '98s', '87s', '76s']
    ),
    'BTN': set(
        pairs_plus('22') + suited_plus('A', '2') + offsuit_plus('A', '2') +
        suited_plus('K', '2') +
        [f'Q{r}s' for r in RANKS if RANK_VAL[r] >= 6 and RANK_VAL[r] < RANK_VAL['Q']] +
        [f'J{r}s' for r in RANKS if RANK_VAL[r] >= 7 and RANK_VAL[r] < RANK_VAL['J']] +
        offsuit_plus('K', 'T') + offsuit_plus('Q', 'T') + ['JTo'] +
        [RANKS[i] + RANKS[i+1] + 's' for i in range(len(RANKS)-1) if RANK_VAL[RANKS[i+1]] >= 5] +
        [RANKS[i] + RANKS[i+2] + 's' for i in range(len(RANKS)-2) if RANK_VAL[RANKS[i+2]] >= 7]
    ),
    'SB': set(
        pairs_plus('22') + suited_plus('A', '2') + offsuit_plus('A', '9') +
        suited_plus('K', '8') +
        [f'Q{r}s' for r in RANKS if RANK_VAL[r] >= 9 and RANK_VAL[r] < RANK_VAL['Q']] +
        ['JTs', 'KQo'] +
        [RANKS[i] + RANKS[i+1] + 's' for i in range(len(RANKS)-1) if RANK_VAL[RANKS[i+1]] >= 6] +
        ['J9s']
    ),
}

# --- 50bb CALL vs OPEN ---
CALL_50BB = {
    ('HJ', 'UTG'): set(pairs_range('88', 'TT') + ['KQs', 'AQs', 'AJs']),
    ('CO', 'UTG'): set(pairs_range('88', 'TT') + ['KQs', 'AQs', 'AJs']),
    ('BTN', 'UTG'): set(pairs_range('22', 'TT') + ['KQs', 'AQs', 'AJs']),
    ('CO', 'HJ'): set(pairs_range('77', '99') + ['KQs', 'QJs', 'JTs', 'AJs', 'AQo']),
    ('BTN', 'HJ'): set(pairs_range('22', '99') + ['KQs', 'QJs', 'JTs', 'T9s', 'AJs', 'AQo']),
    ('BTN', 'CO'): set(pairs_range('22', '88') + ['QJs', 'JTs', 'T9s', '98s']),
    ('SB', 'UTG'): set(pairs_range('88', 'TT') + ['KQs', 'AQs', 'AJs']),
    ('SB', 'HJ'): set(pairs_range('88', '99') + ['KQs', 'AJs', 'AQo']),
    ('SB', 'CO'): set(pairs_range('77', '99') + ['KQs', 'JTs']),
    ('SB', 'BTN'): set(pairs_range('66', '88') + ['JTs', 'T9s']),
    ('BB', 'UTG'): set(
        pairs_range('22', 'TT') + ['KQs', 'QJs', 'JTs', 'KQo'] +
        ['T9s', '98s', '87s'] + ['AQs', 'AJs', 'ATs', 'AQo']
    ),
    ('BB', 'HJ'): set(
        pairs_range('22', 'TT') + ['KQs', 'QJs', 'JTs', 'KQo'] +
        ['T9s', '98s', '87s'] + ['AJs', 'ATs', 'A9s', 'AQo']
    ),
    ('BB', 'CO'): set(
        pairs_range('22', '99') + ['KQs', 'QJs', 'JTs', 'KQo'] +
        ['T9s', '98s', '87s', '76s'] + ['J9s'] + ['AJs', 'ATs', 'A9s', 'A8s']
    ),
    ('BB', 'BTN'): set(
        pairs_range('22', '99') +
        ['KQs', 'QJs', 'JTs', 'Q9s', 'KQo', 'KJo', 'QJo', 'JTo'] +
        ['T9s', '98s', '87s', '76s', '65s', '54s'] +
        ['J9s', 'T8s', '97s', '86s', '75s'] +
        ['ATs', 'A9s', 'A8s', 'A7s', 'A6s'] + ['AJo', 'ATo']
    ),
    ('BB', 'SB'): set(
        pairs_range('22', '99') +
        ['KQs', 'QJs', 'JTs', 'Q9s', 'KQo', 'KJo', 'QJo', 'JTo'] +
        ['T9s', '98s', '87s', '76s', '65s', '54s'] +
        ['J9s', 'T8s', '97s', '86s', '75s'] +
        ['ATs', 'A9s', 'A8s', 'A7s', 'A6s'] + ['AJo', 'ATo']
    ),
}

# --- 50bb 3BET ranges ---
THREEBET_50BB = {
    ('HJ', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('CO', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('BTN', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('SB', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('BB', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('CO', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),
    ('BTN', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),
    ('SB', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),
    ('BB', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),
    ('BTN', 'CO'): set(
        pairs_plus('99') + ['AKs', 'AKo', 'AQs', 'AQo', 'AJs', 'ATs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s', 'K9s', 'QTs']
    ),
    ('SB', 'CO'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'AQo', 'AJs'] + ['A5s', 'A4s']),
    ('BB', 'CO'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'AQo', 'AJs'] + ['A5s', 'A4s', 'A3s', 'A2s']),
    ('SB', 'BTN'): set(
        pairs_plus('99') + ['AKs', 'AKo', 'AQs', 'AQo', 'AJs', 'ATs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s']
    ),
    ('BB', 'BTN'): set(
        pairs_plus('99') + ['AKs', 'AKo', 'AQs', 'AQo', 'AJs', 'ATs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s']
    ),
    ('BB', 'SB'): set(
        pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'AJs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s', 'T9s', '98s']
    ),
}


# --- OPEN temptation hands (Tier 1 + Tier 2 for balanced d3) ---
OPEN_TEMPTATION_TIER1 = {
    '65s', '76s', '87s', '98s',
    'A5o', 'A6o', 'A7o', 'A8o', 'A9o',
    'A6s', 'A7s', 'A8s', 'A9s',
    'AJo', 'ATo', 'ATs',
    'JTo', 'JTs',
    'K5s', 'K6s', 'K7s', 'K8s', 'K9s',
    'KJo', 'KJs', 'KQo', 'KTo', 'KTs',
    'QJo', 'QJs', 'QTo', 'QTs',
    'T9s',
}

OPEN_TEMPTATION_TIER2 = {
    '75s', '86s', '97s',
    'A2o', 'A3o', 'A4o',
    'J9s', 'T8s',
    'K2o', 'K2s', 'K3o', 'K3s', 'K4o', 'K4s', 'K5o',
    'K6o', 'K7o', 'K8o', 'K9o',
    'Q5s', 'Q6s', 'Q7s', 'Q8s', 'Q9s',
}

ALL_OPEN_TEMPTATION = OPEN_TEMPTATION_TIER1 | OPEN_TEMPTATION_TIER2

# --- DEFEND temptation hands (trimmed for balance ~190 spots) ---
# Removed: small pairs (22-77), low connectors (54s/65s/76s), low gappers (97s),
# offsuit aces (A9o/A8o), lower suited aces (A6s/A7s), JTo — these are more obvious folds
DEFEND_TEMPTATION = {
    # Broadway hands that look callable but should fold
    'KJo', 'KTo', 'QTo', 'QJo',
    'KJs', 'KTs', 'QTs',
    # Suited connectors near boundary
    'T9s', '98s', '87s',
    # Suited gappers near boundary
    'J9s', 'T8s',
    # Ax hands near the boundary
    'A9s', 'A8s',
    # Offsuit ace / strong hand that's surprisingly a fold
    'ATo', 'AQo',
}


def get_expected_action(spot):
    """Get the expected action based on documented rules."""
    hand = spot['hand_notation']
    hero = spot['hero_position']
    villain = spot['villain_position']
    spot_type = spot['spot_type']

    if spot_type == 'OPEN':
        return 'open' if hand in OPEN_50BB.get(hero, set()) else 'fold'
    elif spot_type == 'DEFEND_VS_OPEN':
        key = (hero, villain)
        if hand in THREEBET_50BB.get(key, set()):
            return '3bet'
        if hand in CALL_50BB.get(key, set()):
            return 'call'
        return 'fold'
    return spot['correct_action']


def classify_difficulty(spot, expected_action):
    """Classify difficulty with balanced d3 pool."""
    hand = spot['hand_notation']
    hero = spot['hero_position']
    spot_type = spot['spot_type']

    # --- Difficulty 3: Decision-worthy ---

    if spot_type == 'OPEN':
        if expected_action == 'open':
            # Position-dependent opens are interesting
            opens_from = [p for p in OPEN_50BB if hand in OPEN_50BB[p]]
            folds_from = [p for p in OPEN_50BB if hand not in OPEN_50BB[p]]
            if opens_from and folds_from:
                return 3  # Opens from some positions, folds from others

            # Small pairs opening for set mining (educational even if always open)
            if hand in pairs_range('22', '55'):
                return 3

        if expected_action == 'fold':
            if hand in ALL_OPEN_TEMPTATION:
                return 3

    elif spot_type == 'DEFEND_VS_OPEN':
        if expected_action == 'call':
            return 3  # All calls are interesting

        if expected_action == 'fold' and hand in DEFEND_TEMPTATION:
            return 3

        if expected_action == '3bet':
            # 3bets are interesting when the hand could plausibly be a call
            if hand in ('TT', '99', 'AQs', 'AJs', 'ATs', 'KQs', 'AQo',
                        'A5s', 'A4s', 'A3s', 'A2s', 'K9s', 'QTs', 'T9s', '98s'):
                return 3

    # --- Difficulty 1: Trivially obvious ---
    if hand in ('AA', 'KK', 'QQ') and expected_action in ('open', '3bet'):
        return 1
    if hand in ('AKs', 'AKo') and expected_action in ('open', '3bet'):
        return 1
    if hand == 'JJ' and expected_action == 'open':
        return 1

    # Trash hands
    first_val = RANK_VAL[hand[0]]
    if len(hand) == 3:  # suited or offsuit
        second_val = RANK_VAL[hand[1]]
        if first_val <= 9 and second_val <= 7 and expected_action == 'fold':
            return 1  # Low cards, obvious fold

    # --- Default: Difficulty 2 ---
    return 2


def main():
    with open('src/data/completeRanges.json') as f:
        data = json.load(f)

    action_fixes = 0
    diff_changes = 0
    stats = Counter()

    for spot in data:
        if spot['stack_bb'] != 50 or spot['spot_type'] not in ('OPEN', 'DEFEND_VS_OPEN'):
            continue

        expected = get_expected_action(spot)
        new_diff = classify_difficulty(spot, expected)

        # Fix action
        if spot['correct_action'] != expected:
            action_fixes += 1
            spot['correct_action'] = expected

        # Fix difficulty
        if spot['difficulty'] != new_diff:
            diff_changes += 1
            spot['difficulty'] = new_diff

        stats[f'd{new_diff}_{spot["spot_type"]}_{expected}'] += 1
        stats[f'd{new_diff}_total'] += 1

    # Save
    with open('src/data/completeRanges.json', 'w') as f:
        json.dump(data, f, indent=2)

    print(f"Fixed {action_fixes} action mismatches")
    print(f"Changed {diff_changes} difficulty levels")
    print()

    # Show d3 breakdown
    print("=== DIFFICULTY-3 BREAKDOWN ===")
    d3_total = stats['d3_total']
    print(f"Total d3: {d3_total}")
    print()

    # By spot type and action
    for st in ['OPEN', 'DEFEND_VS_OPEN']:
        for act in ['open', 'fold', 'call', '3bet']:
            key = f'd3_{st}_{act}'
            if stats[key] > 0:
                print(f"  d3 {st:17s} {act:5s}: {stats[key]:4d}")

    print()
    d3_open_folds = stats['d3_OPEN_fold']
    d3_defend_folds = stats['d3_DEFEND_VS_OPEN_fold']
    print(f"D3 OPEN folds:   {d3_open_folds}")
    print(f"D3 DEFEND folds: {d3_defend_folds}")
    print(f"Ratio: {d3_open_folds}:{d3_defend_folds}")
    print()
    print(f"Days of content at 8/day: {d3_total // 8}")

    # Overall difficulty distribution
    print()
    print("=== OVERALL DIFFICULTY DISTRIBUTION (50bb OPEN+DEFEND) ===")
    for d in [1, 2, 3]:
        print(f"  Difficulty {d}: {stats[f'd{d}_total']}")


if __name__ == '__main__':
    main()
