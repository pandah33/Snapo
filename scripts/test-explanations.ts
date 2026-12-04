#!/usr/bin/env -S deno run --allow-env --allow-read

// Test explanation generation without database connection

interface HandData {
  id: string;
  spot_type: string;
  hand_notation: string;
  hero_position: string;
  villain_position: string | null;
  stack_bb: number;
  correct_action: string;
}

function generateExplanation(hand: HandData): string {
  const { spot_type, hand_notation, hero_position, villain_position, stack_bb, correct_action } = hand;

  let explanation = '';

  // OPEN spots
  if (spot_type === 'OPEN') {
    if (correct_action === 'open') {
      explanation = `Open ${hand_notation} from ${hero_position} at ${stack_bb}bb.`;
    } else if (correct_action === 'fold') {
      explanation = `Too weak to open ${hero_position}.`;
    }
  }

  // SHOVE spots
  else if (spot_type === 'SHOVE') {
    if (correct_action === 'shove') {
      explanation = `Below 20bb, shove ${hand_notation} from ${hero_position}.`;
    } else if (correct_action === 'fold') {
      explanation = `Too weak to shove at ${stack_bb}bb.`;
    }
  }

  // DEFEND_VS_OPEN spots
  else if (spot_type === 'DEFEND_VS_OPEN' && villain_position) {
    if (correct_action === '3bet') {
      explanation = `3-bet ${hand_notation} vs ${villain_position} open.`;
    } else if (correct_action === 'call') {
      explanation = `Call ${hand_notation} vs ${villain_position} open.`;
    } else if (correct_action === 'fold') {
      explanation = `Fold vs ${villain_position} open.`;
    }
  }

  // Ensure under 140 chars
  if (explanation.length > 140) {
    explanation = explanation.substring(0, 137) + '...';
  }

  return explanation;
}

// Test cases
const testHands: HandData[] = [
  // OPEN spots
  {
    id: '1',
    spot_type: 'OPEN',
    hand_notation: 'AA',
    hero_position: 'BTN',
    villain_position: null,
    stack_bb: 50,
    correct_action: 'open',
  },
  {
    id: '2',
    spot_type: 'OPEN',
    hand_notation: '72o',
    hero_position: 'UTG',
    villain_position: null,
    stack_bb: 50,
    correct_action: 'fold',
  },
  {
    id: '3',
    spot_type: 'OPEN',
    hand_notation: 'AKs',
    hero_position: 'CO',
    villain_position: null,
    stack_bb: 50,
    correct_action: 'open',
  },

  // SHOVE spots
  {
    id: '4',
    spot_type: 'SHOVE',
    hand_notation: 'QQ',
    hero_position: 'BTN',
    villain_position: null,
    stack_bb: 15,
    correct_action: 'shove',
  },
  {
    id: '5',
    spot_type: 'SHOVE',
    hand_notation: '94o',
    hero_position: 'UTG',
    villain_position: null,
    stack_bb: 15,
    correct_action: 'fold',
  },
  {
    id: '6',
    spot_type: 'SHOVE',
    hand_notation: 'A5s',
    hero_position: 'CO',
    villain_position: null,
    stack_bb: 15,
    correct_action: 'shove',
  },

  // DEFEND_VS_OPEN spots
  {
    id: '7',
    spot_type: 'DEFEND_VS_OPEN',
    hand_notation: 'KK',
    hero_position: 'BB',
    villain_position: 'BTN',
    stack_bb: 50,
    correct_action: '3bet',
  },
  {
    id: '8',
    spot_type: 'DEFEND_VS_OPEN',
    hand_notation: '87s',
    hero_position: 'BB',
    villain_position: 'BTN',
    stack_bb: 50,
    correct_action: 'call',
  },
  {
    id: '9',
    spot_type: 'DEFEND_VS_OPEN',
    hand_notation: 'J3o',
    hero_position: 'SB',
    villain_position: 'UTG',
    stack_bb: 50,
    correct_action: 'fold',
  },
];

console.log('=== Testing Explanation Generation ===\n');

let allPass = true;

for (const hand of testHands) {
  const explanation = generateExplanation(hand);
  const length = explanation.length;
  const status = length <= 140 ? '✓' : '✗';

  if (length > 140) {
    allPass = false;
  }

  console.log(`${status} [${length}/140] ${hand.spot_type} - ${hand.hand_notation} ${hand.hero_position}`);
  console.log(`  Action: ${hand.correct_action}`);
  console.log(`  Explanation: "${explanation}"`);
  console.log();
}

console.log('=== Summary ===');
console.log(`Total tests: ${testHands.length}`);
console.log(`All under 140 chars: ${allPass ? 'YES ✓' : 'NO ✗'}`);

if (!allPass) {
  Deno.exit(1);
}
