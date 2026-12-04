// Learn page content data structure
// Comprehensive SNAPO preflop ranges for €5-10 MTT 6-max tournaments
// Philosophy: Tighter than GTO, value-heavy, no mixing, simple cutoffs

// Position-based navigation (new structure)
export type PositionId = 'utg' | 'hj' | 'co' | 'btn' | 'sb' | 'bb';
export type PhaseId = 'preflop' | 'postflop';

// Legacy category type (for backward compatibility during transition)
export type LearnCategory =
  | 'open-ranges'
  | 'shove-ranges'
  | 'three-bet'
  | 'call-vs-open'
  | 'bb-defense'
  | 'quick-rules';

export type StackDepth = 50 | 25 | 15;

// ============================================
// OPEN RANGES (50bb and 25bb)
// ============================================

export interface OpenRangeData {
  pocketPairs: string;
  axSuited: string;
  axOffsuit: string;
  kxSuited: string;
  broadwaySuited: string;
  broadwayOffsuit: string;
  suitedConnectors: string;
  suitedGappers?: string;
}

export interface OpenRangePosition {
  id: string;
  position: string;
  label: string;
  ranges: {
    stack50bb: OpenRangeData;
    stack25bb: OpenRangeData;
  };
  keyPrinciple: string;
}

export const openRangesContent: OpenRangePosition[] = [
  {
    id: 'open-utg',
    position: 'UTG',
    label: 'UTG (Under the Gun)',
    ranges: {
      stack50bb: {
        pocketPairs: '22+',
        axSuited: 'A2s-A5s, AJs+',
        axOffsuit: 'AQo+',
        kxSuited: '—',
        broadwaySuited: 'KQs',
        broadwayOffsuit: '—',
        suitedConnectors: '—',
      },
      stack25bb: {
        pocketPairs: '88+',
        axSuited: 'AQs+',
        axOffsuit: 'AQo+',
        kxSuited: '—',
        broadwaySuited: 'KQs',
        broadwayOffsuit: '—',
        suitedConnectors: '—',
      },
    },
    keyPrinciple: 'UTG is the tightest position. Play only premium hands. 5 players left to act means high risk of running into strength.',
  },
  {
    id: 'open-hj',
    position: 'HJ',
    label: 'HJ (Hijack)',
    ranges: {
      stack50bb: {
        pocketPairs: '22+',
        axSuited: 'A2s-A5s, ATs+',
        axOffsuit: 'ATo+',
        kxSuited: '—',
        broadwaySuited: 'KQs, QJs, JTs',
        broadwayOffsuit: 'KQo',
        suitedConnectors: '—',
      },
      stack25bb: {
        pocketPairs: '77+',
        axSuited: 'AJs+',
        axOffsuit: 'ATo+',
        kxSuited: '—',
        broadwaySuited: 'KQs, QJs, JTs',
        broadwayOffsuit: 'KQo',
        suitedConnectors: '—',
      },
    },
    keyPrinciple: 'HJ can widen slightly but still needs strong hands. 4 players left to act — respect position.',
  },
  {
    id: 'open-co',
    position: 'CO',
    label: 'CO (Cutoff)',
    ranges: {
      stack50bb: {
        pocketPairs: '22+',
        axSuited: 'A2s+',
        axOffsuit: 'A8o+',
        kxSuited: 'K9s+',
        broadwaySuited: 'KTs+, QTs+, JTs',
        broadwayOffsuit: 'KJo+',
        suitedConnectors: 'T9s, 98s, 87s, 76s',
      },
      stack25bb: {
        pocketPairs: '66+',
        axSuited: 'ATs+',
        axOffsuit: 'A8o+',
        kxSuited: 'K9s+',
        broadwaySuited: 'KTs+, QTs+, JTs',
        broadwayOffsuit: 'KJo+',
        suitedConnectors: '87s+',
      },
    },
    keyPrinciple: 'CO starts to open more suited connectors and medium pairs. Only 3 players behind — steal more.',
  },
  {
    id: 'open-btn',
    position: 'BTN',
    label: 'BTN (Button)',
    ranges: {
      stack50bb: {
        pocketPairs: '22+',
        axSuited: 'A2s+',
        axOffsuit: 'A2o+',
        kxSuited: 'K2s+',
        broadwaySuited: 'Q6s+, J7s+',
        broadwayOffsuit: 'KTo+, QTo+, JTo',
        suitedConnectors: '65s+',
        suitedGappers: '97s+',
      },
      stack25bb: {
        pocketPairs: '22+',
        axSuited: 'A2s+',
        axOffsuit: 'A2o+',
        kxSuited: 'K2s+',
        broadwaySuited: 'Q6s+, J7s+',
        broadwayOffsuit: 'KTo+, QTo+, JTo',
        suitedConnectors: '65s+',
        suitedGappers: '97s+',
      },
    },
    keyPrinciple: 'BTN is the most profitable position. Open wide and use position advantage postflop.',
  },
  {
    id: 'open-sb',
    position: 'SB',
    label: 'SB (Small Blind)',
    ranges: {
      stack50bb: {
        pocketPairs: '22+',
        axSuited: 'A2s+',
        axOffsuit: 'A9o+',
        kxSuited: 'K8s+',
        broadwaySuited: 'Q9s+, JTs',
        broadwayOffsuit: 'KQo',
        suitedConnectors: '76s+',
        suitedGappers: 'J9s',
      },
      stack25bb: {
        pocketPairs: '22+',
        axSuited: 'A2s+',
        axOffsuit: 'A9o+',
        kxSuited: 'K8s+',
        broadwaySuited: 'Q9s+, JTs',
        broadwayOffsuit: 'KQo',
        suitedConnectors: '87s+',
        suitedGappers: 'J9s',
      },
    },
    keyPrinciple: 'SB is tricky — you\'ll always be out of position postflop. Open wide but avoid fancy plays.',
  },
];

