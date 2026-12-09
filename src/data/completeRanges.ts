/**
 * Complete Poker Ranges Data
 * Source of truth for preflop ranges: completeRanges.json (4,225 spots, audited by scripts/audit-ranges.py).
 * Explanations are generated from the graded actions: node scripts/ranges/build.ts
 */

import rangesData from './completeRanges.json';

export type SpotType = 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN';

export type CardType =
  | 'POCKET_PAIR'
  | 'AX_SUITED'
  | 'AX_OFFSUIT'
  | 'BROADWAY_SUITED'
  | 'BROADWAY_OFFSUIT'
  | 'KX_SUITED'
  | 'KX_OFFSUIT'
  | 'SUITED_CONNECTOR'
  | 'SUITED_GAPPER'
  | 'SUITED_TRASH'
  | 'OFFSUIT_TRASH';

export type HeroPosition = 'UTG' | 'HJ' | 'CO' | 'BTN' | 'SB' | 'BB';
export type VillainPosition = 'UTG' | 'HJ' | 'CO' | 'BTN' | 'SB' | '';

export type CorrectAction = 'open' | 'fold' | 'shove' | 'call' | '3bet';

export type Difficulty = 1 | 2 | 3;

export interface RangeSpot {
  id: string;
  spot_type: SpotType;
  hand_notation: string;
  hero_position: HeroPosition;
  villain_position: VillainPosition;
  stack_bb: number;
  correct_action: CorrectAction;
  card_type: CardType;
  difficulty: Difficulty;
  explanation: string;
}

export const COMPLETE_RANGES: RangeSpot[] = rangesData as RangeSpot[];

export function getSpotsByType(spotType: SpotType): RangeSpot[] {
  return COMPLETE_RANGES.filter(spot => spot.spot_type === spotType);
}

export function getSpotsByPosition(heroPosition: HeroPosition): RangeSpot[] {
  return COMPLETE_RANGES.filter(spot => spot.hero_position === heroPosition);
}

export function getSpotsByDifficulty(difficulty: Difficulty): RangeSpot[] {
  return COMPLETE_RANGES.filter(spot => spot.difficulty === difficulty);
}

export function findSpot(
  handNotation: string,
  heroPosition: HeroPosition,
  spotType: SpotType,
  villainPosition?: VillainPosition
): RangeSpot | undefined {
  return COMPLETE_RANGES.find(spot =>
    spot.hand_notation === handNotation &&
    spot.hero_position === heroPosition &&
    spot.spot_type === spotType &&
    (villainPosition === undefined || spot.villain_position === villainPosition)
  );
}

export function getRandomSpot(filters?: {
  spotType?: SpotType;
  heroPosition?: HeroPosition;
  difficulty?: Difficulty;
  cardType?: CardType;
}): RangeSpot {
  let spots = [...COMPLETE_RANGES];

  if (filters?.spotType) {
    spots = spots.filter(s => s.spot_type === filters.spotType);
  }
  if (filters?.heroPosition) {
    spots = spots.filter(s => s.hero_position === filters.heroPosition);
  }
  if (filters?.difficulty) {
    spots = spots.filter(s => s.difficulty === filters.difficulty);
  }
  if (filters?.cardType) {
    spots = spots.filter(s => s.card_type === filters.cardType);
  }

  return spots[Math.floor(Math.random() * spots.length)];
}
