/**
 * Script to regenerate completeRanges.json from the validated SNAPO_PREFLOP_RANGES
 * This ensures the training data matches the ranges defined in the markdown spec
 * Run with: npx tsx scripts/sync-ranges-data.ts
 */

import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uuidv4 = randomUUID;

// ========== RANGE DEFINITIONS FROM SNAPO_PREFLOP_RANGES.md ==========

// 50bb OPEN ranges by position
const openRanges50bb: Record<string, Set<string>> = {
  UTG: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77',
    'AKs', 'AQs', 'AJs',
    'AKo', 'AQo',
    'KQs', 'KQo'
  ]),
  HJ: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66',
    'AKs', 'AQs', 'AJs', 'ATs',
    'AKo', 'AQo', 'AJo',
    'KQs', 'QJs', 'JTs', 'KQo'
  ]),
  CO: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55',
    'AKs', 'AQs', 'AJs', 'ATs', 'A9s',
    'AKo', 'AQo', 'AJo', 'ATo',
    'KQs', 'KJs', 'KTs', 'K9s',
    'KQo', 'KJo',
    'QJs', 'QTs', 'JTs',
    'T9s', '98s', '87s'
  ]),
  BTN: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55', '44', '33', '22',
    'AKs', 'AQs', 'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s',
    'AKo', 'AQo', 'AJo', 'ATo', 'A9o', 'A8o',
    'KQs', 'KJs', 'KTs', 'K9s', 'K8s',
    'KQo', 'KJo', 'KTo',
    'QJs', 'QTs', 'Q9s', 'Q8s',
    'QJo',
    'JTs', 'J9s', 'J8s',
    'T9s', 'T8s', '97s',
    '98s', '87s', '76s', '65s'
  ]),
  SB: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55', '44', '33', '22',
    'AKs', 'AQs', 'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s',
    'AKo', 'AQo', 'AJo', 'ATo', 'A9o',
    'KQs', 'KJs', 'KTs', 'K9s', 'K8s',
    'KQo', 'KJo',
    'QJs', 'QTs', 'Q9s',
    'JTs', 'J9s',
    'T9s', '98s', '87s', '76s'
  ]),
};

// 15bb SHOVE ranges by position
const shoveRanges15bb: Record<string, Set<string>> = {
  UTG: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88',
    'AKs', 'AQs',
    'AKo',
    'KQs'
  ]),
  HJ: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77',
    'AKs', 'AQs', 'AJs',
    'AKo', 'AQo',
    'KQs', 'KQo'
  ]),
  CO: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55',
    'AKs', 'AQs', 'AJs', 'ATs',
    'AKo', 'AQo', 'AJo',
    'KQs', 'KJs', 'KTs', 'KQo',
    'QJs', 'JTs'
  ]),
  BTN: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55', '44', '33', '22',
    'AKs', 'AQs', 'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s',
    'AKo', 'AQo', 'AJo', 'ATo', 'A9o',
    'KQs', 'KJs', 'KTs', 'K9s', 'K8s',
    'KQo', 'KJo', 'KTo',
    'QJs', 'QTs',
    'QJo',
    'JTs',
    'T9s', '98s', '87s'
  ]),
  SB: new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55', '44', '33', '22',
    'AKs', 'AQs', 'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s',
    'AKo', 'AQo', 'AJo', 'ATo', 'A9o', 'A8o',
    'KQs', 'KJs', 'KTs', 'K9s', 'K8s', 'K7s', 'K6s', 'K5s', 'K4s', 'K3s', 'K2s',
    'KQo', 'KJo', 'KTo', 'K9o',
    'QJs', 'QTs',
    'QJo', 'QTo',
    'JTs', 'JTo',
    'T9s', '98s', '87s', '76s'
  ]),
};

