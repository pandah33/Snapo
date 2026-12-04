#!/usr/bin/env python3
"""
Generate detailed_explanation (decision/boundary/variations) for all d3 spots at 50bb.

Categories are hand-type + action based. Each gets a template with hand-specific details.
Output: updates completeRanges.json with detailed_explanation field.
"""

import json
import os
import sys

RANGES_PATH = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'completeRanges.json')

# Position ordering for "earlier/later" references
POS_ORDER = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB']
POS_LABELS = {
    'UTG': 'Under the Gun (UTG)',
    'HJ': 'Hijack (HJ)',
    'CO': 'Cutoff (CO)',
    'BTN': 'Button (BTN)',
    'SB': 'Small Blind (SB)',
    'BB': 'Big Blind (BB)',
}

# ---- Hand classification helpers ----

def is_pair(hand: str) -> bool:
    return len(hand) >= 2 and hand[0] == hand[1]

def is_suited(hand: str) -> bool:
    return hand.endswith('s')

def is_offsuit(hand: str) -> bool:
    return hand.endswith('o')

def pair_rank(hand: str) -> int:
    ranks = '23456789TJQKA'
    return ranks.index(hand[0])

def hand_category(hand: str) -> str:
    """Classify hand into a category for explanation templates."""
    if is_pair(hand):
        r = pair_rank(hand)
        if r >= 12:  # AA
            return 'premium_pair'
        elif r >= 10:  # QQ+
            return 'high_pair'
        elif r >= 8:  # TT-JJ
            return 'medium_pair'
        elif r >= 5:  # 77-99
            return 'small_medium_pair'
        else:
            return 'small_pair'

    r1, r2 = hand[0], hand[1]
    ranks = '23456789TJQKA'
    ri1, ri2 = ranks.index(r1), ranks.index(r2)
    gap = ri1 - ri2

    # Ax hands
    if r1 == 'A':
        if is_suited(hand):
            if ri2 <= 3:  # A2s-A5s
                return 'wheel_ax_suited'
            elif ri2 <= 7:  # A6s-A9s
                return 'mid_ax_suited'
            else:
                return 'high_ax_suited'
        else:
            if ri2 <= 7:
                return 'weak_ax_offsuit'
            elif ri2 <= 9:
                return 'mid_ax_offsuit'
            else:
                return 'high_ax_offsuit'

    # Kx suited
    if r1 == 'K' and is_suited(hand):
        if ri2 >= 9:  # KTs+
            return 'high_kx_suited'
        else:
            return 'low_kx_suited'

    # Kx offsuit
    if r1 == 'K' and is_offsuit(hand):
        return 'kx_offsuit'

    # Broadway suited (Q-J-T combinations)
    broadway = 'TJQKA'
    if r1 in broadway and r2 in broadway:
        if is_suited(hand):
            return 'broadway_suited'
        else:
            return 'broadway_offsuit'

    # Suited connectors
    if is_suited(hand) and gap == 1:
        return 'suited_connector'

    # Suited gappers
    if is_suited(hand) and gap == 2:
        return 'suited_gapper'

    # Suited other
    if is_suited(hand):
        return 'suited_other'

    # Offsuit other
    return 'offsuit_other'


def later_positions(pos: str) -> list:
    """Positions later than the given one."""
    idx = POS_ORDER.index(pos)
    return POS_ORDER[idx + 1:]

def earlier_positions(pos: str) -> list:
    """Positions earlier than the given one."""
    idx = POS_ORDER.index(pos)
    return POS_ORDER[:idx]


# ---- OPEN spot explanations ----

