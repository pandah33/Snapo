#!/usr/bin/env node
/**
 * Parse POSTFLOP_BB_VS_BTN_500_DRILLS.md and convert to TypeScript
 *
 * Run with: node scripts/parse-postflop-bb-drills.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INPUT_FILE = path.join(__dirname, '../docs/poker/POSTFLOP_BB_VS_BTN_500_DRILLS.md');
const OUTPUT_FILE = path.join(__dirname, '../src/lib/postflopBBDrillsData.ts');

// Map action strings to PostflopActionBB types
const ACTION_MAP = {
  'CHECK-CALL': 'check-call',
  'CHECK-RAISE': 'check-raise',
  'CHECK-FOLD': 'check-fold',
};

// Board type descriptions for situation prompts (BB perspective)
const BOARD_TYPE_PROMPTS = {
  'E': 'BTN c-bets on a high, dry board. Choose your response.',
  'F': 'BTN c-bets on a low, disconnected board. Choose your response.',
  'G': 'BTN c-bets on a medium, connected board. Choose your response.',
  'H': 'BTN c-bets on a paired board. Choose your response.',
};

function parseCard(cardStr) {
  return cardStr.trim();
}

function parseBoard(boardStr) {
  return boardStr.trim().split(/\s+/).map(parseCard);
}

function parseHand(handStr) {
  return handStr.trim().split(/\s+/).map(parseCard);
}

function extractStack(stackStr) {
  const match = stackStr.match(/(\d+)bb/);
  return match ? parseInt(match[1], 10) : 35;
}

function parseDrill(drillBlock, boardType) {
  const lines = drillBlock.split('\n').filter(line => line.trim());

  // Find drill ID (E-H prefix)
  const idMatch = drillBlock.match(/####\s+DRILL\s+([E-H]\d+)/);
  if (!idMatch) return null;

  const drillId = idMatch[1].toLowerCase();

  // Parse first data line: **Board:** ... | **Hand:** ... | **Stack:** ...
  const dataLine = lines.find(l => l.includes('**Board:**'));
  if (!dataLine) return null;

  const boardMatch = dataLine.match(/\*\*Board:\*\*\s+([^|]+)/);
  const handMatch = dataLine.match(/\*\*Hand:\*\*\s+([^|]+)/);
  const stackMatch = dataLine.match(/\*\*Stack:\*\*\s+([^|]+)/);

  if (!boardMatch || !handMatch || !stackMatch) return null;

  const boardCards = parseBoard(boardMatch[1]);
  const heroCards = parseHand(handMatch[1]);
  const stackBb = extractStack(stackMatch[1]);

  // Parse action line
  const actionLine = lines.find(l => l.includes('**Action:**'));
  if (!actionLine) return null;

  const actionMatch = actionLine.match(/\*\*Action:\*\*\s+(.+)/);
  if (!actionMatch) return null;

  const actionStr = actionMatch[1].trim();
  const correctAction = ACTION_MAP[actionStr];
  if (!correctAction) {
    console.warn(`Unknown action: ${actionStr} in drill ${drillId}`);
    return null;
  }

  // Parse explanation (line after action, before **Rule:**)
  const actionIdx = lines.findIndex(l => l.includes('**Action:**'));
  let explanation = '';
  let rule = '';

  for (let i = actionIdx + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('**Rule:')) {
      const ruleMatch = line.match(/\*\*Rule:\s*(.+?)\*?\*?$/);
      rule = ruleMatch ? ruleMatch[1].replace(/\*+$/, '').trim() : '';
      break;
    } else if (line && !line.startsWith('---') && !line.startsWith('####')) {
      explanation = line;
    }
  }

  // Build situation prompt based on board type
  const situationPrompt = BOARD_TYPE_PROMPTS[boardType] || 'BTN c-bets. Choose your response.';

  return {
    id: `drill-${drillId}`,
    heroPos: 'BB',
    villainPos: 'BTN',
    stackBb,
    potType: 'Single-raised pot',
    street: 'Flop',
    heroCards,
    boardCards,
    situationPrompt,
    correctAction,
    explanation: explanation || `${actionStr} is the correct play here.`,
    rule: rule || `Default action for this board texture.`,
  };
}

function main() {
  console.log('Parsing BB vs BTN postflop drills...');

  const content = fs.readFileSync(INPUT_FILE, 'utf-8');

  // Split by drill headers (E-H prefix)
  const drillPattern = /####\s+DRILL\s+[E-H]\d+/g;
  const drillMatches = [...content.matchAll(drillPattern)];

  const drills = [];

  for (let i = 0; i < drillMatches.length; i++) {
    const match = drillMatches[i];
    const startIdx = match.index;
    const endIdx = i + 1 < drillMatches.length ? drillMatches[i + 1].index : content.length;

    const drillBlock = content.substring(startIdx, endIdx);

    // Determine board type from drill ID
    const idMatch = drillBlock.match(/DRILL\s+([E-H])\d+/);
    const boardType = idMatch ? idMatch[1] : 'E';

    const drill = parseDrill(drillBlock, boardType);
    if (drill) {
      drills.push(drill);
    }
  }

  console.log(`Parsed ${drills.length} drills`);

  // Generate TypeScript file
  const tsContent = `/**
 * Postflop BB vs BTN Drill Data - 500 Scenarios
 * Auto-generated from POSTFLOP_BB_VS_BTN_500_DRILLS.md
 *
 * DO NOT EDIT MANUALLY - regenerate with: node scripts/parse-postflop-bb-drills.js
 */

import type { PostflopDrill } from './postflopDrills';

/**
 * All 500 BB vs BTN postflop drill scenarios
 */
export const POSTFLOP_BB_DRILLS_500: PostflopDrill[] = ${JSON.stringify(drills, null, 2)};

/**
 * Get drills count
 */
export const BB_DRILLS_COUNT = ${drills.length};

/**
 * Get drills by board type
 */
export function getDrillsByBoardType(type: 'E' | 'F' | 'G' | 'H'): PostflopDrill[] {
  const prefix = \`drill-\${type.toLowerCase()}\`;
  return POSTFLOP_BB_DRILLS_500.filter(d => d.id.startsWith(prefix));
}
`;

  fs.writeFileSync(OUTPUT_FILE, tsContent);
  console.log(`Written to ${OUTPUT_FILE}`);

  // Summary by board type
  const byType = {};
  drills.forEach(d => {
    const type = d.id.charAt(6).toUpperCase();
    byType[type] = (byType[type] || 0) + 1;
  });
  console.log('Drills by board type:', byType);

  // Summary by action
  const byAction = {};
  drills.forEach(d => {
    byAction[d.correctAction] = (byAction[d.correctAction] || 0) + 1;
  });
  console.log('Drills by action:', byAction);
}

main();