// 3BET ranges: hero position -> villain position -> hands
const threeBetRanges: Record<string, Record<string, Set<string>>> = {
  HJ: {
    UTG: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AKo']),
  },
  CO: {
    UTG: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AKo']),
    HJ: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AQs', 'AKo', 'A5s', 'A4s']),
  },
  BTN: {
    UTG: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AKo']),
    HJ: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AQs', 'AKo', 'A5s', 'A4s']),
    CO: new Set(['AA', 'KK', 'QQ', 'JJ', 'TT', 'AKs', 'AQs', 'AJs', 'AKo', 'AQo', 'A5s', 'A4s', 'A3s', 'A2s']),
  },
  SB: {
    UTG: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AKo']),
    HJ: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AQs', 'AKo']),
    CO: new Set(['AA', 'KK', 'QQ', 'JJ', 'TT', 'AKs', 'AQs', 'AKo', 'AQo', 'A5s', 'A4s']),
    BTN: new Set(['AA', 'KK', 'QQ', 'JJ', 'TT', 'AKs', 'AQs', 'AJs', 'AKo', 'A5s', 'A4s', 'A3s', 'A2s']),
  },
  BB: {
    UTG: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AKo']),
    HJ: new Set(['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AQs', 'AKo']),
    CO: new Set(['AA', 'KK', 'QQ', 'JJ', 'TT', 'AKs', 'AQs', 'AKo', 'AQo', 'A5s', 'A4s', 'A3s', 'A2s']),
    BTN: new Set(['AA', 'KK', 'QQ', 'JJ', 'TT', 'AKs', 'AQs', 'AJs', 'AKo', 'A5s', 'A4s', 'A3s', 'A2s']),
    SB: new Set(['AA', 'KK', 'QQ', 'JJ', 'TT', 'AKs', 'AQs', 'AJs', 'AKo', 'A5s', 'A4s', 'A3s', 'A2s', 'T9s']),
  },
};

// CALL ranges: hero position -> villain position -> hands
const callRanges: Record<string, Record<string, Set<string>>> = {
  HJ: {
    UTG: new Set(['77', '88', '99', 'TT', 'KQs', 'AQs', 'AJs']),
  },
  CO: {
    UTG: new Set(['66', '77', '88', '99', 'TT', 'KQs', 'AQs', 'AJs']),
    HJ: new Set(['66', '77', '88', '99', 'TT', 'KQs', 'QJs', 'JTs', 'AJs', 'AQo']),
  },
  BTN: {
    UTG: new Set(['55', '66', '77', '88', '99', 'TT', 'KQs', 'AQs', 'AJs']),
    HJ: new Set(['55', '66', '77', '88', '99', 'TT', 'KQs', 'QJs', 'JTs', 'T9s', 'AJs', 'AQo']),
    CO: new Set(['44', '55', '66', '77', '88', '99', 'KQs', 'QJs', 'JTs', 'T9s', '98s', 'ATs', 'AQo']),
  },
  SB: {
    UTG: new Set(['77', '88', '99', 'TT', 'KQs', 'AQs', 'AJs']),
    HJ: new Set(['66', '77', '88', '99', 'TT', 'KQs', 'AJs', 'AQo']),
    CO: new Set(['66', '77', '88', '99', 'KQs', 'JTs', 'AJs']),
    BTN: new Set(['66', '77', '88', '99', 'KQs', 'JTs', 'T9s', 'AJs']),
  },
  BB: {
    UTG: new Set(['22', '33', '44', '55', '66', '77', '88', '99', 'TT', 'KQs', 'QJs', 'JTs', 'AQs', 'AJs']),
    HJ: new Set(['22', '33', '44', '55', '66', '77', '88', '99', 'TT', 'KQs', 'QJs', 'JTs', 'KQo', 'T9s', '98s', 'AJs', 'ATs', 'AQo']),
    CO: new Set(['22', '33', '44', '55', '66', '77', '88', '99', 'KQs', 'QJs', 'JTs', 'KQo', 'T9s', '98s', '87s', 'AJs', 'ATs', 'A9s']),
    BTN: new Set(['22', '33', '44', '55', '66', '77', '88', '99', 'KQs', 'QJs', 'JTs', 'Q9s', 'KQo', 'T9s', '98s', '87s', '76s', '65s', 'J9s', '97s', '86s', '75s', 'ATs', 'A9s', 'AJo', 'ATo']),
    SB: new Set(['22', '33', '44', '55', '66', '77', '88', '99', 'KQs', 'QJs', 'JTs', 'Q9s', 'KQo', 'T9s', '98s', '87s', '76s', '65s', 'J9s', '97s', '86s', '75s', 'ATs', 'A9s', 'AJo', 'ATo']),
  },
};

// ========== HAND CATEGORIES ==========

const RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];

// Generate all 169 hand notations
function generateAllHands(): string[] {
  const hands: string[] = [];
  for (let i = 0; i < RANKS.length; i++) {
    for (let j = i; j < RANKS.length; j++) {
      if (i === j) {
        hands.push(`${RANKS[i]}${RANKS[j]}`); // Pair
      } else {
        hands.push(`${RANKS[i]}${RANKS[j]}s`); // Suited
        hands.push(`${RANKS[i]}${RANKS[j]}o`); // Offsuit
      }
    }
  }
  return hands;
}