def explain_open_fold(hand: str, hero: str, cat: str) -> dict:
    """Generate explanation for an OPEN fold."""
    h = hand
    p = hero

    # Decision: why fold
    if cat in ('small_pair', 'small_medium_pair'):
        decision = (
            f"{h} from {p} is a fold at this stack depth. While small pairs have "
            f"set mining value deep stacked, {p} is too early — you'll face 3-bets "
            f"and play out of position against most callers."
        )
    elif cat in ('wheel_ax_suited',):
        decision = (
            f"{h} from {p} doesn't make the cut. Wheel Ax suited hands "
            f"(A2s-A5s) are only opened from positions where the range is wider. "
            f"From {p}, the Ax suited threshold is higher."
        )
    elif cat in ('mid_ax_suited',):
        decision = (
            f"{h} from {p} is below the suited Ax opening threshold. "
            f"While suited aces have nut flush potential, {h} lacks the high "
            f"card strength to play well from {p} when called."
        )
    elif cat in ('high_ax_suited',):
        decision = (
            f"{h} from {p} is just below the opening cutoff. Suited Ax "
            f"hands are strong, but from {p} the range is tighter and {h} "
            f"doesn't quite make it."
        )
    elif cat in ('weak_ax_offsuit', 'mid_ax_offsuit'):
        decision = (
            f"{h} from {p} is a fold. Offsuit Ax hands without top kicker "
            f"play poorly — when you hit an A, you're often outkicked by AK/AQ. "
            f"The offsuit nature means no flush draws to fall back on."
        )
    elif cat in ('high_ax_offsuit',):
        decision = (
            f"{h} from {p} doesn't make the opening range. Even strong offsuit "
            f"aces need to be selective from {p} — the risk of domination "
            f"and tough postflop spots outweighs the value."
        )
    elif cat in ('kx_offsuit',):
        decision = (
            f"{h} from {p} is a fold. Kx offsuit Broadway hands look tempting but "
            f"play poorly — when you hit a K, AK dominates you, and when you hit "
            f"the other card, better kickers are in play."
        )
    elif cat in ('high_kx_suited',):
        decision = (
            f"{h} from {p} is a fold. While suited Kx hands have flush "
            f"potential, from {p} the range is too tight to include {h}. "
            f"You'll often be dominated by better hands."
        )
    elif cat in ('low_kx_suited',):
        decision = (
            f"{h} from {p} is too weak to open. Low suited Kx hands lack "
            f"the high card strength and connectivity to justify opening "
            f"from this position."
        )
    elif cat in ('broadway_offsuit',):
        decision = (
            f"{h} from {p} is a fold. Offsuit Broadways look strong but are "
            f"easily dominated — you hit top pair with a bad kicker, or face "
            f"better hands that have you crushed."
        )
    elif cat in ('broadway_suited',):
        decision = (
            f"{h} from {p} is below the cutoff. While the suited nature adds "
            f"some playability, from {p} the opening range doesn't stretch "
            f"to include {h}."
        )
    elif cat in ('suited_connector',):
        decision = (
            f"{h} from {p} is a fold. Suited connectors need position and "
            f"wide ranges to be profitable. From {p}, you'll face too many "
            f"better hands to make this work."
        )
    elif cat in ('suited_gapper',):
        decision = (
            f"{h} from {p} is a fold. Suited gappers have less straight "
            f"potential than connectors, making them too speculative from {p}."
        )
    else:
        decision = (
            f"{h} from {p} doesn't make the opening range. "
            f"This hand is too weak or speculative to open from this position."
        )

    # Boundary: what's the cutoff
    later = later_positions(hero)
    if later:
        later_str = '/'.join(later[:2])
        boundary = (
            f"Hands near this cutoff play differently by position. "
            f"Slightly stronger hands in the same category open from {p}, "
            f"while {h} needs a later position like {later_str} to be profitable."
        )
    else:
        boundary = (
            f"This hand sits just below the opening threshold for {p}. "
            f"Slightly stronger hands make the cut — {h} doesn't."
        )

    # Variations
    if later:
        later_str = '/'.join(later[:2])
        variations = (
            f"From {later_str}, {h} becomes an open — fewer players to act "
            f"behind and better postflop position make the risk worthwhile."
        )
    else:
        variations = (
            f"This hand folds from all positions. The value just isn't there "
            f"for any position to profitably open {h}."
        )

    return {'decision': decision, 'boundary': boundary, 'variations': variations}


