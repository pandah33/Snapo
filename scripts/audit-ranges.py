#!/usr/bin/env python3
"""
Audit completeRanges.json against documented rules in SNAPO_PREFLOP_RANGES.md.
Generates a mismatch report for review.
"""

import json
from collections import Counter, defaultdict

# --- Card/Hand helpers ---

RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2']
RANK_VAL = {r: 14 - i for i, r in enumerate(RANKS)}  # A=14, K=13, ..., 2=2

ALL_PAIRS = [r + r for r in RANKS]  # AA, KK, ..., 22


def pairs_plus(low):
    """e.g., pairs_plus('77') = ['AA','KK','QQ','JJ','TT','99','88','77']"""
    low_val = RANK_VAL[low[0]]
    return [r + r for r in RANKS if RANK_VAL[r] >= low_val]


def pairs_range(low, high):
    """e.g., pairs_range('88','TT') = ['TT','99','88']"""
    lo = RANK_VAL[low[0]]
    hi = RANK_VAL[high[0]]
    return [r + r for r in RANKS if lo <= RANK_VAL[r] <= hi]


def suited_plus(prefix, low_kicker):
    """e.g., suited_plus('A','Js') = ['AKs','AQs','AJs']"""
    high_rank = prefix
    lo = RANK_VAL[low_kicker[0]]
    hi = RANK_VAL[high_rank] - 1  # can't pair with self
    return [high_rank + r + 's' for r in RANKS
            if lo <= RANK_VAL[r] <= hi and RANK_VAL[r] < RANK_VAL[high_rank]]


def suited_range(prefix, low_kicker, high_kicker):
    """e.g., suited_range('A','2s','5s') = ['A5s','A4s','A3s','A2s']"""
    lo = RANK_VAL[low_kicker[0]]
    hi = RANK_VAL[high_kicker[0]]
    return [prefix + r + 's' for r in RANKS if lo <= RANK_VAL[r] <= hi]


def offsuit_plus(prefix, low_kicker):
    """e.g., offsuit_plus('A','Qo') = ['AKo','AQo']"""
    high_rank = prefix
    lo = RANK_VAL[low_kicker[0]]
    return [high_rank + r + 'o' for r in RANKS
            if lo <= RANK_VAL[r] < RANK_VAL[high_rank]]


def suited_connectors_plus(low):
    """e.g., suited_connectors_plus('65s') = ['65s','76s','87s','98s','T9s','JTs']
    Goes up from low to JTs (QJs+ are broadways, handled separately)"""
    lo_hi = RANK_VAL[low[0]]
    lo_lo = RANK_VAL[low[1]]
    # connectors: consecutive rank cards
    connectors = []
    for i in range(len(RANKS) - 1):
        hi_r = RANKS[i]
        lo_r = RANKS[i + 1]
        hi_v = RANK_VAL[hi_r]
        lo_v = RANK_VAL[lo_r]
        if hi_v - lo_v == 1 and lo_v >= lo_lo:
            hand = hi_r + lo_r + 's'
            connectors.append(hand)
    return connectors


def suited_gappers_plus(low):
    """e.g., suited_gappers_plus('97s') = ['97s','T8s','J9s','QTs']
    One-gap suited hands going up"""
    lo_hi = RANK_VAL[low[0]]
    lo_lo = RANK_VAL[low[1]]
    gappers = []
    for i in range(len(RANKS) - 2):
        hi_r = RANKS[i]
        lo_r = RANKS[i + 2]
        hi_v = RANK_VAL[hi_r]
        lo_v = RANK_VAL[lo_r]
        if hi_v - lo_v == 2 and lo_v >= lo_lo:
            hand = hi_r + lo_r + 's'
            gappers.append(hand)
    return gappers


# --- Define 50bb OPEN ranges per position ---
# Source: docs/poker/SNAPO_PREFLOP_RANGES.md