function getCardType(hand: string): string {
  const isPair = hand.length === 2;
  const isSuited = hand.endsWith('s');
  const rank1 = hand[0];
  const rank2 = hand[1];

  if (isPair) return 'POCKET_PAIR';
  if (rank1 === 'A') return isSuited ? 'AX_SUITED' : 'AX_OFFSUIT';
  if (rank1 === 'K') return isSuited ? 'KX_SUITED' : 'KX_OFFSUIT';

  const broadwayRanks = ['A', 'K', 'Q', 'J', 'T'];
  if (broadwayRanks.includes(rank1) && broadwayRanks.includes(rank2)) {
    return isSuited ? 'BROADWAY_SUITED' : 'BROADWAY_OFFSUIT';
  }

  // Check for connectors and gappers
  const rankIndex1 = RANKS.indexOf(rank1);
  const rankIndex2 = RANKS.indexOf(rank2);
  const gap = rankIndex2 - rankIndex1 - 1;

  if (gap === 0) return isSuited ? 'SUITED_CONNECTOR' : 'OFFSUIT_CONNECTOR';
  if (gap <= 2) return isSuited ? 'SUITED_GAPPER' : 'OFFSUIT_GAPPER';

  return isSuited ? 'SUITED_TRASH' : 'OFFSUIT_TRASH';
}

function getDifficulty(hand: string, inRange: boolean, position: string): number {
  const isPair = hand.length === 2;
  const rank1 = hand[0];
  const rank2 = hand[1];

  // Premium hands are easy (difficulty 1)
  const premiums = ['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AKo', 'AQs'];
  if (premiums.includes(hand)) return 1;

  // Borderline hands are hard (difficulty 3)
  // These are hands at the edge of the range
  if (isPair) {
    const rankIndex = RANKS.indexOf(rank1);
    // 66, 77 are often borderline
    if (rankIndex >= 7 && rankIndex <= 8) return 3;
  }

  // Trash that should be folded is easy
  if (!inRange) {
    const trashTypes = ['SUITED_TRASH', 'OFFSUIT_TRASH', 'OFFSUIT_CONNECTOR', 'OFFSUIT_GAPPER'];
    if (trashTypes.includes(getCardType(hand))) return 1;
  }

  // Middle difficulty for everything else
  return 2;
}

// ========== SPOT GENERATION ==========

interface RangeSpot {
  id: string;
  spot_type: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN';
  hand_notation: string;
  hero_position: string;
  villain_position: string;
  stack_bb: number;
  correct_action: string;
  card_type: string;
  difficulty: number;
  explanation: string;
}

function generateOpenSpots(): RangeSpot[] {
  const spots: RangeSpot[] = [];
  const positions = ['UTG', 'HJ', 'CO', 'BTN', 'SB'];
  const allHands = generateAllHands();

  for (const position of positions) {
    const range = openRanges50bb[position];

    for (const hand of allHands) {
      const inRange = range.has(hand);
      const cardType = getCardType(hand);
      const difficulty = getDifficulty(hand, inRange, position);

      // Generate explanation based on card type and position
      let explanation = '';
      if (cardType === 'POCKET_PAIR') {
        const pairThreshold = getPairThreshold50bb(position);
        explanation = inRange
          ? `${position} at 50bb: open pocket pairs ${pairThreshold}+.`
          : `${position} at 50bb: open pocket pairs ${pairThreshold}+ only.`;
      } else if (cardType === 'AX_SUITED') {
        const axThreshold = getAxSuitedThreshold50bb(position);
        explanation = inRange
          ? `${position} at 50bb: open Ax suited ${axThreshold}+.`
          : `${position} at 50bb: open Ax suited ${axThreshold}+ only.`;
      } else if (cardType === 'AX_OFFSUIT') {
        const axoThreshold = getAxOffsuitThreshold50bb(position);
        explanation = inRange
          ? `${position} at 50bb: open Ax offsuit ${axoThreshold}+.`
          : `${position} at 50bb: open Ax offsuit ${axoThreshold}+ only.`;
      } else if (cardType === 'BROADWAY_SUITED') {
        explanation = inRange
          ? `${position} at 50bb: ${hand} is in the broadway suited open range.`
          : `${position} at 50bb: ${hand} is not in the broadway suited open range.`;
      } else if (cardType === 'BROADWAY_OFFSUIT') {
        explanation = inRange
          ? `${position} at 50bb: ${hand} is in the broadway offsuit open range.`
          : `${position} at 50bb: ${hand} is not in the broadway offsuit open range.`;
      } else if (cardType === 'SUITED_CONNECTOR') {
        explanation = inRange
          ? `${position} at 50bb: ${hand} is in the suited connector open range.`
          : `${position} at 50bb: suited connectors not in open range.`;
      } else if (cardType === 'SUITED_GAPPER') {
        explanation = inRange
          ? `${position} at 50bb: ${hand} is in the suited gapper open range.`
          : `${position} at 50bb: suited gappers not in open range.`;
      } else if (cardType === 'KX_SUITED') {
        explanation = inRange
          ? `${position} at 50bb: ${hand} is in the Kx suited open range.`
          : `${position} at 50bb: Kx suited not in open range.`;
      } else if (cardType === 'KX_OFFSUIT') {
        explanation = inRange
          ? `${position} at 50bb: ${hand} is in the Kx offsuit open range.`
          : `${position} at 50bb: Kx offsuit not in open range.`;
      } else {
        explanation = inRange
          ? `${position} at 50bb: ${hand} is in the open range.`
          : `${position} at 50bb: ${hand.includes('o') ? 'offsuit' : 'suited'} trash not in open range.`;
      }

      spots.push({
        id: uuidv4(),
        spot_type: 'OPEN',
        hand_notation: hand,
        hero_position: position,
        villain_position: '',
        stack_bb: 50,
        correct_action: inRange ? 'open' : 'fold',
        card_type: cardType,
        difficulty,
        explanation,
      });
    }
  }

  return spots;
}