// ============================================
// 15bb SHOVE RANGES
// ============================================

export interface ShoveRangeData {
  pocketPairs: string;
  axSuited: string;
  axOffsuit: string;
  kxSuited: string;
  kxOffsuit: string;
  broadwaySuited: string;
  broadwayOffsuit: string;
  suitedConnectors: string;
}

export interface ShoveRangePosition {
  id: string;
  position: string;
  label: string;
  range: ShoveRangeData;
  keyPrinciple: string;
}

export const shoveRangesContent: ShoveRangePosition[] = [
  {
    id: 'shove-utg',
    position: 'UTG',
    label: 'UTG (Under the Gun)',
    range: {
      pocketPairs: '88+',
      axSuited: 'AQs+',
      axOffsuit: 'AKo',
      kxSuited: '—',
      kxOffsuit: '—',
      broadwaySuited: 'KQs',
      broadwayOffsuit: '—',
      suitedConnectors: '—',
    },
    keyPrinciple: 'At 15bb UTG, shove only the strongest hands. You need to get through 5 players.',
  },
  {
    id: 'shove-hj',
    position: 'HJ',
    label: 'HJ (Hijack)',
    range: {
      pocketPairs: '77+',
      axSuited: 'AJs+',
      axOffsuit: 'AQo+',
      kxSuited: '—',
      kxOffsuit: '—',
      broadwaySuited: 'KQs',
      broadwayOffsuit: 'KQo',
      suitedConnectors: '—',
    },
    keyPrinciple: 'HJ 15bb shove range widens slightly. Medium pairs and strong aces.',
  },
  {
    id: 'shove-co',
    position: 'CO',
    label: 'CO (Cutoff)',
    range: {
      pocketPairs: '55+',
      axSuited: 'ATs+',
      axOffsuit: 'AJo+',
      kxSuited: 'KTs+',
      kxOffsuit: '—',
      broadwaySuited: 'QJs, JTs',
      broadwayOffsuit: 'KQo',
      suitedConnectors: '—',
    },
    keyPrinciple: 'CO can shove wider at 15bb. Small pairs and suited broadway become profitable.',
  },
  {
    id: 'shove-btn',
    position: 'BTN',
    label: 'BTN (Button)',
    range: {
      pocketPairs: '22+',
      axSuited: 'A2s+',
      axOffsuit: 'A9o+',
      kxSuited: 'K8s+',
      kxOffsuit: 'KTo+',
      broadwaySuited: 'QJs, QTs, JTs',
      broadwayOffsuit: 'KJo+, QJo',
      suitedConnectors: '87s+',
    },
    keyPrinciple: 'BTN 15bb shove is wide. Only blinds to get through — attack aggressively.',
  },
  {
    id: 'shove-sb',
    position: 'SB',
    label: 'SB (Small Blind)',
    range: {
      pocketPairs: '22+',
      axSuited: 'A2s+',
      axOffsuit: 'A8o+',
      kxSuited: 'K2s+',
      kxOffsuit: 'K9o+',
      broadwaySuited: 'QJs, QTs, JTs',
      broadwayOffsuit: 'KTo+, QTo+, JTo',
      suitedConnectors: '76s+',
    },
    keyPrinciple: 'SB vs BB at 15bb: shove or fold. Almost never limp or min-raise.',
  },
];

// ============================================
// 3BET RANGES
// ============================================

export interface ThreeBetSpot {
  vsOpen: string;
  yourPosition: string;
  valueRange: string;
  bluffRange: string;
}

export interface ThreeBetData {
  stack50bb: ThreeBetSpot[];
  stack25bb: ThreeBetSpot[];
}