def explain_open_open(hand: str, hero: str, cat: str) -> dict:
    """Generate explanation for an OPEN raise."""
    h = hand
    p = hero

    if cat in ('premium_pair', 'high_pair', 'medium_pair'):
        decision = (
            f"{h} is a clear open from {p}. High pocket pairs are premium "
            f"holdings — raise to build the pot and thin the field."
        )
    elif cat in ('small_medium_pair', 'small_pair'):
        decision = (
            f"{h} opens from {p} for set mining value. Small pairs hit a set "
            f"~12% of the time, and when they do, you often win a big pot. "
            f"The implied odds make this a profitable open."
        )
    elif cat in ('wheel_ax_suited',):
        decision = (
            f"{h} opens from {p}. Wheel suited aces have nut flush potential "
            f"and wheel straight possibilities, making them great speculative "
            f"opens with big upside."
        )
    elif cat in ('mid_ax_suited', 'high_ax_suited'):
        decision = (
            f"{h} is a solid open from {p}. Suited aces combine high card "
            f"strength with nut flush draws, giving you strong postflop playability."
        )
    elif cat in ('high_ax_offsuit',):
        decision = (
            f"{h} opens from {p}. Despite being offsuit, the high kicker "
            f"means you won't be dominated when you hit an ace. Strong enough "
            f"top pair potential."
        )
    elif cat in ('mid_ax_offsuit', 'weak_ax_offsuit'):
        decision = (
            f"{h} makes the opening range from {p}. The position is late enough "
            f"that fewer players are behind, and the Ax high card value is sufficient."
        )
    elif cat in ('high_kx_suited',):
        decision = (
            f"{h} opens from {p}. Strong Kx suited hands have flush potential "
            f"and good high card strength — solid postflop playability."
        )
    elif cat in ('low_kx_suited',):
        decision = (
            f"{h} opens from {p}. From this position, the opening range is wide "
            f"enough to include lower Kx suited hands for their flush potential."
        )
    elif cat in ('kx_offsuit',):
        decision = (
            f"{h} opens from {p}. From late position, Kx offsuit Broadways "
            f"have enough high card value and fewer players to worry about."
        )
    elif cat in ('broadway_suited',):
        decision = (
            f"{h} is an open from {p}. Suited Broadways combine high card "
            f"strength with flush draws, giving you good equity and playability."
        )
    elif cat in ('broadway_offsuit',):
        decision = (
            f"{h} opens from {p}. While offsuit, the Broadway card combination "
            f"has enough raw strength from this position."
        )
    elif cat in ('suited_connector',):
        decision = (
            f"{h} opens from {p}. Suited connectors play great in position "
            f"— straight draws, flush draws, and good disguise make them "
            f"profitable from later positions."
        )
    elif cat in ('suited_gapper',):
        decision = (
            f"{h} opens from {p}. Suited gappers have enough playability "
            f"from this position with flush and partial straight potential."
        )
    else:
        decision = (
            f"{h} is a profitable open from {p}. The combination of "
            f"position and hand strength makes this a clear raise."
        )

    # Boundary
    earlier = earlier_positions(hero)
    if earlier:
        earlier_str = '/'.join(earlier[-2:])
        boundary = (
            f"From {earlier_str}, {h} would be a fold — the range tightens "
            f"with more players left to act. {p} is where {h} first enters "
            f"the opening range."
        )
    else:
        boundary = (
            f"{h} is well within the opening range for {p}. Even slightly "
            f"weaker hands in this category open from here."
        )

    # Variations
    if earlier:
        earlier_str = earlier[-1]
        variations = (
            f"From {earlier_str}, {h} folds — too many players behind. "
            f"At shorter stacks (25bb), the opening range from {p} may also "
            f"tighten, potentially cutting {h}."
        )
    else:
        variations = (
            f"At shorter stacks (25bb), {p} tightens the opening range. "
            f"Check if {h} still makes the cut at reduced stack depths."
        )

    return {'decision': decision, 'boundary': boundary, 'variations': variations}


# ---- DEFEND vs OPEN spot explanations ----