function generateShoveSpots(): RangeSpot[] {
  const spots: RangeSpot[] = [];
  const positions = ['UTG', 'HJ', 'CO', 'BTN', 'SB'];
  const allHands = generateAllHands();

  for (const position of positions) {
    const range = shoveRanges15bb[position];

    for (const hand of allHands) {
      const inRange = range.has(hand);
      const cardType = getCardType(hand);
      const difficulty = getDifficulty(hand, inRange, position);

      // Generate explanation
      let explanation = '';
      if (cardType === 'POCKET_PAIR') {
        const pairThreshold = getPairThreshold15bb(position);
        explanation = inRange
          ? `${position} at 15bb: shove pocket pairs ${pairThreshold}+.`
          : `${position} at 15bb: shove pocket pairs ${pairThreshold}+ only.`;
      } else if (cardType === 'AX_SUITED') {
        const axThreshold = getAxSuitedThreshold15bb(position);
        explanation = inRange
          ? `${position} at 15bb: shove Ax suited ${axThreshold}+.`
          : `${position} at 15bb: shove Ax suited ${axThreshold}+ only.`;
      } else if (cardType === 'AX_OFFSUIT') {
        const axoThreshold = getAxOffsuitThreshold15bb(position);
        explanation = inRange
          ? `${position} at 15bb: shove Ax offsuit ${axoThreshold}+.`
          : `${position} at 15bb: shove Ax offsuit ${axoThreshold}+ only.`;
      } else {
        explanation = inRange
          ? `${position} at 15bb: ${hand} is a shove.`
          : `${position} at 15bb: ${hand} is a fold.`;
      }

      spots.push({
        id: uuidv4(),
        spot_type: 'SHOVE',
        hand_notation: hand,
        hero_position: position,
        villain_position: '',
        stack_bb: 15,
        correct_action: inRange ? 'shove' : 'fold',
        card_type: cardType,
        difficulty,
        explanation,
      });
    }
  }

  return spots;
}

