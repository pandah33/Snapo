// Snapo preflop open ranges for MTT
// These ranges are position-dependent and stack-dependent

export type Position = 'UTG' | 'HJ' | 'CO' | 'BTN' | 'SB' | 'BB';
export type StackDepth = 50 | 15;

export type Suit = '♠' | '♥' | '♦' | '♣';
export type Rank = 'A' | 'K' | 'Q' | 'J' | 'T' | '9' | '8' | '7' | '6' | '5' | '4' | '3' | '2';

export interface Card {
  rank: Rank;
  suit: Suit;
}

export interface Hand {
  card1: Card;
  card2: Card;
  position: Position;
}

// Hand notation helpers
const isPair = (hand: Hand): boolean => hand.card1.rank === hand.card2.rank;
const isSuited = (hand: Hand): boolean => hand.card1.suit === hand.card2.suit;

const rankValue: Record<Rank, number> = {
  'A': 14, 'K': 13, 'Q': 12, 'J': 11, 'T': 10,
  '9': 9, '8': 8, '7': 7, '6': 6, '5': 5, '4': 4, '3': 3, '2': 2
};

// Get hand notation (e.g., "AKs", "QQ", "T9o")
export const getHandNotation = (hand: Hand): string => {
  const r1 = hand.card1.rank;
  const r2 = hand.card2.rank;
  
  if (isPair(hand)) {
    return `${r1}${r2}`;
  }
  
  const highRank = rankValue[r1] >= rankValue[r2] ? r1 : r2;
  const lowRank = rankValue[r1] >= rankValue[r2] ? r2 : r1;
  const suitedness = isSuited(hand) ? 's' : 'o';
  
  return `${highRank}${lowRank}${suitedness}`;
};

// Opening ranges by position - Snapo 50bb v1 (open/fold)
const openingRanges50bb: Record<Position, Set<string>> = {
  'UTG': new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77',
    'AKs', 'AQs', 'AJs',
    'AKo', 'AQo',
    'KQs', 'KQo'
  ]),
  'HJ': new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66',
    'AKs', 'AQs', 'AJs', 'ATs',
    'AKo', 'AQo', 'AJo',
    'KQs', 'QJs', 'JTs', 'KQo'
  ]),
  'CO': new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55',
    'AKs', 'AQs', 'AJs', 'ATs', 'A9s',
    'AKo', 'AQo', 'AJo', 'ATo',
    'KQs', 'KJs', 'KTs', 'K9s',
    'KQo', 'KJo',
    'QJs', 'QTs', 'JTs',
    'T9s', '98s', '87s'
  ]),
  'BTN': new Set([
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
  'SB': new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55', '44', '33', '22',
    'AKs', 'AQs', 'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s',
    'AKo', 'AQo', 'AJo', 'ATo', 'A9o',
    'KQs', 'KJs', 'KTs', 'K9s', 'K8s',
    'KQo', 'KJo',
    'QJs', 'QTs', 'Q9s',
    'JTs', 'J9s',
    'T9s', '98s', '87s', '76s'
  ]),
  'BB': new Set([])
};

// Shove ranges by position - Snapo 15bb v1 (shove/fold)
const shoveRanges15bb: Record<Position, Set<string>> = {
  'UTG': new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88',
    'AKs', 'AQs',
    'AKo',
    'KQs'
  ]),
  'HJ': new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77',
    'AKs', 'AQs', 'AJs',
    'AKo', 'AQo',
    'KQs', 'KQo'
  ]),
  'CO': new Set([
    'AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', '66', '55',
    'AKs', 'AQs', 'AJs', 'ATs',
    'AKo', 'AQo', 'AJo',
    'KQs', 'KJs', 'KTs', 'KQo',
    'QJs', 'JTs'
  ]),
  'BTN': new Set([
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
  'SB': new Set([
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
  'BB': new Set([])
};

// Check if a hand should be opened from a given position at 50bb
export const shouldOpen = (hand: Hand): boolean => {
  const notation = getHandNotation(hand);
  return openingRanges50bb[hand.position].has(notation);
};

// Check if a hand should be shoved from a given position at 15bb
export const shouldShove = (hand: Hand): boolean => {
  const notation = getHandNotation(hand);
  return shoveRanges15bb[hand.position].has(notation);
};

// Position descriptions
export const positionDescriptions: Record<Position, string> = {
  'UTG': 'Under the Gun',
  'HJ': 'Hijack',
  'CO': 'Cutoff',
  'BTN': 'Button',
  'SB': 'Small Blind',
  'BB': 'Big Blind'
};