export const threeBetContent: ThreeBetData = {
  stack50bb: [
    { vsOpen: 'UTG', yourPosition: 'HJ/CO/BTN/SB/BB', valueRange: 'JJ+, AKs, AKo', bluffRange: '—' },
    { vsOpen: 'HJ', yourPosition: 'CO/BTN', valueRange: 'TT+, AKs, AKo, AQs', bluffRange: 'A5s-A2s' },
    { vsOpen: 'HJ', yourPosition: 'SB/BB', valueRange: 'TT+, AKs, AKo, AQs', bluffRange: 'A5s-A4s' },
    { vsOpen: 'CO', yourPosition: 'BTN', valueRange: 'TT+, AKs, AKo, AQs, AQo, AJs, KQs, KTs, QTs, JTs', bluffRange: 'A5s-A2s' },
    { vsOpen: 'CO', yourPosition: 'SB', valueRange: 'TT+, AKs, AKo, AQs, AQo, AJs', bluffRange: 'A5s-A4s' },
    { vsOpen: 'CO', yourPosition: 'BB', valueRange: 'TT+, AKs, AKo, AQs, AQo, AJs', bluffRange: 'A5s-A4s' },
    { vsOpen: 'BTN', yourPosition: 'SB/BB', valueRange: 'TT+, AKs, AKo, AQs, AQo, AJs, KQs', bluffRange: 'A5s-A2s' },
    { vsOpen: 'SB', yourPosition: 'BB', valueRange: '99+, AKs, AKo, AQs, AQo, AJs, KQs', bluffRange: 'A5s-A2s' },
  ],
  stack25bb: [
    { vsOpen: 'UTG', yourPosition: 'HJ/CO/BTN/SB/BB', valueRange: 'JJ+, AKs, AKo', bluffRange: '—' },
    { vsOpen: 'HJ', yourPosition: 'CO/BTN', valueRange: 'JJ+, AKs, AKo, AQs', bluffRange: '—' },
    { vsOpen: 'HJ', yourPosition: 'SB/BB', valueRange: 'JJ+, AKs, AKo, AQs', bluffRange: '—' },
    { vsOpen: 'CO', yourPosition: 'BTN/SB/BB', valueRange: 'TT+, AKs, AKo, AQs, AQo', bluffRange: '—' },
    { vsOpen: 'BTN', yourPosition: 'SB/BB', valueRange: 'TT+, AKs, AKo, AQs, AJs', bluffRange: '—' },
    { vsOpen: 'SB', yourPosition: 'BB', valueRange: 'TT+, AKs, AKo, AQs, AJs', bluffRange: '—' },
  ],
};

// ============================================
// CALL vs OPEN (Non-BB Positions)
// ============================================

export interface CallVsOpenSpot {
  yourPosition: string;
  vsOpen: string;
  pocketPairs: string;
  broadwaySuited: string;
  suitedConnectors: string;
  suitedAx: string;
  offsuit: string;
}

export interface CallVsOpenData {
  stack50bb: CallVsOpenSpot[];
  stack25bb: CallVsOpenSpot[];
}

