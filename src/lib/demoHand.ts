import type { ServerSpot, ValidateResult } from '@/lib/serverApi';

/**
 * Hardcoded demo hand for the onboarding flow.
 * AJo in CO at 50bb, OPEN spot — clear "Open" is correct.
 * No server call needed; validation is done client-side.
 */
export const DEMO_SPOT: ServerSpot = {
  id: 'demo-hand-001',
  spotType: 'OPEN',
  handNotation: 'AJo',
  heroPos: 'CO',
  villainPos: null,
  stackBb: 50,
  cards: { card1: 'Ah', card2: 'Jc' },
};

/** Client-side validation results for the demo hand, keyed by user action. */
export const DEMO_VALIDATION: Record<string, ValidateResult> = {
  open: {
    isCorrect: true,
    correctAction: 'open',
    userAction: 'open',
    spotType: 'OPEN',
    handNotation: 'AJo',
    explanation: 'AJo is a strong hand in the Cutoff. With only BTN/SB/BB left to act, this is a clear open.',
    detailedExplanation: {
      decision: 'Ace-Jack offsuit has great raw equity and playability. In the Cutoff with only 3 players behind you, this hand is well above the opening threshold.',
      boundary: 'The Cutoff opening range at 50bb includes most Ace-x hands down to about A5o. AJo is comfortably within range.',
      variations: 'If someone had already opened before you, AJo becomes a call or 3-bet depending on their position. As first to act in CO, opening is automatic.',
    },
  },
  fold: {
    isCorrect: false,
    correctAction: 'open',
    userAction: 'fold',
    spotType: 'OPEN',
    handNotation: 'AJo',
    explanation: 'Folding AJo in the Cutoff is too tight. This hand has strong equity and should be opened.',
    detailedExplanation: {
      decision: 'Ace-Jack offsuit has great raw equity and playability. In the Cutoff with only 3 players behind you, this hand is well above the opening threshold.',
      boundary: 'The Cutoff opening range at 50bb includes most Ace-x hands down to about A5o. AJo is comfortably within range.',
      variations: 'AJo would only be a fold from early positions like UTG in very tight games. In CO, it is always an open.',
    },
  },
};
