// Defense ranges for various positions vs villain opens
// Actions: FOLD, CALL, 3BET

export type DefenseAction = 'fold' | 'call' | '3bet';
export type HeroPosition = 'SB' | 'BB' | 'BTN' | 'CO' | 'HJ';
export type VillainPosition = 'BTN' | 'CO' | 'HJ' | 'UTG';

export interface DefenseSpotInfo {
  action: DefenseAction;
  sizing: number; // in bb
}

// 3-bet ranges organized by hero position -> villain position -> hand
// Based on SNAPO_PREFLOP_RANGES.md 50bb 3BET table
const threeBetRanges: Record<string, Record<string, Record<string, number>>> = {
  // HJ ranges (vs UTG only)
  'HJ': {
    'UTG': {
      // vs UTG: JJ+, AKs, AKo (no bluffs)
      'AA': 5.5, 'KK': 5.5, 'QQ': 5.5, 'JJ': 5.5,
      'AKs': 5.5, 'AKo': 5.5,
    },
  },
  // CO ranges
  'CO': {
    'HJ': {
      // vs HJ (CO/BTN position): JJ+, AKs, AKo, AQs + A5s-A4s bluffs
      'AA': 5.5, 'KK': 5.5, 'QQ': 5.5, 'JJ': 5.5,
      'AKs': 5.5, 'AQs': 5.5, 'AKo': 5.5,
      'A5s': 5.5, 'A4s': 5.5,
    },
    'UTG': {
      // vs UTG: JJ+, AKs, AKo (no bluffs)
      'AA': 5.5, 'KK': 5.5, 'QQ': 5.5, 'JJ': 5.5,
      'AKs': 5.5, 'AKo': 5.5,
    },
  },
  // BTN ranges
  'BTN': {
    'CO': {
      // vs CO (BTN): TT+, AKs, AKo, AQs, AQo, AJs + A5s-A2s bluffs
      'AA': 5, 'KK': 5, 'QQ': 5, 'JJ': 5, 'TT': 5,
      'AKs': 5, 'AQs': 5, 'AJs': 5, 'AKo': 5, 'AQo': 5,
      'A5s': 5, 'A4s': 5, 'A3s': 5, 'A2s': 5,
    },
    'HJ': {
      // vs HJ (CO/BTN position): JJ+, AKs, AKo, AQs + A5s-A4s bluffs
      'AA': 5, 'KK': 5, 'QQ': 5, 'JJ': 5,
      'AKs': 5, 'AQs': 5, 'AKo': 5,
      'A5s': 5, 'A4s': 5,
    },
    'UTG': {
      // vs UTG: JJ+, AKs, AKo (no bluffs)
      'AA': 5.5, 'KK': 5.5, 'QQ': 5.5, 'JJ': 5.5,
      'AKs': 5.5, 'AKo': 5.5,
    },
  },
  // SB ranges
  'SB': {
    'BTN': {
      // vs BTN (SB/BB): TT+, AKs, AKo, AQs, AJs + A5s-A2s bluffs
      'AA': 7.5, 'KK': 7.5, 'QQ': 7.5, 'JJ': 7.5, 'TT': 7.5,
      'AKs': 7.5, 'AQs': 7.5, 'AJs': 7.5, 'AKo': 7.5,
      'A5s': 7.5, 'A4s': 7.5, 'A3s': 7.5, 'A2s': 7.5,
    },
    'CO': {
      // vs CO (SB): TT+, AKs, AKo, AQs, AQo + A5s-A4s bluffs
      'AA': 7.5, 'KK': 7.5, 'QQ': 7.5, 'JJ': 7.5, 'TT': 7.5,
      'AKs': 7.5, 'AQs': 7.5, 'AKo': 7.5, 'AQo': 7.5,
      'A5s': 7.5, 'A4s': 7.5,
    },
    'HJ': {
      // vs HJ (SB/BB): JJ+, AKs, AKo, AQs (no bluffs)
      'AA': 7.5, 'KK': 7.5, 'QQ': 7.5, 'JJ': 7.5,
      'AKs': 7.5, 'AQs': 7.5, 'AKo': 7.5,
    },
    'UTG': {
      // vs UTG: JJ+, AKs, AKo (no bluffs)
      'AA': 8, 'KK': 8, 'QQ': 8, 'JJ': 8,
      'AKs': 8, 'AKo': 8,
    },
  },
  // BB ranges
  'BB': {
    'SB': {
      // BB vs SB: TT+, AKs, AKo, AQs, AJs + A5s-A2s, T9s bluffs
      'AA': 6, 'KK': 6, 'QQ': 6, 'JJ': 6, 'TT': 6,
      'AKs': 6, 'AQs': 6, 'AJs': 6, 'AKo': 6,
      'A5s': 6, 'A4s': 6, 'A3s': 6, 'A2s': 6,
      'T9s': 6,
    },
    'BTN': {
      // vs BTN (SB/BB): TT+, AKs, AKo, AQs, AJs + A5s-A2s bluffs
      'AA': 6, 'KK': 6, 'QQ': 6, 'JJ': 6, 'TT': 6,
      'AKs': 6, 'AQs': 6, 'AJs': 6, 'AKo': 6,
      'A5s': 6, 'A4s': 6, 'A3s': 6, 'A2s': 6,
    },
    'CO': {
      // vs CO (BB): TT+, AKs, AKo, AQs, AQo + A5s-A2s bluffs
      'AA': 6, 'KK': 6, 'QQ': 6, 'JJ': 6, 'TT': 6,
      'AKs': 6, 'AQs': 6, 'AKo': 6, 'AQo': 6,
      'A5s': 6, 'A4s': 6, 'A3s': 6, 'A2s': 6,
    },
    'HJ': {
      // vs HJ (SB/BB): JJ+, AKs, AKo, AQs (no bluffs)
      'AA': 6, 'KK': 6, 'QQ': 6, 'JJ': 6,
      'AKs': 6, 'AQs': 6, 'AKo': 6,
    },
    'UTG': {
      // vs UTG: JJ+, AKs, AKo (no bluffs)
      'AA': 6.5, 'KK': 6.5, 'QQ': 6.5, 'JJ': 6.5,
      'AKs': 6.5, 'AKo': 6.5,
    },
  },
};