def explain_defend_fold(hand: str, hero: str, villain: str, cat: str) -> dict:
    """Generate explanation for a DEFEND fold."""
    h = hand
    p = hero
    v = villain

    if cat in ('small_pair', 'small_medium_pair'):
        decision = (
            f"{h} from {p} vs {v} open is a fold. While pairs have set "
            f"mining value, {v}'s range is strong enough that the implied "
            f"odds aren't there. You'll often be in a tough spot postflop."
        )
    elif cat in ('mid_ax_suited', 'high_ax_suited', 'wheel_ax_suited'):
        decision = (
            f"{h} from {p} vs {v} open is a fold. Against {v}'s range, "
            f"suited aces this low are dominated too often. When you hit "
            f"an A, better Ax hands are in {v}'s range."
        )
    elif cat in ('weak_ax_offsuit', 'mid_ax_offsuit'):
        decision = (
            f"{h} from {p} vs {v} is a fold. Offsuit Ax hands are dominated "
            f"by the stronger Ax hands in {v}'s opening range. Bad kicker "
            f"problems make this unprofitable to defend."
        )
    elif cat in ('high_ax_offsuit',):
        decision = (
            f"{h} from {p} vs {v} doesn't make the defending range. "
            f"Against {v}'s open, this hand faces too much domination "
            f"from AK and better. The offsuit nature limits playability."
        )
    elif cat in ('kx_offsuit',):
        decision = (
            f"{h} from {p} vs {v} is a fold. Kx offsuit hands get "
            f"dominated by AK, KQ in {v}'s range. When you hit a K, "
            f"you're often outkicked."
        )
    elif cat in ('high_kx_suited', 'low_kx_suited'):
        decision = (
            f"{h} from {p} vs {v} is a fold. While suited, this Kx hand "
            f"is below the defending threshold against {v}'s opening range."
        )
    elif cat in ('broadway_offsuit',):
        decision = (
            f"{h} from {p} vs {v} is a fold. Offsuit Broadways are easily "
            f"dominated — you hit top pair weak kicker or second pair "
            f"too often against {v}'s range."
        )
    elif cat in ('broadway_suited',):
        decision = (
            f"{h} from {p} vs {v} is a fold. Despite being suited, this "
            f"hand is below the defending cutoff against {v}'s range."
        )
    elif cat in ('suited_connector',):
        decision = (
            f"{h} from {p} vs {v} is a fold. Suited connectors need good "
            f"pot odds and position to defend. Against {v}'s range from {p}, "
            f"the math doesn't work."
        )
    elif cat in ('suited_gapper',):
        decision = (
            f"{h} from {p} vs {v} is a fold. Suited gappers are too "
            f"speculative to defend here — not enough straight outs "
            f"and poor equity against {v}'s range."
        )
    else:
        decision = (
            f"{h} from {p} vs {v} is a fold. This hand doesn't have "
            f"enough equity or playability to defend against the open."
        )

    # Boundary
    if p == 'BB':
        boundary = (
            f"Even from the BB with better pot odds, {h} is below the "
            f"defending threshold vs {v}. Slightly stronger hands in "
            f"the same category would call."
        )
    else:
        boundary = (
            f"The defending range from {p} vs {v} is tighter than from BB. "
            f"Slightly stronger hands call here — {h} falls just below."
        )

    # Variations
    v_idx = POS_ORDER.index(villain)
    later_villains = [pos for pos in POS_ORDER[v_idx + 1:] if pos not in (hero, 'BB')]
    if later_villains:
        lv = later_villains[0]
        variations = (
            f"Against a later position open (e.g., {lv}), {v}'s range is weaker "
            f"so {h} might become a call. Against an earlier position open "
            f"(stronger range), it's an even clearer fold."
        )
    elif p != 'BB':
        variations = (
            f"From the BB with better pot odds, {h} might become a call "
            f"against this same open. From {p}, the odds aren't good enough."
        )
    else:
        variations = (
            f"Against a weaker open from a later position, {h} could become "
            f"a call. The key factor is how wide the opener's range is."
        )

    return {'decision': decision, 'boundary': boundary, 'variations': variations}


