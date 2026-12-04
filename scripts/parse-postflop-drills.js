#!/usr/bin/env node
/**
 * Parse POSTFLOP_500_DRILLS.md and convert to TypeScript
 *
 * Run with: node scripts/parse-postflop-drills.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INPUT_FILE = path.join(__dirname, '../docs/poker/POSTFLOP_500_DRILLS.md');
const OUTPUT_FILE = path.join(__dirname, '../src/lib/postflopDrillsData.ts');

// Map action strings to PostflopAction types
const ACTION_MAP = {
  'CHECK': 'check',
  'BET → CALL': 'bet-call',
  'BET → FOLD': 'bet-fold',
};

// Board type descriptions for situation prompts
const BOARD_TYPE_PROMPTS = {
  'A': 'BB checks to you on a low, connected board. Choose your default action.',
  'B': 'BB checks to you on a dry, high-card board. Choose your default action.',
  'C': 'BB checks to you on a dynamic broadway board. Choose your default action.',
  'D': 'BB checks to you on a paired board. Choose your default action.',
};

function parseCard(cardStr) {
  // Convert card like "As" to "As", "7d" to "7d", etc.
  return cardStr.trim();
}

function parseBoard(boardStr) {
  // Parse "8d 7c 6s" into ["8d", "7c", "6s"]
  return boardStr.trim().split(/\s+/).map(parseCard);
}

function parseHand(handStr) {
  // Parse "8s 7s" into ["8s", "7s"]
  return handStr.trim().split(/\s+/).map(parseCard);
}

function extractStack(stackStr) {
  // Extract number from "35bb"
  const match = stackStr.match(/(\d+)bb/);
  return match ? parseInt(match[1], 10) : 35;
}

function parseDrill(drillBlock, boardType) {
  const lines = drillBlock.split('\n').filter(line => line.trim());

  // Find drill ID
  const idMatch = drillBlock.match(/####\s+DRILL\s+([A-Z]\d+)/);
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
  const situationPrompt = BOARD_TYPE_PROMPTS[boardType] || 'BB checks to you. Choose your default action.';

  return {
    id: `drill-${drillId}`,
    heroPos: 'BTN',
    villainPos: 'BB',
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
  console.log('Parsing postflop drills...');

  const content = fs.readFileSync(INPUT_FILE, 'utf-8');

  // Split by drill headers
  const drillPattern = /####\s+DRILL\s+[A-Z]\d+/g;
  const drillMatches = [...content.matchAll(drillPattern)];

  const drills = [];

  for (let i = 0; i < drillMatches.length; i++) {
    const match = drillMatches[i];
    const startIdx = match.index;
    const endIdx = i + 1 < drillMatches.length ? drillMatches[i + 1].index : content.length;

    const drillBlock = content.substring(startIdx, endIdx);

    // Determine board type from drill ID
    const idMatch = drillBlock.match(/DRILL\s+([A-Z])\d+/);
    const boardType = idMatch ? idMatch[1] : 'B';

    const drill = parseDrill(drillBlock, boardType);
    if (drill) {
      drills.push(drill);
    }
  }

  console.log(`Parsed ${drills.length} drills`);

  // Generate TypeScript file
  const tsContent = `/**
 * Postflop Drill Data - 500 Scenarios
 * Auto-generated from POSTFLOP_500_DRILLS.md
 *
 * DO NOT EDIT MANUALLY - regenerate with: node scripts/parse-postflop-drills.js
 */

import type { PostflopDrill } from './postflopDrills';

/**
 * All 500 postflop drill scenarios
 */
export const POSTFLOP_DRILLS_500: PostflopDrill[] = ${JSON.stringify(drills, null, 2)};

/**
 * Get drills count
 */
export const DRILLS_COUNT = ${drills.length};

/**
 * Get drills by board type
 */
export function getDrillsByBoardType(type: 'A' | 'B' | 'C' | 'D'): PostflopDrill[] {
  const prefix = \`drill-\${type.toLowerCase()}\`;
  return POSTFLOP_DRILLS_500.filter(d => d.id.startsWith(prefix));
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