// Call ranges organized by hero position -> villain position (updated for CALL vs OPEN - MTT 6-max)
// Based on SNAPO_PREFLOP_RANGES.md 50bb CALL table
const callRanges: Record<string, Record<string, Set<string>>> = {
  // HJ call ranges
  'HJ': {
    'UTG': new Set([
      // 77-TT, KQs, AQs, AJs
      '77', '88', '99', 'TT',
      'KQs',
      'AQs', 'AJs',
    ]),
  },
  // CO call ranges
  'CO': {
    'UTG': new Set([
      // 66-TT, KQs, AQs, AJs
      '66', '77', '88', '99', 'TT',
      'KQs',
      'AQs', 'AJs',
    ]),
    'HJ': new Set([
      // 66-TT, KQs, QJs, JTs, AJs, AQo
      '66', '77', '88', '99', 'TT',
      'KQs', 'QJs', 'JTs',
      'AJs',
      'AQo',
    ]),
  },
  // BTN call ranges
  'BTN': {
    'UTG': new Set([
      // 55-TT, KQs, AQs, AJs
      '55', '66', '77', '88', '99', 'TT',
      'KQs',
      'AQs', 'AJs',
    ]),
    'HJ': new Set([
      // 55-TT, KQs, QJs, JTs, T9s, AJs, AQo
      '55', '66', '77', '88', '99', 'TT',
      'KQs', 'QJs', 'JTs', 'T9s',
      'AJs',
      'AQo',
    ]),
    'CO': new Set([
      // 44-99, KQs, QJs, JTs, T9s, 98s, ATs, AQo
      '44', '55', '66', '77', '88', '99',
      'KQs', 'QJs', 'JTs', 'T9s', '98s',
      'ATs',
      'AQo',
    ]),
  },
  // SB call ranges
  'SB': {
    'UTG': new Set([
      // 77-TT, KQs, AQs, AJs
      '77', '88', '99', 'TT',
      'KQs',
      'AQs', 'AJs',
    ]),
    'HJ': new Set([
      // 66-TT, KQs, AJs, AQo
      '66', '77', '88', '99', 'TT',
      'KQs',
      'AJs',
      'AQo',
    ]),
    'CO': new Set([
      // 66-99, KQs, JTs, AJs
      '66', '77', '88', '99',
      'KQs', 'JTs',
      'AJs',
    ]),
    'BTN': new Set([
      // 66-99, KQs, JTs, T9s, AJs
      '66', '77', '88', '99',
      'KQs', 'JTs', 'T9s',
      'AJs',
    ]),
  },
  // BB call ranges (wider defense)
  'BB': {
    'UTG': new Set([
      // 22-TT, KQs, QJs, JTs, AQs, AJs
      '22', '33', '44', '55', '66', '77', '88', '99', 'TT',
      'KQs', 'QJs', 'JTs',
      'AQs', 'AJs',
    ]),
    'HJ': new Set([
      // 22-TT, KQs, QJs, JTs, KQo, T9s, 98s, AJs, ATs, AQo
      '22', '33', '44', '55', '66', '77', '88', '99', 'TT',
      'KQs', 'QJs', 'JTs', 'KQo',
      'T9s', '98s',
      'AJs', 'ATs',
      'AQo',
    ]),
    'CO': new Set([
      // 22-99, KQs, QJs, JTs, KQo, T9s, 98s, 87s, AJs, ATs, A9s
      '22', '33', '44', '55', '66', '77', '88', '99',
      'KQs', 'QJs', 'JTs', 'KQo',
      'T9s', '98s', '87s',
      'AJs', 'ATs', 'A9s',
    ]),
    'BTN': new Set([
      // 22-99, KQs, QJs, JTs, Q9s, KQo, T9s, 98s, 87s, 76s, 65s, J9s, 97s, 86s, 75s, ATs, A9s, AJo, ATo
      '22', '33', '44', '55', '66', '77', '88', '99',
      'KQs', 'QJs', 'JTs', 'Q9s', 'KQo',
      'T9s', '98s', '87s', '76s', '65s',
      'J9s', '97s', '86s', '75s',
      'ATs', 'A9s',
      'AJo', 'ATo',
    ]),
    'SB': new Set([
      // 22-99, KQs, QJs, JTs, Q9s, KQo, T9s, 98s, 87s, 76s, 65s, J9s, 97s, 86s, 75s, ATs, A9s, AJo, ATo
      '22', '33', '44', '55', '66', '77', '88', '99',
      'KQs', 'QJs', 'JTs', 'Q9s', 'KQo',
      'T9s', '98s', '87s', '76s', '65s',
      'J9s', '97s', '86s', '75s',
      'ATs', 'A9s',
      'AJo', 'ATo',
    ]),
  },
};