def explain_defend_call(hand: str, hero: str, villain: str, cat: str) -> dict:
    """Generate explanation for a DEFEND call."""
    h = hand
    p = hero
    v = villain

    if cat in ('small_pair', 'small_medium_pair', 'medium_pair'):
        decision = (
            f"{h} from {p} vs {v} open is a call. Pocket pairs have set "
            f"mining value — you hit a set ~12% and often stack overpairs. "
            f"The implied odds justify flatting."
        )
    elif cat in ('high_pair',):
        decision = (
            f"{h} from {p} vs {v} is a call (not a 3-bet). Against {v}'s "
            f"strong range, flatting keeps dominated hands in and avoids "
            f"bloating the pot out of position."
        )
    elif cat in ('high_ax_suited',):
        decision = (
            f"{h} from {p} vs {v} is a call. Strong suited aces have nut "
            f"flush potential and good high card equity. Flatting is better "
            f"than 3-betting because you keep {v}'s weaker hands in."
        )
    elif cat in ('mid_ax_suited', 'wheel_ax_suited'):
        decision = (
            f"{h} from {p} vs {v} is a call. Suited aces have nut flush "
            f"draws and decent playability. The pot odds from {p} make "
            f"this a profitable flat."
        )
    elif cat in ('high_ax_offsuit',):
        decision = (
            f"{h} from {p} vs {v} is a call. The high kicker means you "
            f"won't be dominated when you hit an ace. Strong enough to "
            f"defend but not to 3-bet."
        )
    elif cat in ('mid_ax_offsuit',):
        decision = (
            f"{h} from {p} vs {v} is a call. The pot odds, especially from "
            f"the BB, make defending with mid Ax hands profitable."
        )
    elif cat in ('broadway_suited',):
        decision = (
            f"{h} from {p} vs {v} is a call. Suited Broadways combine "
            f"high card strength with flush potential, making them strong "
            f"enough to flat against this open."
        )
    elif cat in ('broadway_offsuit',):
        decision = (
            f"{h} from {p} vs {v} is a call. The Broadway card combination "
            f"gives enough raw equity to defend, especially with the pot "
            f"odds from {p}."
        )
    elif cat in ('suited_connector',):
        decision = (
            f"{h} from {p} vs {v} is a call. Suited connectors play well "
            f"multiway and have excellent drawing potential — straight "
            f"draws, flush draws, and two-pair combos."
        )
    elif cat in ('suited_gapper',):
        decision = (
            f"{h} from {p} vs {v} is a call. Suited gappers have enough "
            f"playability from {p} with flush and partial straight potential."
        )
    elif cat in ('high_kx_suited',):
        decision = (
            f"{h} from {p} vs {v} is a call. Strong Kx suited hands have "
            f"second nut flush potential and good high card equity."
        )
    else:
        decision = (
            f"{h} from {p} vs {v} is a call. This hand has enough equity "
            f"and playability to defend at the pot odds offered."
        )

    # Boundary
    if p == 'BB':
        boundary = (
            f"{h} is near the bottom of the BB defending range vs {v}. "
            f"Slightly weaker hands in the same category fold — the cutoff "
            f"is tight."
        )
    else:
        boundary = (
            f"From {p}, the calling range vs {v} is selective. {h} makes "
            f"the cut, but weaker versions of this hand type fold."
        )

    # Variations
    v_idx = POS_ORDER.index(villain)
    earlier_villains = [pos for pos in POS_ORDER[:v_idx] if pos != hero]
    if earlier_villains:
        ev = earlier_villains[-1]
        variations = (
            f"Against a tighter open from {ev}, {h} might become a fold "
            f"since the opener's range is stronger. Against a wider open "
            f"from a later position, the call is more comfortable."
        )
    else:
        variations = (
            f"Against a different position open, the decision may change. "
            f"Stronger openers mean tighter defending — weaker openers "
            f"mean wider defending."
        )

    return {'decision': decision, 'boundary': boundary, 'variations': variations}


