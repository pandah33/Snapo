#!/usr/bin/env node

/**
 * Script to populate explanations for all hands in the database
 *
 * Usage:
 *   SUPABASE_SERVICE_KEY=your_key node scripts/populate-explanations.js
 *
 * Or set SUPABASE_SERVICE_KEY in your .env file
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

if (!SUPABASE_URL) {
  console.error('❌ Missing VITE_SUPABASE_URL environment variable');
  process.exit(1);
}

if (!SUPABASE_SERVICE_KEY) {
  console.error('❌ Missing SUPABASE_SERVICE_KEY environment variable');
  console.error('   Get it from: https://supabase.com/dashboard/project/ghezitbbjiuxwuufeyul/settings/api');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

function generateExplanation(hand) {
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

async function populateExplanations() {
  console.log('🔍 Fetching hands without explanations...\n');

  const { data: hands, error } = await supabase
    .from('game_hands')
    .select('id, spot_type, hand_notation, hero_position, villain_position, stack_bb, correct_action, explanation')
    .is('explanation', null)
    .limit(1000);

  if (error) {
    console.error('❌ Error fetching hands:', error.message);
    process.exit(1);
  }

  if (!hands || hands.length === 0) {
    console.log('✓ No hands without explanations found.');
    console.log('  All hands already have explanations!');
    return;
  }

  console.log(`📝 Found ${hands.length} hands without explanations\n`);

  let updated = 0;
  let failed = 0;
  const warnings = [];

  for (let i = 0; i < hands.length; i++) {
    const hand = hands[i];
    const explanation = generateExplanation(hand);

    if (explanation.length > 140) {
      warnings.push(`Hand ${hand.id}: ${explanation.length} chars`);
    }

    const { error: updateError } = await supabase
      .from('game_hands')
      .update({ explanation })
      .eq('id', hand.id);

    if (updateError) {
      console.error(`❌ Failed to update hand ${hand.id}:`, updateError.message);
      failed++;
    } else {
      updated++;
      if ((i + 1) % 50 === 0) {
        console.log(`   Progress: ${i + 1}/${hands.length} hands processed...`);
      }
    }
  }

  console.log('\n=== Summary ===');
  console.log(`Total hands: ${hands.length}`);
  console.log(`✓ Updated: ${updated}`);
  console.log(`✗ Failed: ${failed}`);

  if (warnings.length > 0) {
    console.log(`\n⚠️  Warnings (${warnings.length}):`);
    warnings.slice(0, 5).forEach(w => console.log(`   ${w}`));
    if (warnings.length > 5) {
      console.log(`   ... and ${warnings.length - 5} more`);
    }
  }

  if (failed > 0) {
    process.exit(1);
  }
}

// Run the script
console.log('🚀 Starting explanation population...\n');
populateExplanations()
  .then(() => {
    console.log('\n✓ Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Script error:', error.message);
    process.exit(1);
  });
