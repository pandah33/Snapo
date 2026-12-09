/**
 * Build script to embed JSON data into the edge function shared file
 * Run this with: npx tsx scripts/build-ranges-data.ts
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JSON_DATA_PATH = path.join(__dirname, '../src/data/completeRanges.json');
const OUTPUT_PATH = path.join(__dirname, '../supabase/functions/_shared/ranges-data.ts');

// Read the JSON data
const jsonData = fs.readFileSync(JSON_DATA_PATH, 'utf-8');

// Minify the JSON (remove unnecessary whitespace)
const minifiedJson = JSON.stringify(JSON.parse(jsonData));

// Create the TypeScript file content
const tsContent = `// Complete Poker Ranges Data for Edge Functions
// Total: ${JSON.parse(jsonData).length} training spots
// AUTO-GENERATED FILE - Do not edit manually
// Run: npx tsx scripts/build-ranges-data.ts to regenerate

export interface DetailedExplanation {
  decision: string;
  boundary: string;
  variations: string;
}

export interface RangeSpot {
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
  detailed_explanation?: DetailedExplanation;
}

// Data is stored as JSON string and parsed at runtime to avoid TypeScript union type complexity issues
const RANGES_DATA_JSON = \`${minifiedJson.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`;

// Parse at runtime
let _cachedRanges: RangeSpot[] | null = null;

export function getCompleteRanges(): RangeSpot[] {
  if (_cachedRanges === null) {
    _cachedRanges = JSON.parse(RANGES_DATA_JSON) as RangeSpot[];
  }
  return _cachedRanges;
}

// For backward compatibility - lazily populated
export const COMPLETE_RANGES: RangeSpot[] = [];

export function getRandomSpotFromRanges(filters?: {
  spotType?: 'OPEN' | 'SHOVE' | 'DEFEND_VS_OPEN';
  heroPosition?: string;
  difficulty?: number;
}): RangeSpot {
  let spots = getCompleteRanges();

  if (filters?.spotType) {
    spots = spots.filter(s => s.spot_type === filters.spotType);
  }
  if (filters?.heroPosition) {
    spots = spots.filter(s => s.hero_position === filters.heroPosition);
  }
  if (filters?.difficulty) {
    spots = spots.filter(s => s.difficulty === filters.difficulty);
  }

  return spots[Math.floor(Math.random() * spots.length)];
}
`;

// Write the output file
fs.writeFileSync(OUTPUT_PATH, tsContent, 'utf-8');

console.log(`✅ Successfully generated ${OUTPUT_PATH}`);
console.log(`   Data size: ${(minifiedJson.length / 1024).toFixed(1)} KB`);
console.log(`   Total spots: ${JSON.parse(jsonData).length}`);