OPEN_50BB = {
    'UTG': set(
        pairs_plus('22') +
        suited_range('A', '2', '5') + suited_plus('A', 'J') +  # A2s-A5s, AJs+
        offsuit_plus('A', 'Q') +  # AQo+
        ['KQs']
    ),
    'HJ': set(
        pairs_plus('22') +
        suited_range('A', '2', '5') + suited_plus('A', 'T') +  # A2s-A5s, ATs+
        offsuit_plus('A', 'T') +  # ATo+
        ['KQs', 'QJs', 'JTs'] +
        ['KQo']
    ),
    'CO': set(
        pairs_plus('22') +
        suited_plus('A', '2') +  # A2s+
        offsuit_plus('A', '8') +  # A8o+
        suited_plus('K', '9') +  # K9s+
        ['KTs', 'KJs', 'KQs', 'QTs', 'QJs', 'JTs'] +  # Broadway suited KTs+, QTs+, JTs
        offsuit_plus('K', 'J') +  # KJo+
        ['T9s', '98s', '87s', '76s']  # Suited connectors
    ),
    'BTN': set(
        pairs_plus('22') +
        suited_plus('A', '2') +  # A2s+
        offsuit_plus('A', '2') +  # A2o+
        suited_plus('K', '2') +  # K2s+
        # Q6s+, J7s+ (Broadway suited)
        [f'Q{r}s' for r in RANKS if RANK_VAL[r] >= 6 and RANK_VAL[r] < RANK_VAL['Q']] +
        [f'J{r}s' for r in RANKS if RANK_VAL[r] >= 7 and RANK_VAL[r] < RANK_VAL['J']] +
        # Broadway offsuit: KTo+, QTo+, JTo
        offsuit_plus('K', 'T') + offsuit_plus('Q', 'T') + ['JTo'] +
        # Suited connectors 65s+
        suited_connectors_plus('65') +
        # Suited gappers 97s+
        suited_gappers_plus('97')
    ),
    'SB': set(
        pairs_plus('22') +
        suited_plus('A', '2') +  # A2s+
        offsuit_plus('A', '9') +  # A9o+
        suited_plus('K', '8') +  # K8s+
        # Q9s+, JTs (Broadway suited)
        [f'Q{r}s' for r in RANKS if RANK_VAL[r] >= 9 and RANK_VAL[r] < RANK_VAL['Q']] +
        ['JTs'] +
        ['KQo'] +  # Broadway offsuit
        # Suited connectors 76s+
        suited_connectors_plus('76') +
        ['J9s']  # Suited gapper
    ),
}


# --- Define 50bb CALL vs OPEN ranges ---
# Source: docs/poker/SNAPO_PREFLOP_RANGES.md, "50bb CALL" table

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
        pairs_range('22', 'TT') +
        ['KQs', 'QJs', 'JTs', 'KQo'] +
        ['T9s', '98s', '87s'] +
        ['AQs', 'AJs', 'ATs', 'AQo']
    ),
    ('BB', 'HJ'): set(
        pairs_range('22', 'TT') +
        ['KQs', 'QJs', 'JTs', 'KQo'] +
        ['T9s', '98s', '87s'] +
        ['AJs', 'ATs', 'A9s', 'AQo']
    ),
    ('BB', 'CO'): set(
        pairs_range('22', '99') +
        ['KQs', 'QJs', 'JTs', 'KQo'] +
        ['T9s', '98s', '87s', '76s'] +
        ['J9s'] +
        ['AJs', 'ATs', 'A9s', 'A8s']
    ),
    ('BB', 'BTN'): set(
        pairs_range('22', '99') +
        ['KQs', 'QJs', 'JTs', 'Q9s', 'KQo', 'KJo', 'QJo', 'JTo'] +
        ['T9s', '98s', '87s', '76s', '65s', '54s'] +
        ['J9s', 'T8s', '97s', '86s', '75s'] +
        ['ATs', 'A9s', 'A8s', 'A7s', 'A6s'] +
        ['AJo', 'ATo']
    ),
    ('BB', 'SB'): set(
        pairs_range('22', '99') +
        ['KQs', 'QJs', 'JTs', 'Q9s', 'KQo', 'KJo', 'QJo', 'JTo'] +
        ['T9s', '98s', '87s', '76s', '65s', '54s'] +
        ['J9s', 'T8s', '97s', '86s', '75s'] +
        ['ATs', 'A9s', 'A8s', 'A7s', 'A6s'] +
        ['AJo', 'ATo']
    ),
}