def explain_defend_3bet(hand: str, hero: str, villain: str, cat: str) -> dict:
    """Generate explanation for a DEFEND 3-bet."""
    h = hand
    p = hero
    v = villain

    if cat in ('premium_pair', 'high_pair', 'medium_pair'):
        decision = (
            f"{h} from {p} vs {v} is a 3-bet for value. This is a premium "
            f"holding that plays best by building the pot preflop rather "
            f"than flatting and playing a smaller pot."
        )
    elif cat in ('high_ax_suited',):
        decision = (
            f"{h} from {p} vs {v} is a 3-bet. Strong suited aces are "
            f"value 3-bets — you have great equity against the opener's "
            f"calling range and excellent playability."
        )
    elif cat in ('high_ax_offsuit',):
        decision = (
            f"{h} from {p} vs {v} is a 3-bet for value. The high cards "
            f"dominate much of {v}'s opening range."
        )
    elif cat in ('wheel_ax_suited',):
        decision = (
            f"{h} from {p} vs {v} is a 3-bet bluff. Wheel suited aces "
            f"make great bluff 3-bets — nut flush potential as backup, "
            f"and they block strong Ax hands in {v}'s range."
        )
    elif cat in ('broadway_suited',):
        decision = (
            f"{h} from {p} vs {v} is a 3-bet. Suited Broadways have "
            f"strong equity and playability that justify 3-betting "
            f"rather than flatting."
        )
    elif cat in ('suited_connector',):
        decision = (
            f"{h} from {p} vs {v} is a 3-bet bluff. Suited connectors "
            f"make good bluff 3-bets with their drawing potential "
            f"as backup equity."
        )
    else:
        decision = (
            f"{h} from {p} vs {v} is a 3-bet. This hand has enough "
            f"strength or bluff equity to 3-bet against {v}'s open."
        )

    boundary = (
        f"Slightly weaker hands flat call instead of 3-betting. "
        f"The 3-bet threshold separates hands that benefit from building "
        f"the pot vs those that play better in a smaller pot."
    )

    variations = (
        f"Against a tighter opener, the 3-bet range shrinks. "
        f"Against a wider open, more hands enter the 3-bet range "
        f"since the opener's range is weaker."
    )

    return {'decision': decision, 'boundary': boundary, 'variations': variations}


# ---- Main logic ----

def generate_explanation(spot: dict):
    """Generate detailed explanation for a spot."""
    hand = spot['hand_notation']
    hero = spot['hero_position']
    villain = spot.get('villain_position', '')
    action = spot['correct_action']
    spot_type = spot['spot_type']
    cat = hand_category(hand)

    if spot_type == 'OPEN':
        if action == 'fold':
            return explain_open_fold(hand, hero, cat)
        elif action == 'open':
            return explain_open_open(hand, hero, cat)

    elif spot_type == 'DEFEND_VS_OPEN':
        if action == 'fold':
            return explain_defend_fold(hand, hero, villain, cat)
        elif action == 'call':
            return explain_defend_call(hand, hero, villain, cat)
        elif action == '3bet':
            return explain_defend_3bet(hand, hero, villain, cat)

    return None


def main():
    with open(RANGES_PATH) as f:
        data = json.load(f)

    updated = 0
    skipped = 0

    for spot in data:
        # Only process d3 at 50bb
        if spot.get('difficulty') != 3 or spot.get('stack_bb') != 50:
            continue

        explanation = generate_explanation(spot)
        if explanation:
            spot['detailed_explanation'] = explanation
            updated += 1
        else:
            skipped += 1

    # Write back
    with open(RANGES_PATH, 'w') as f:
        json.dump(data, f, indent=2)

    print(f"Updated {updated} spots with detailed explanations")
    print(f"Skipped {skipped} spots (no template match)")

    # Stats
    cats = {}
    for spot in data:
        if spot.get('difficulty') == 3 and spot.get('stack_bb') == 50 and 'detailed_explanation' in spot:
            cat = hand_category(spot['hand_notation'])
            action = spot['correct_action']
            key = f"{spot['spot_type']}_{action}_{cat}"
            cats[key] = cats.get(key, 0) + 1

    print(f"\nCategory breakdown ({len(cats)} categories):")
    for key in sorted(cats.keys()):
        print(f"  {key}: {cats[key]}")


if __name__ == '__main__':
    main()
