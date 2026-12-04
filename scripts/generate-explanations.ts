#!/usr/bin/env -S deno run --allow-net --allow-env --allow-read

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

const SUPABASE_URL = Deno.env.get('VITE_SUPABASE_URL') || '';
const SUPABASE_SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Missing required environment variables');
  console.error('Need: VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  Deno.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

interface HandData {
  id: string;
  spot_type: string;
  hand_notation: string;
  hero_position: string;
  villain_position: string | null;
  stack_bb: number;
  correct_action: string;
  explanation: string | null;
}

function generateExplanation(hand: HandData): string {
  const { spot_type, hand_notation, hero_position, villain_position, stack_bb, correct_action } = hand;

  let explanation = '';

  // OPEN spots
  if (spot_type === 'OPEN') {
    if (correct_action === 'open') {
      explanation = `At ${stack_bb}bb, ${hand_notation} opens from ${hero_position}.`;
    } else if (correct_action === 'fold') {
      explanation = `${hand_notation} is too weak to open from ${hero_position}.`;
    }
  }

  // SHOVE spots
  else if (spot_type === 'SHOVE') {
    if (correct_action === 'shove') {
      explanation = `Below 20bb, ${hand_notation} is a shove from ${hero_position}.`;
    } else if (correct_action === 'fold') {
      explanation = `At ${stack_bb}bb, ${hand_notation} is too weak to shove from ${hero_position}.`;
    }
  }

  // DEFEND_VS_OPEN spots
  else if (spot_type === 'DEFEND_VS_OPEN' && villain_position) {
    if (correct_action === '3bet') {
      explanation = `${hand_notation} should 3-bet vs ${villain_position} open.`;
    } else if (correct_action === 'call') {
      explanation = `${hand_notation} calls vs ${villain_position} from ${hero_position}.`;
    } else if (correct_action === 'fold') {
      explanation = `${hand_notation} folds vs ${villain_position} open from ${hero_position}.`;
    }
  }

  // Ensure it's under 140 characters
  if (explanation.length > 140) {
    // Try to shorten
    explanation = explanation.replace('should ', '').replace('from ', '');
  }

  return explanation;
}

async function updateHandExplanations() {
  console.log('Fetching hands without explanations...');

  const { data: hands, error } = await supabase
    .from('game_hands')
    .select('id, spot_type, hand_notation, hero_position, villain_position, stack_bb, correct_action, explanation')
    .is('explanation', null);

  if (error) {
    console.error('Error fetching hands:', error);
    return;
  }

  if (!hands || hands.length === 0) {
    console.log('No hands without explanations found.');
    return;
  }

  console.log(`Found ${hands.length} hands without explanations.`);

  let updated = 0;
  let failed = 0;

  for (const hand of hands) {
    const explanation = generateExplanation(hand as HandData);

    if (explanation.length > 140) {
      console.warn(`⚠️  Explanation too long (${explanation.length} chars) for hand ${hand.id}: ${explanation}`);
    }

    const { error: updateError } = await supabase
      .from('game_hands')
      .update({ explanation })
      .eq('id', hand.id);

    if (updateError) {
      console.error(`❌ Failed to update hand ${hand.id}:`, updateError);
      failed++;
    } else {
      console.log(`✓ Updated hand ${hand.id}: ${explanation}`);
      updated++;
    }
  }

  console.log('\n=== Summary ===');
  console.log(`Total hands: ${hands.length}`);
  console.log(`Updated: ${updated}`);
  console.log(`Failed: ${failed}`);
}

// Run the script
updateHandExplanations().then(() => {
  console.log('\nDone!');
  Deno.exit(0);
}).catch((error) => {
  console.error('Script error:', error);
  Deno.exit(1);
});