# --- Define 50bb 3BET ranges ---
# Source: docs/poker/SNAPO_PREFLOP_RANGES.md, "50bb+ 3BET" table

THREEBET_50BB = {
    # vs UTG open, from all positions
    ('HJ', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('CO', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('BTN', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('SB', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),
    ('BB', 'UTG'): set(['JJ', 'QQ', 'KK', 'AA', 'AKs', 'AKo']),

    # vs HJ open
    ('CO', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),
    ('BTN', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),
    ('SB', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),
    ('BB', 'HJ'): set(pairs_plus('TT') + ['AKs', 'AKo', 'AQs', 'A5s', 'A4s', 'A3s', 'A2s']),

    # vs CO open
    ('BTN', 'CO'): set(
        pairs_plus('99') +
        ['AKs', 'AKo', 'AQs', 'AQo', 'AJs', 'ATs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s', 'K9s', 'QTs']
    ),
    ('SB', 'CO'): set(
        pairs_plus('TT') +
        ['AKs', 'AKo', 'AQs', 'AQo', 'AJs'] +
        ['A5s', 'A4s']
    ),
    ('BB', 'CO'): set(
        pairs_plus('TT') +
        ['AKs', 'AKo', 'AQs', 'AQo', 'AJs'] +
        ['A5s', 'A4s', 'A3s', 'A2s']
    ),

    # vs BTN open
    ('SB', 'BTN'): set(
        pairs_plus('99') +
        ['AKs', 'AKo', 'AQs', 'AQo', 'AJs', 'ATs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s']
    ),
    ('BB', 'BTN'): set(
        pairs_plus('99') +
        ['AKs', 'AKo', 'AQs', 'AQo', 'AJs', 'ATs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s']
    ),

    # vs SB open (SB → BB)
    ('BB', 'SB'): set(
        pairs_plus('TT') +
        ['AKs', 'AKo', 'AQs', 'AJs', 'KQs'] +
        ['A5s', 'A4s', 'A3s', 'A2s', 'T9s', '98s']
    ),
}


# --- Audit logic ---

def get_expected_action_open(hand, position):
    """For OPEN spots: what should the correct_action be?"""
    open_range = OPEN_50BB.get(position, set())
    if hand in open_range:
        return 'open'
    return 'fold'


def get_expected_action_defend(hand, hero_pos, villain_pos):
    """For DEFEND_VS_OPEN spots: what should the correct_action be?"""
    key = (hero_pos, villain_pos)
    threebet_range = THREEBET_50BB.get(key, set())
    call_range = CALL_50BB.get(key, set())

    if hand in threebet_range:
        return '3bet'
    if hand in call_range:
        return 'call'
    return 'fold'


def classify_difficulty(hand, position, spot_type, correct_action, villain_pos=''):
    """Classify how 'interesting' a spot is for training.
    3 = decision-worthy (boundary hands, non-obvious)
    2 = moderate
    1 = trivially obvious
    """
    # Premium hands are always obvious (difficulty 1)
    if hand in ('AA', 'KK', 'QQ') and correct_action in ('open', '3bet'):
        return 1

    # Trash hands are always obvious folds (difficulty 1)
    trash_hands = set()
    for hi in RANKS[6:]:  # 8 and below
        for lo in RANKS:
            if RANK_VAL[lo] < RANK_VAL[hi]:
                if hi + lo + 'o' not in OPEN_50BB.get('BTN', set()):
                    trash_hands.add(hi + lo + 'o')
                if hi + lo + 's' not in OPEN_50BB.get('BTN', set()):
                    trash_hands.add(hi + lo + 's')

    if hand in trash_hands and correct_action == 'fold':
        return 1

    # AKs/AKo always open or 3bet - obvious
    if hand in ('AKs', 'AKo') and correct_action in ('open', '3bet'):
        return 1

    # JJ always opens from any position - pretty obvious
    if hand == 'JJ' and correct_action == 'open':
        return 1

    # Position-dependent decisions are interesting (difficulty 3)
    if spot_type == 'OPEN':
        # Check if this hand opens from some positions but not others
        opens_from = [p for p in OPEN_50BB if hand in OPEN_50BB[p]]
        folds_from = [p for p in OPEN_50BB if hand not in OPEN_50BB[p]]
        if opens_from and folds_from:
            return 3  # Position-dependent = interesting

    # Boundary hands (near the cutoff) are interesting
    if spot_type == 'OPEN' and correct_action == 'open':
        # Small pairs opening for set mining - educational
        if hand in pairs_range('22', '66'):
            return 3
        # Suited aces at the boundary
        if hand in ('A5s', 'A4s', 'A3s', 'A2s') and position in ('UTG', 'HJ'):
            return 3
        # Suited connectors at boundary positions
        if hand in ('T9s', '98s', '87s', '76s', '65s'):
            return 3

    if spot_type == 'OPEN' and correct_action == 'fold':
        # "Temptation" folds - looks playable but should fold
        temptation_folds = {
            'KJs', 'KTs', 'QJs', 'QTs', 'JTs', 'J9s',
            'KJo', 'KTo', 'QJo', 'QTo', 'JTo',
            'A9s', 'A8s', 'A7s', 'A6s',
            'AJo', 'ATo', 'A9o',
            'T9s', '98s', '87s',
        }
        if hand in temptation_folds:
            return 3

    # DEFEND_VS_OPEN - call/fold decisions at boundaries
    if spot_type == 'DEFEND_VS_OPEN':
        if correct_action == 'call':
            return 3  # All calls are interesting (players often fold too much)
        if correct_action == 'fold':
            # Temptation defends - hands that look callable but should fold
            if hand in ('KJo', 'KTo', 'QTo', 'JTo', 'A9o', 'A8o',
                        'KJs', 'KTs', 'QTs', 'J9s', 'T8s',
                        'A9s', 'A8s', 'A7s', 'A6s',
                        '77', '66', '55', '44', '33', '22',
                        'T9s', '98s', '87s', '76s'):
                return 3

    # Default: moderate difficulty
    return 2


def main():
    # Load data
    with open('src/data/completeRanges.json') as f:
        data = json.load(f)

    # Filter to 50bb
    spots_50bb = [s for s in data if s['stack_bb'] == 50]

    mismatches = []
    difficulty_changes = []
    stats = Counter()

    for spot in spots_50bb:
        hand = spot['hand_notation']
        hero = spot['hero_position']
        villain = spot['villain_position']
        spot_type = spot['spot_type']
        current_action = spot['correct_action']
        current_diff = spot['difficulty']

        if spot_type == 'OPEN':
            expected = get_expected_action_open(hand, hero)
            new_diff = classify_difficulty(hand, hero, spot_type, expected)
        elif spot_type == 'DEFEND_VS_OPEN':
            expected = get_expected_action_defend(hand, hero, villain)
            new_diff = classify_difficulty(hand, hero, spot_type, expected, villain)
        else:
            continue  # Skip SHOVE etc.

        stats['total'] += 1

        # Check action mismatch
        if current_action != expected:
            mismatches.append({
                'id': spot['id'],
                'spot_type': spot_type,
                'hand': hand,
                'hero': hero,
                'villain': villain,
                'current_action': current_action,
                'expected_action': expected,
                'difficulty': current_diff,
            })
            stats['mismatches'] += 1

        # Check difficulty change
        if current_diff != new_diff:
            difficulty_changes.append({
                'hand': hand,
                'hero': hero,
                'villain': villain,
                'spot_type': spot_type,
                'action': expected,
                'old_diff': current_diff,
                'new_diff': new_diff,
            })
            stats[f'diff_{current_diff}_to_{new_diff}'] += 1

        if new_diff == 3:
            stats['difficulty_3_total'] += 1

    # --- Report ---
    print("=" * 70)
    print("SNAPO HAND DATA AUDIT REPORT")
    print("=" * 70)
    print(f"\nTotal spots at 50bb (OPEN + DEFEND_VS_OPEN): {stats['total']}")
    print(f"Action mismatches: {stats['mismatches']}")
    print(f"Difficulty changes: {len(difficulty_changes)}")
    print(f"Total difficulty-3 spots (after reassignment): {stats['difficulty_3_total']}")

    print("\n" + "=" * 70)
    print("ACTION MISMATCHES (data != documented rules)")
    print("=" * 70)

    if not mismatches:
        print("\nNo mismatches found! All spots match documented rules.")
    else:
        # Group by type
        open_mm = [m for m in mismatches if m['spot_type'] == 'OPEN']
        defend_mm = [m for m in mismatches if m['spot_type'] == 'DEFEND_VS_OPEN']

        if open_mm:
            print(f"\n--- OPEN mismatches ({len(open_mm)}) ---")
            for m in sorted(open_mm, key=lambda x: (x['hero'], x['hand'])):
                print(f"  {m['hand']:5s} from {m['hero']:4s}: "
                      f"data={m['current_action']:6s} → expected={m['expected_action']:6s}")

        if defend_mm:
            print(f"\n--- DEFEND_VS_OPEN mismatches ({len(defend_mm)}) ---")
            for m in sorted(defend_mm, key=lambda x: (x['hero'], x['villain'], x['hand'])):
                print(f"  {m['hand']:5s} {m['hero']:4s} vs {m['villain']:4s}: "
                      f"data={m['current_action']:6s} → expected={m['expected_action']:6s}")

    print("\n" + "=" * 70)
    print("DIFFICULTY REASSIGNMENT SUMMARY")
    print("=" * 70)

    # Show distribution before and after
    before = Counter()
    after = Counter()
    for spot in spots_50bb:
        if spot['spot_type'] in ('OPEN', 'DEFEND_VS_OPEN'):
            before[spot['difficulty']] += 1

    for spot in spots_50bb:
        if spot['spot_type'] in ('OPEN', 'DEFEND_VS_OPEN'):
            hand = spot['hand_notation']
            hero = spot['hero_position']
            villain = spot['villain_position']
            st = spot['spot_type']
            if st == 'OPEN':
                exp = get_expected_action_open(hand, hero)
                nd = classify_difficulty(hand, hero, st, exp)
            else:
                exp = get_expected_action_defend(hand, hero, villain)
                nd = classify_difficulty(hand, hero, st, exp, villain)
            after[nd] += 1

    print(f"\nBefore: {dict(sorted(before.items()))}")
    print(f"After:  {dict(sorted(after.items()))}")
    print(f"\nDifficulty-3 spots: {after[3]} ({after[3]*100/sum(after.values()):.1f}%)")
    print(f"  → {after[3] // 8} unique days of content at 8 hands/day")

    # Show sample difficulty-3 spots
    print("\n" + "=" * 70)
    print("SAMPLE DIFFICULTY-3 SPOTS (first 30)")
    print("=" * 70)

    d3_spots = []
    for spot in spots_50bb:
        if spot['spot_type'] not in ('OPEN', 'DEFEND_VS_OPEN'):
            continue
        hand = spot['hand_notation']
        hero = spot['hero_position']
        villain = spot['villain_position']
        st = spot['spot_type']
        if st == 'OPEN':
            exp = get_expected_action_open(hand, hero)
            nd = classify_difficulty(hand, hero, st, exp)
        else:
            exp = get_expected_action_defend(hand, hero, villain)
            nd = classify_difficulty(hand, hero, st, exp, villain)
        if nd == 3:
            d3_spots.append({
                'hand': hand, 'hero': hero, 'villain': villain,
                'type': st, 'action': exp
            })

    for s in d3_spots[:30]:
        v = f" vs {s['villain']}" if s['villain'] else ""
        print(f"  {s['type']:17s} | {s['hand']:5s} from {s['hero']:4s}{v:10s} → {s['action']}")

    # Breakdown of d3 by action
    d3_actions = Counter(s['action'] for s in d3_spots)
    print(f"\nDifficulty-3 by action: {dict(d3_actions)}")

    # Breakdown by spot type
    d3_types = Counter(s['type'] for s in d3_spots)
    print(f"Difficulty-3 by type: {dict(d3_types)}")

    # Breakdown by position
    d3_positions = Counter(s['hero'] for s in d3_spots)
    print(f"Difficulty-3 by hero position: {dict(sorted(d3_positions.items()))}")


if __name__ == '__main__':
    main()