function generateDefendSpots(): RangeSpot[] {
  const spots: RangeSpot[] = [];
  const allHands = generateAllHands();

  // Define all valid defend scenarios
  const defendScenarios: { hero: string; villain: string }[] = [
    { hero: 'HJ', villain: 'UTG' },
    { hero: 'CO', villain: 'UTG' },
    { hero: 'CO', villain: 'HJ' },
    { hero: 'BTN', villain: 'UTG' },
    { hero: 'BTN', villain: 'HJ' },
    { hero: 'BTN', villain: 'CO' },
    { hero: 'SB', villain: 'UTG' },
    { hero: 'SB', villain: 'HJ' },
    { hero: 'SB', villain: 'CO' },
    { hero: 'SB', villain: 'BTN' },
    { hero: 'BB', villain: 'UTG' },
    { hero: 'BB', villain: 'HJ' },
    { hero: 'BB', villain: 'CO' },
    { hero: 'BB', villain: 'BTN' },
    { hero: 'BB', villain: 'SB' },
  ];

  for (const scenario of defendScenarios) {
    const { hero, villain } = scenario;
    const threeBetRange = threeBetRanges[hero]?.[villain] || new Set();
    const callRange = callRanges[hero]?.[villain] || new Set();

    for (const hand of allHands) {
      const is3bet = threeBetRange.has(hand);
      const isCall = callRange.has(hand);

      let correctAction: string;
      if (is3bet) {
        correctAction = '3bet';
      } else if (isCall) {
        correctAction = 'call';
      } else {
        correctAction = 'fold';
      }

      const cardType = getCardType(hand);
      const inRange = is3bet || isCall;
      const difficulty = getDifficulty(hand, inRange, hero);

      // Generate explanation
      let explanation = '';
      if (correctAction === '3bet') {
        explanation = `${hero} vs ${villain} open at 50bb: ${hand} is a 3-bet for value or as a bluff.`;
      } else if (correctAction === 'call') {
        explanation = `${hero} vs ${villain} open at 50bb: ${hand} has enough equity to call.`;
      } else {
        explanation = `${hero} vs ${villain} open at 50bb: ${hand} is too weak to defend.`;
      }

      spots.push({
        id: uuidv4(),
        spot_type: 'DEFEND_VS_OPEN',
        hand_notation: hand,
        hero_position: hero,
        villain_position: villain,
        stack_bb: 50,
        correct_action: correctAction,
        card_type: cardType,
        difficulty,
        explanation,
      });
    }
  }

  return spots;
}

// Helper functions for thresholds
function getPairThreshold50bb(position: string): string {
  const thresholds: Record<string, string> = {
    UTG: '77', HJ: '66', CO: '55', BTN: '22', SB: '22'
  };
  return thresholds[position] || '22';
}

function getPairThreshold15bb(position: string): string {
  const thresholds: Record<string, string> = {
    UTG: '88', HJ: '77', CO: '55', BTN: '22', SB: '22'
  };
  return thresholds[position] || '22';
}

function getAxSuitedThreshold50bb(position: string): string {
  const thresholds: Record<string, string> = {
    UTG: 'AJs', HJ: 'ATs', CO: 'A9s', BTN: 'A2s', SB: 'A2s'
  };
  return thresholds[position] || 'A2s';
}

function getAxSuitedThreshold15bb(position: string): string {
  const thresholds: Record<string, string> = {
    UTG: 'AQs', HJ: 'AJs', CO: 'ATs', BTN: 'A2s', SB: 'A2s'
  };
  return thresholds[position] || 'A2s';
}

function getAxOffsuitThreshold50bb(position: string): string {
  const thresholds: Record<string, string> = {
    UTG: 'AQo', HJ: 'AJo', CO: 'ATo', BTN: 'A8o', SB: 'A9o'
  };
  return thresholds[position] || 'ATo';
}

function getAxOffsuitThreshold15bb(position: string): string {
  const thresholds: Record<string, string> = {
    UTG: 'AKo', HJ: 'AQo', CO: 'AJo', BTN: 'A9o', SB: 'A8o'
  };
  return thresholds[position] || 'ATo';
}

// ========== MAIN ==========

function main() {
  console.log('Generating training data from validated ranges...\n');

  const openSpots = generateOpenSpots();
  console.log(`Generated ${openSpots.length} OPEN spots`);

  const shoveSpots = generateShoveSpots();
  console.log(`Generated ${shoveSpots.length} SHOVE spots`);

  const defendSpots = generateDefendSpots();
  console.log(`Generated ${defendSpots.length} DEFEND_VS_OPEN spots`);

  const allSpots = [...openSpots, ...shoveSpots, ...defendSpots];
  console.log(`\nTotal: ${allSpots.length} spots`);

  // Write to JSON
  const outputPath = path.join(__dirname, '../src/data/completeRanges.json');
  fs.writeFileSync(outputPath, JSON.stringify(allSpots, null, 2));
  console.log(`\nWritten to ${outputPath}`);

  // Also update the CSV
  const csvPath = path.join(__dirname, '../src/data/snapo_complete_ranges.csv');
  const csvHeader = 'id,spot_type,hand_notation,hero_position,villain_position,stack_bb,correct_action,card_type,difficulty,explanation';
  const csvRows = allSpots.map(spot =>
    `${spot.id},${spot.spot_type},${spot.hand_notation},${spot.hero_position},${spot.villain_position},${spot.stack_bb},${spot.correct_action},${spot.card_type},${spot.difficulty},"${spot.explanation.replace(/"/g, '""')}"`
  );
  fs.writeFileSync(csvPath, [csvHeader, ...csvRows].join('\n'));
  console.log(`Written to ${csvPath}`);
}

main();