export const callVsOpenContent: CallVsOpenData = {
  stack50bb: [
    { yourPosition: 'HJ', vsOpen: 'UTG', pocketPairs: '77-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'CO', vsOpen: 'UTG', pocketPairs: '66-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'CO', vsOpen: 'HJ', pocketPairs: '66-TT', broadwaySuited: 'KQs, QJs', suitedConnectors: 'JTs', suitedAx: 'AJs', offsuit: 'AQo' },
    { yourPosition: 'BTN', vsOpen: 'UTG', pocketPairs: '55-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'BTN', vsOpen: 'HJ', pocketPairs: '55-TT', broadwaySuited: 'KQs, QJs', suitedConnectors: 'JTs, T9s', suitedAx: 'AJs', offsuit: 'AQo' },
    { yourPosition: 'BTN', vsOpen: 'CO', pocketPairs: '44-99', broadwaySuited: 'KQs, QJs, JTs', suitedConnectors: 'T9s, 98s', suitedAx: 'ATs', offsuit: 'AQo' },
    { yourPosition: 'SB', vsOpen: 'UTG', pocketPairs: '77-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'SB', vsOpen: 'HJ', pocketPairs: '66-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AJs', offsuit: 'AQo' },
    { yourPosition: 'SB', vsOpen: 'CO', pocketPairs: '66-99', broadwaySuited: 'KQs', suitedConnectors: 'JTs', suitedAx: 'AJs', offsuit: '—' },
    { yourPosition: 'SB', vsOpen: 'BTN', pocketPairs: '66-99', broadwaySuited: 'KQs', suitedConnectors: 'JTs, T9s', suitedAx: 'AJs', offsuit: '—' },
  ],
  stack25bb: [
    { yourPosition: 'HJ', vsOpen: 'UTG', pocketPairs: '77-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'CO', vsOpen: 'UTG', pocketPairs: '66-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'CO', vsOpen: 'HJ', pocketPairs: '66-TT', broadwaySuited: 'KQs, QJs', suitedConnectors: 'JTs', suitedAx: 'AJs', offsuit: 'AQo' },
    { yourPosition: 'BTN', vsOpen: 'UTG', pocketPairs: '55-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'BTN', vsOpen: 'HJ', pocketPairs: '55-TT', broadwaySuited: 'KQs, QJs', suitedConnectors: 'JTs, T9s', suitedAx: 'AJs', offsuit: 'AQo' },
    { yourPosition: 'BTN', vsOpen: 'CO', pocketPairs: '44-99', broadwaySuited: 'KQs, QJs, JTs', suitedConnectors: 'T9s, 98s', suitedAx: 'ATs', offsuit: 'AQo' },
    { yourPosition: 'SB', vsOpen: 'UTG', pocketPairs: '77-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AQs, AJs', offsuit: '—' },
    { yourPosition: 'SB', vsOpen: 'HJ', pocketPairs: '66-TT', broadwaySuited: 'KQs', suitedConnectors: '—', suitedAx: 'AJs', offsuit: 'AQo' },
    { yourPosition: 'SB', vsOpen: 'CO', pocketPairs: '66-99', broadwaySuited: 'KQs', suitedConnectors: 'JTs', suitedAx: 'AJs', offsuit: '—' },
    { yourPosition: 'SB', vsOpen: 'BTN', pocketPairs: '66-99', broadwaySuited: 'KQs', suitedConnectors: 'JTs, T9s', suitedAx: 'AJs', offsuit: '—' },
  ],
};

// ============================================
// BB DEFENSE (Call vs Open from BB)
// ============================================

export interface BBDefenseSpot {
  vsOpen: string;
  pocketPairs: string;
  broadwaySuited: string;
  broadwayOffsuit: string;
  suitedConnectors: string;
  suitedGappers: string;
  suitedAx: string;
  offsuitAx: string;
}

export interface BBDefenseData {
  stack50bb: BBDefenseSpot[];
  stack25bb: BBDefenseSpot[];
}

export const bbDefenseContent: BBDefenseData = {
  stack50bb: [
    { vsOpen: 'UTG', pocketPairs: '22-TT', broadwaySuited: 'KQs, QJs, JTs', broadwayOffsuit: '—', suitedConnectors: '—', suitedGappers: '—', suitedAx: 'AQs, AJs', offsuitAx: '—' },
    { vsOpen: 'HJ', pocketPairs: '22-TT', broadwaySuited: 'KQs, QJs, JTs', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s', suitedGappers: '—', suitedAx: 'AJs, ATs', offsuitAx: 'AQo' },
    { vsOpen: 'CO', pocketPairs: '22-99', broadwaySuited: 'KQs, QJs, JTs', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s, 87s', suitedGappers: '—', suitedAx: 'AJs, ATs, A9s', offsuitAx: '—' },
    { vsOpen: 'BTN', pocketPairs: '22-99', broadwaySuited: 'KQs, QJs, JTs, Q9s', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s, 87s, 76s, 65s', suitedGappers: 'J9s, 97s, 86s, 75s', suitedAx: 'ATs, A9s', offsuitAx: 'AJo, ATo' },
    { vsOpen: 'SB', pocketPairs: '22-99', broadwaySuited: 'KQs, QJs, JTs, Q9s', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s, 87s, 76s, 65s', suitedGappers: 'J9s, 97s, 86s, 75s', suitedAx: 'ATs, A9s', offsuitAx: 'AJo, ATo' },
  ],
  stack25bb: [
    { vsOpen: 'UTG', pocketPairs: '22-TT', broadwaySuited: 'KQs, QJs, JTs', broadwayOffsuit: '—', suitedConnectors: '—', suitedGappers: '—', suitedAx: 'AQs, AJs', offsuitAx: '—' },
    { vsOpen: 'HJ', pocketPairs: '22-TT', broadwaySuited: 'KQs, QJs, JTs', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s', suitedGappers: '—', suitedAx: 'AJs, ATs', offsuitAx: 'AQo' },
    { vsOpen: 'CO', pocketPairs: '22-99', broadwaySuited: 'KQs, QJs, JTs', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s, 87s', suitedGappers: '—', suitedAx: 'AJs, ATs, A9s', offsuitAx: '—' },
    { vsOpen: 'BTN', pocketPairs: '22-99', broadwaySuited: 'KQs, QJs, JTs, Q9s', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s, 87s, 76s, 65s', suitedGappers: 'J9s, 97s, 86s, 75s', suitedAx: 'ATs, A9s', offsuitAx: 'AJo, ATo' },
    { vsOpen: 'SB', pocketPairs: '22-99', broadwaySuited: 'KQs, QJs, JTs, Q9s', broadwayOffsuit: 'KQo', suitedConnectors: 'T9s, 98s, 87s, 76s, 65s', suitedGappers: 'J9s, 97s, 86s, 75s', suitedAx: 'ATs, A9s', offsuitAx: 'AJo, ATo' },
  ],
};

// ============================================
// QUICK RULES (Decision Trees & Thresholds)
// ============================================

export interface DecisionTreeRule {
  hand: string;
  rules: { condition: string; action: string }[];
}

export interface ThresholdTable {
  title: string;
  headers: string[];
  rows: { position: string; values: string[] }[];
}

export interface QuickRulesData {
  decisionTrees: DecisionTreeRule[];
  thresholds: ThresholdTable[];
}

export const quickRulesContent: QuickRulesData = {
  decisionTrees: [
    {
      hand: 'TT',
      rules: [
        { condition: 'vs UTG/HJ', action: 'CALL' },
        { condition: 'vs CO/BTN/SB', action: '3BET' },
      ],
    },
    {
      hand: 'AQs',
      rules: [
        { condition: 'vs UTG', action: 'CALL (all positions)' },
        { condition: 'vs HJ', action: '3BET from CO/BTN, CALL from HJ' },
        { condition: 'vs CO/BTN/SB', action: '3BET' },
      ],
    },
    {
      hand: 'AJs',
      rules: [
        { condition: 'vs UTG/HJ', action: 'CALL' },
        { condition: 'vs CO/BTN/SB', action: '3BET (25bb and 50bb)' },
      ],
    },
    {
      hand: 'KJs',
      rules: [
        { condition: 'CO vs HJ 50bb', action: 'CALL (fold at 25bb)' },
        { condition: 'SB vs CO/BTN', action: 'CALL (both 50bb and 25bb)' },
        { condition: 'Otherwise', action: 'FOLD' },
      ],
    },
    {
      hand: 'ATs (BB)',
      rules: [
        { condition: 'vs UTG', action: 'FOLD (both stacks)' },
        { condition: 'vs HJ', action: 'CALL at 50bb, FOLD at 25bb' },
        { condition: 'vs CO/BTN/SB', action: 'CALL (both stacks)' },
      ],
    },
  ],
  thresholds: [
    {
      title: 'Pocket Pair Thresholds by Position',
      headers: ['Position', '50bb OPEN', '25bb OPEN', '15bb SHOVE'],
      rows: [
        { position: 'UTG', values: ['22+', '88+', '88+'] },
        { position: 'HJ', values: ['22+', '77+', '77+'] },
        { position: 'CO', values: ['22+', '66+', '55+'] },
        { position: 'BTN', values: ['22+', '22+', '22+'] },
        { position: 'SB', values: ['22+', '22+', '22+'] },
      ],
    },
    {
      title: 'Ax Suited Thresholds by Position',
      headers: ['Position', '50bb OPEN', '25bb OPEN', '15bb SHOVE'],
      rows: [
        { position: 'UTG', values: ['AJs+', 'AQs+', 'AQs+'] },
        { position: 'HJ', values: ['ATs+', 'AJs+', 'AJs+'] },
        { position: 'CO', values: ['A9s+', 'ATs+', 'ATs+'] },
        { position: 'BTN', values: ['A2s+', 'A2s+', 'A2s+'] },
        { position: 'SB', values: ['A2s+', 'A2s+', 'A2s+'] },
      ],
    },
  ],
};

// ============================================
// FACING 3-BET (vs 3-BET)
// ============================================

export interface Facing3BetSpot {
  weOpened: string;
  threeBettor: string;
  fourBet: string;
  call: string;
  fold: string;
}

export interface Facing3BetShoveSpot {
  weOpened: string;
  vsThreeBet: string;
  jam: string;
  fold: string;
}

export const facing3BetContent = {
  stack50bbIP: [
    { weOpened: 'BTN', threeBettor: 'SB / BB', fourBet: 'QQ+, AKs, AKo', call: 'JJ, TT, 22-66, AQs, AJs, KQs', fold: '77-99, ATs- rest' },
    { weOpened: 'CO', threeBettor: 'SB', fourBet: 'QQ+, AKs, AKo', call: 'JJ, TT, AQs', fold: '99- AJs- rest' },
    { weOpened: 'CO', threeBettor: 'BB', fourBet: 'QQ+, AKs, AKo', call: 'JJ, TT, AQs', fold: '99- AJs- rest' },
    { weOpened: 'HJ', threeBettor: 'SB / BB', fourBet: 'QQ+, AKs, AKo', call: 'JJ', fold: 'TT- AQs- rest' },
    { weOpened: 'UTG', threeBettor: 'SB / BB', fourBet: 'QQ+, AKs, AKo', call: 'JJ', fold: 'TT- AQs- rest' },
  ] as Facing3BetSpot[],
  stack50bbOOP: [
    { weOpened: 'CO', threeBettor: 'BTN', fourBet: 'QQ+, AKs, AKo', call: 'JJ, AQs', fold: 'TT- AJs- rest' },
    { weOpened: 'HJ', threeBettor: 'CO / BTN', fourBet: 'QQ+, AKs, AKo', call: 'JJ', fold: 'TT- AQs- rest' },
    { weOpened: 'UTG', threeBettor: 'HJ/CO/BTN', fourBet: 'QQ+, AKs, AKo', call: 'JJ', fold: 'TT- rest' },
  ] as Facing3BetSpot[],
  stack25bb: [
    { weOpened: 'BTN / CO', vsThreeBet: 'any', jam: 'JJ+, AKs, AKo', fold: 'everything else' },
    { weOpened: 'HJ', vsThreeBet: 'any', jam: 'JJ+, AKs, AKo', fold: 'everything else' },
    { weOpened: 'UTG', vsThreeBet: 'any', jam: 'QQ+, AKs, AKo', fold: 'everything else' },
  ] as Facing3BetShoveSpot[],
};

// ============================================
// MENU STRUCTURE
// ============================================

export interface LearnMenuItem {
  id: LearnCategory;
  label: string;
  description: string;
  icon: 'open' | 'shove' | 'threeBet' | 'call' | 'bbDefense' | 'quickRules';
}

export const learnCategories: LearnMenuItem[] = [
  {
    id: 'open-ranges',
    label: 'Open Ranges',
    description: 'First in: 50bb and 25bb open ranges by position',
    icon: 'open',
  },
  {
    id: 'shove-ranges',
    label: '15bb Shove Ranges',
    description: 'First in: All-in shove ranges at 15bb',
    icon: 'shove',
  },
  {
    id: 'three-bet',
    label: '3-Bet Ranges',
    description: 'Value and bluff 3-bet ranges vs opens',
    icon: 'threeBet',
  },
  {
    id: 'call-vs-open',
    label: 'Call vs Open',
    description: 'Flat call ranges from non-BB positions',
    icon: 'call',
  },
  {
    id: 'bb-defense',
    label: 'BB Defense',
    description: 'Big blind calling ranges vs opens',
    icon: 'bbDefense',
  },
  {
    id: 'quick-rules',
    label: 'Quick Rules',
    description: 'Decision trees and threshold tables',
    icon: 'quickRules',
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export const getOpenRangePosition = (positionId: string): OpenRangePosition | undefined => {
  return openRangesContent.find(p => p.id === positionId);
};

export const getShoveRangePosition = (positionId: string): ShoveRangePosition | undefined => {
  return shoveRangesContent.find(p => p.id === positionId);
};

// Types used by PositionRangeCard components
export type StackRange = {
  stackBb: StackDepth;
  action: 'open' | 'shove';
  range: string;
  note?: string;
};

export interface FacingOpenSpot {
  vsPosition: string;
  action3bet: string;
  actionCall: string;
  sizing: string;
  note?: string;
}

// ============================================
// POSITION-BASED MENU STRUCTURE (New Architecture)
// ============================================

export interface PositionMenuItem {
  id: PositionId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PhaseMenuItem {
  id: PhaseId;
  label: string;
  comingSoon: boolean;
}

export const positions: PositionMenuItem[] = [
  { id: 'utg', label: 'UTG (Under the Gun)', shortLabel: 'UTG', description: 'First to act - tightest ranges' },
  { id: 'hj', label: 'HJ (Hijack)', shortLabel: 'HJ', description: 'Second to act - slightly wider' },
  { id: 'co', label: 'CO (Cutoff)', shortLabel: 'CO', description: 'Third from button - stealing position' },
  { id: 'btn', label: 'BTN (Button)', shortLabel: 'BTN', description: 'Best position - widest ranges' },
  { id: 'sb', label: 'SB (Small Blind)', shortLabel: 'SB', description: 'Out of position postflop' },
  { id: 'bb', label: 'BB (Big Blind)', shortLabel: 'BB', description: 'Defending the big blind' },
];

export const phases: PhaseMenuItem[] = [
  { id: 'preflop', label: 'Pre-flop', comingSoon: false },
  { id: 'postflop', label: 'Post-flop', comingSoon: false },
];

// ============================================
// POSTFLOP BTN vs BB CONTENT
// ============================================

export interface PostflopHandExample {
  hand: string;
  board: string;
  action: 'BET → CALL' | 'BET → FOLD' | 'CHECK';
  rule: string;
}

export interface PostflopBoardType {
  id: string;
  name: string;
  description: string;
  examples: string[];
  whoFavors: 'BTN' | 'BB' | 'Neutral';
  betStrategy: string;
  checkStrategy: string;
  hands: PostflopHandExample[];
}

export const postflopBtnVsBbContent: PostflopBoardType[] = [
  {
    id: 'low-connected',
    name: 'Low Connected Boards',
    description: 'Boards like 876, 765, 986 favor the BB who has more suited connectors and two pairs.',
    examples: ['8♦ 7♣ 6♠', '7♥ 6♦ 5♣', '9♦ 8♦ 5♠'],
    whoFavors: 'BB',
    betStrategy: 'Only bet with top two pair or better. Sets and straights bet/call.',
    checkStrategy: 'Check overpairs, draws, and air. Control the pot size.',
    hands: [
      { hand: '8♠ 7♠', board: '8♦ 7♣ 6♠', action: 'BET → CALL', rule: 'Top two+ on low connected boards = bet/call.' },
      { hand: 'T♠ 9♠', board: '8♥ 7♦ 6♣', action: 'BET → CALL', rule: 'Flopped straights = bet/call. Extract max value.' },
      { hand: '7♥ 7♠', board: '8♦ 7♣ 6♠', action: 'BET → CALL', rule: 'Sets on low connected boards = bet/call.' },
      { hand: '9♠ 9♥', board: '7♥ 6♦ 5♣', action: 'CHECK', rule: 'Overpairs on low connected boards = check to control pot.' },
      { hand: 'A♦ 6♦', board: '9♦ 8♦ 5♠', action: 'CHECK', rule: 'Even nut flush draws check on low connected boards.' },
      { hand: 'A♣ K♠', board: '9♥ 7♦ 6♣', action: 'CHECK', rule: 'Premium preflop hands can be air postflop — check and surrender.' },
    ],
  },
  {
    id: 'high-dry',
    name: 'High-card Dry Boards',
    description: 'Boards like A72, K83, Q94 rainbow favor BTN who has more high cards and can c-bet range.',
    examples: ['A♠ 7♦ 2♣', 'K♦ 8♠ 3♥', 'Q♠ 9♦ 4♠'],
    whoFavors: 'BTN',
    betStrategy: 'Bet small (25-33%) with entire range. Strong hands bet/call, weak hands bet/fold.',
    checkStrategy: 'Almost never check. Even air should bet as a bluff.',
    hands: [
      { hand: 'A♥ K♣', board: 'A♠ 7♦ 2♣', action: 'BET → CALL', rule: 'TPTK on dry Axx = bet/call.' },
      { hand: 'A♣ Q♦', board: 'A♦ 9♣ 5♠', action: 'BET → CALL', rule: 'Strong top pair on dry boards = bet/call.' },
      { hand: 'Q♥ Q♦', board: 'T♦ 8♣ 4♠', action: 'BET → CALL', rule: 'Overpairs on dry boards = bet/call.' },
      { hand: 'A♠ K♠', board: 'Q♠ 7♠ 4♦', action: 'BET → CALL', rule: 'NFD + overcards = bet/call. Combo equity justifies continuing.' },
      { hand: 'K♣ 9♠', board: 'K♦ 8♠ 3♥', action: 'BET → FOLD', rule: 'Top pair weak kicker on dry boards = bet/fold.' },
      { hand: 'A♠ 9♠', board: 'Q♠ 7♠ 4♦', action: 'BET → FOLD', rule: 'Bare NFD = fold to check-raise. Need combo equity to continue.' },
      { hand: 'K♦ J♦', board: 'A♥ 9♣ 2♦', action: 'BET → FOLD', rule: 'Backdoor draws on dry boards = bet as bluff, fold to resistance.' },
      { hand: '5♥ 5♦', board: 'K♠ 9♦ 3♣', action: 'BET → FOLD', rule: 'Small pairs on high-card dry boards = bet flop, then check/check.' },
    ],
  },
  {
    id: 'high-dynamic',
    name: 'High-card Dynamic Boards',
    description: 'Boards like QJ6, AJ8, KT9 have many draws. Both ranges connect, but BB has more two pairs.',
    examples: ['Q♠ J♦ 6♣', 'A♠ J♦ 8♠', 'K♦ T♠ 9♥'],
    whoFavors: 'Neutral',
    betStrategy: 'Bet only with sets, top two, and combo draws (NFD + pair/straight draw).',
    checkStrategy: 'Check top pair, single draws (OESD alone, flush draw alone), and air.',
    hands: [
      { hand: 'Q♥ Q♦', board: 'Q♠ J♦ 6♣', action: 'BET → CALL', rule: 'Sets on dynamic boards = bet/call, never fold.' },
      { hand: 'Q♥ J♠', board: 'Q♠ J♦ 6♣', action: 'BET → CALL', rule: 'Top two on dynamic boards = bet/call.' },
      { hand: 'K♥ T♠', board: 'K♠ J♦ 9♥', action: 'CHECK', rule: 'Top pair on dynamic boards = check to control pot.' },
      { hand: 'A♠ 8♠', board: 'Q♠ T♠ 7♦', action: 'CHECK', rule: 'Flush draws on dynamic boards = check to realize equity.' },
      { hand: 'Q♣ J♣', board: 'K♦ T♠ 8♥', action: 'CHECK', rule: 'Bare OESD on dynamic boards = check.' },
      { hand: '4♠ 4♦', board: 'Q♠ J♦ 7♣', action: 'CHECK', rule: 'Small pairs on dynamic boards = give up.' },
    ],
  },
  {
    id: 'paired',
    name: 'Paired Boards',
    description: 'Boards like 993, KK7, 662 are static. Overpairs bet, underpairs and air check.',
    examples: ['9♠ 9♦ 3♣', 'K♦ K♠ 7♣', '6♠ 6♦ 4♣'],
    whoFavors: 'BTN',
    betStrategy: 'Bet overpairs for thin value. Bet/call vs aggression.',
    checkStrategy: 'Check underpairs, ace-high, and air for showdown value.',
    hands: [
      { hand: 'A♥ A♣', board: '9♠ 9♦ 3♣', action: 'BET → CALL', rule: 'Overpairs on paired boards = bet/call.' },
      { hand: 'J♥ J♦', board: 'K♦ K♠ 7♣', action: 'CHECK', rule: 'Underpairs on paired boards = check.' },
      { hand: 'A♠ T♠', board: '8♦ 8♠ 2♣', action: 'CHECK', rule: 'Ace-high on paired boards = check for showdown value.' },
      { hand: 'K♥ Q♦', board: '6♠ 6♦ 4♣', action: 'CHECK', rule: 'Overcards on low paired boards = give up.' },
    ],
  },
];

// Core postflop philosophy rules
export const postflopCoreRules = {
  philosophy: [
    'Exploitative > theoretical',
    'Simplicity > balance',
    'Folding is winning at low stakes',
    'Aggression faced is value-heavy and underbluffed',
    'Big pots require certainty, not hope',
  ],
  facingAggression: {
    checkRaises: [
      { strength: 'One-pair hands', action: 'Fold' },
      { strength: 'Medium strength', action: 'Fold' },
      { strength: 'Strong draws (NFD + pair/overcards)', action: 'Call once' },
      { strength: 'Big value (sets, two pair+)', action: 'Continue' },
    ],
    keyRule: 'Low-stakes aggression is guilty until proven innocent. If you can\'t name their bluffs instantly, fold.',
  },
  turnRules: [
    'Bad turns (draw-completing, scary cards) → CHECK',
    'Turn bets = value only. No second barrel without improvement.',
    'If a check-raise would make you uncomfortable → don\'t bet.',
  ],
  riverRules: [
    'Bet only if clear worse hands call',
    'No thin value, no missed-draw bluffs',
    'Big river bets are underbluffed → default fold',
    'If you\'re hoping instead of knowing → check or fold',
  ],
};

// Helper to get position info
export const getPosition = (id: PositionId): PositionMenuItem | undefined => {
  return positions.find(p => p.id === id);
};

// Helper to get open range for a position
export const getOpenRangeByPosition = (positionId: PositionId): OpenRangePosition | undefined => {
  const mapping: Record<PositionId, string> = {
    utg: 'open-utg',
    hj: 'open-hj',
    co: 'open-co',
    btn: 'open-btn',
    sb: 'open-sb',
    bb: '', // BB doesn't open
  };
  return openRangesContent.find(p => p.id === mapping[positionId]);
};

// Helper to get shove range for a position
export const getShoveRangeByPosition = (positionId: PositionId): ShoveRangePosition | undefined => {
  const mapping: Record<PositionId, string> = {
    utg: 'shove-utg',
    hj: 'shove-hj',
    co: 'shove-co',
    btn: 'shove-btn',
    sb: 'shove-sb',
    bb: '', // BB doesn't shove first-in
  };
  return shoveRangesContent.find(p => p.id === mapping[positionId]);
};

// Helper to get 3-bet spots where this position is the 3-bettor
export const getThreeBetSpotsAsAggressor = (positionId: PositionId, stack: 50 | 25) => {
  const data = stack === 50 ? threeBetContent.stack50bb : threeBetContent.stack25bb;
  return data.filter(spot => {
    const yourPos = spot.yourPosition.toLowerCase();
    return yourPos.includes(positionId) || yourPos === 'all';
  });
};

// Helper to get 3-bet spots where this position is facing a 3-bet (opened and got 3-bet)
export const getThreeBetSpotsAsOpener = (positionId: PositionId, stack: 50 | 25) => {
  const data = stack === 50 ? threeBetContent.stack50bb : threeBetContent.stack25bb;
  return data.filter(spot => spot.vsOpen.toLowerCase() === positionId);
};

// Helper to get call vs open spots for a position
export const getCallVsOpenSpots = (positionId: PositionId, stack: 50 | 25) => {
  const data = stack === 50 ? callVsOpenContent.stack50bb : callVsOpenContent.stack25bb;
  return data.filter(spot => spot.yourPosition.toLowerCase() === positionId);
};

// Helper to get BB defense spots (only applicable for BB)
export const getBBDefenseSpots = (stack: 50 | 25) => {
  return stack === 50 ? bbDefenseContent.stack50bb : bbDefenseContent.stack25bb;
};