// Get the correct defense action for a hand
export const getDefenseAction = (
  handNotation: string,
  heroPosition: HeroPosition = 'SB',
  villainPosition: VillainPosition = 'BTN',
  stackBb: number = 50
): DefenseAction => {
  // Check 3-bet range first
  const heroRanges = threeBetRanges[heroPosition];
  if (heroRanges) {
    const villainRanges = heroRanges[villainPosition];
    if (villainRanges && villainRanges[handNotation] !== undefined) {
      return '3bet';
    }
  }

  // Check call range
  const heroCallRanges = callRanges[heroPosition];
  if (heroCallRanges) {
    const villainCallRange = heroCallRanges[villainPosition];
    if (villainCallRange && villainCallRange.has(handNotation)) {
      return 'call';
    }
  }

  return 'fold';
};

// Get 3-bet sizing for a specific spot
export const getThreeBetSizingForSpot = (
  handNotation: string,
  heroPosition: HeroPosition = 'SB',
  villainPosition: VillainPosition = 'BTN'
): number | null => {
  const heroRanges = threeBetRanges[heroPosition];
  if (heroRanges) {
    const villainRanges = heroRanges[villainPosition];
    if (villainRanges && villainRanges[handNotation] !== undefined) {
      return villainRanges[handNotation];
    }
  }
  return null;
};

// Legacy sizing function for compatibility
export const threeBetSizing: Record<number, string> = {
  50: '7.5bb-8bb',
  25: '6.5bb-7bb',
};

// Value 3-bet hands (premiums)
const value3BetHands = new Set([
  'AA', 'KK', 'QQ', 'JJ', 'TT',
  'AKs', 'AQs', 'AJs', 'AKo', 'AQo'
]);

// Bluff 3-bet hands (blockers + playability)
const bluff3BetHands = new Set([
  'A5s', 'A4s', 'A3s', 'A2s',
  'T9s' // BB vs SB only
]);

// Get explanation for defense decision
export const getDefenseExplanation = (
  handNotation: string,
  isCorrect: boolean,
  userChoice: DefenseAction,
  correctAction: DefenseAction,
  heroPosition: HeroPosition = 'SB',
  villainPosition: VillainPosition = 'BTN'
): string => {
  const positionContext = `${heroPosition} vs ${villainPosition}`;
  
  if (isCorrect) {
    if (correctAction === '3bet') {
      if (value3BetHands.has(handNotation)) {
        return `Correct! ${handNotation} is a premium hand that should 3-bet for value ${positionContext}.`;
      } else {
        return `Correct! ${handNotation} is a good 3-bet bluff with blocker value.`;
      }
    } else if (correctAction === 'call') {
      return `Correct! ${handNotation} plays well postflop and has good implied odds to call.`;
    } else {
      return `Correct! ${handNotation} is too weak to defend profitably ${positionContext}.`;
    }
  } else {
    if (correctAction === '3bet') {
      const sizing = getThreeBetSizingForSpot(handNotation, heroPosition, villainPosition);
      if (value3BetHands.has(handNotation)) {
        return `${handNotation} should 3-bet for value to ${sizing}bb. It's too strong to just call.`;
      } else {
        return `${handNotation} should 3-bet as a bluff to ${sizing}bb. Good blockers.`;
      }
    } else if (correctAction === 'call') {
      if (userChoice === '3bet') {
        return `${handNotation} is better as a call. 3-betting turns it into a bluff unnecessarily.`;
      } else {
        return `${handNotation} has enough equity to call. Good playability postflop.`;
      }
    } else {
      if (userChoice === '3bet') {
        return `${handNotation} is too weak to 3-bet ${positionContext}. Fold.`;
      } else {
        return `${handNotation} doesn't have enough equity to call profitably. Fold.`;
      }
    }
  }
};
