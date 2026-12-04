// Spot type definitions for different exercise types
import { Hand, Position, getHandNotation, shouldOpen, shouldShove } from './pokerRanges';
import { DefenseAction, getDefenseAction, getDefenseExplanation, threeBetSizing, HeroPosition, VillainPosition } from './defenseRanges';

export type SpotType = 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN';
export type OpenAction = 'open' | 'fold' | 'shove';
export type AnyAction = OpenAction | DefenseAction;

export interface OpenSpot {
  type: 'OPEN';
  hand: Hand;
  stackBb: 50;
}

export interface ShoveSpot {
  type: 'SHOVE';
  hand: Hand;
  stackBb: 15;
}

export interface DefendSpot {
  type: 'DEFEND_VS_OPEN';
  hand: Hand;
  heroPos: 'SB';
  villainPos: 'BTN';
  villainOpenSize: number; // in bb
  stackBb: number;
}

export type Spot = OpenSpot | ShoveSpot | DefendSpot;

// Get correct action for any spot
export const getCorrectAction = (spot: Spot): AnyAction => {
  if (spot.type === 'OPEN') {
    return shouldOpen(spot.hand) ? 'open' : 'fold';
  } else if (spot.type === 'SHOVE') {
    return shouldShove(spot.hand) ? 'shove' : 'fold';
  } else {
    const notation = getHandNotation(spot.hand);
    return getDefenseAction(notation, spot.heroPos as HeroPosition, spot.villainPos as VillainPosition, spot.stackBb);
  }
};

// Check if user's action is correct
export const isActionCorrect = (spot: Spot, userAction: AnyAction): boolean => {
  return userAction === getCorrectAction(spot);
};

// Get explanation for any spot
export const getSpotExplanation = (
  spot: Spot,
  isCorrect: boolean,
  userChoice: AnyAction
): string => {
  const notation = getHandNotation(spot.hand);
  
  if (spot.type === 'OPEN') {
    const shouldOpenHand = shouldOpen(spot.hand);
    if (isCorrect) {
      if (shouldOpenHand) {
        return `Correct! ${notation} is in your ${spot.hand.position} opening range at ${spot.stackBb}bb.`;
      } else {
        return `Correct! ${notation} is too weak to open from ${spot.hand.position} at ${spot.stackBb}bb.`;
      }
    } else {
      if (shouldOpenHand) {
        return `${notation} should be opened from ${spot.hand.position}. It's a profitable open at ${spot.stackBb}bb.`;
      } else {
        return `${notation} is not in the standard opening range from ${spot.hand.position} at ${spot.stackBb}bb.`;
      }
    }
  } else if (spot.type === 'SHOVE') {
    const shouldShoveHand = shouldShove(spot.hand);
    if (isCorrect) {
      if (shouldShoveHand) {
        return `Correct! ${notation} is a profitable shove from ${spot.hand.position} at ${spot.stackBb}bb.`;
      } else {
        return `Correct! ${notation} is too weak to shove from ${spot.hand.position} at ${spot.stackBb}bb.`;
      }
    } else {
      if (shouldShoveHand) {
        return `${notation} should be shoved from ${spot.hand.position}. At 15bb you can't afford to open/fold.`;
      } else {
        return `${notation} is not in the shove range from ${spot.hand.position} at ${spot.stackBb}bb.`;
      }
    }
  } else {
    const correctAction = getCorrectAction(spot) as DefenseAction;
    return getDefenseExplanation(notation, isCorrect, userChoice as DefenseAction, correctAction, spot.heroPos as HeroPosition, spot.villainPos as VillainPosition);
  }
};

// Get 3-bet sizing recommendation for defense spots
export const getThreeBetSizing = (stackBb: number): string => {
  return threeBetSizing[stackBb] || threeBetSizing[50];
};

// Format action for display
export const formatAction = (action: AnyAction): string => {
  const actionLabels: Record<AnyAction, string> = {
    'open': 'Open',
    'fold': 'Fold',
    'shove': 'Shove',
    'call': 'Call',
    '3bet': '3-Bet',
  };
  return actionLabels[action] || action;
};
