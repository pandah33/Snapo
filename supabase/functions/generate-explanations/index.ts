import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";
import { handleCorsPreflightRequest, createCorsResponse } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";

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
      // Threshold rule pattern
      explanation = `Open ${hand_notation} from ${hero_position} at ${stack_bb}bb.`;
    } else if (correct_action === 'fold') {
      // Mistake framing pattern
      explanation = `Too weak to open ${hero_position}.`;
    }
  }

  // SHOVE spots
  else if (spot_type === 'SHOVE') {
    if (correct_action === 'shove') {
      // Stack-based rule pattern
      explanation = `Below 20bb, shove ${hand_notation} from ${hero_position}.`;
    } else if (correct_action === 'fold') {
      // Binary rule pattern - shove or fold only
      explanation = `Too weak to shove at ${stack_bb}bb.`;
    }
  }

  // DEFEND_VS_OPEN spots
  else if (spot_type === 'DEFEND_VS_OPEN' && villain_position) {
    if (correct_action === '3bet') {
      // Binary rule pattern
      explanation = `3-bet ${hand_notation} vs ${villain_position} open.`;
    } else if (correct_action === 'call') {
      // Threshold rule pattern
      explanation = `Call ${hand_notation} vs ${villain_position} open.`;
    } else if (correct_action === 'fold') {
      // Mistake framing pattern
      explanation = `Fold vs ${villain_position} open.`;
    }
  }

  // Ensure under 140 chars
  if (explanation.length > 140) {
    explanation = explanation.substring(0, 137) + '...';
  }

  return explanation;
}

serve(async (req) => {
  const origin = req.headers.get('Origin');

  if (req.method === 'OPTIONS') {
    return handleCorsPreflightRequest(req);
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    safeLog(LogEvent.REQUEST_START, { endpoint: 'generate-explanations' });

    // Get hands without explanations
    const { data: hands, error } = await supabase
      .from('game_hands')
      .select('id, spot_type, hand_notation, hero_position, villain_position, stack_bb, correct_action, explanation')
      .is('explanation', null)
      .limit(1000);

    if (error) {
      safeLogError(LogEvent.DB_FETCH_ERROR, error, { endpoint: 'generate-explanations' });
      return createCorsResponse({ error: 'Failed to fetch hands' }, 500, origin);
    }

    if (!hands || hands.length === 0) {
      safeLog(LogEvent.REQUEST_SUCCESS, { endpoint: 'generate-explanations', count: 0 });
      return createCorsResponse({ message: 'No hands without explanations found', updated: 0 }, 200, origin);
    }

    safeLog(LogEvent.REQUEST_START, { endpoint: 'generate-explanations', handsFound: hands.length });

    let updated = 0;
    let failed = 0;
    const warnings: string[] = [];

    for (const hand of hands) {
      const explanation = generateExplanation(hand as HandData);

      if (explanation.length > 140) {
        warnings.push(`Hand ${hand.id}: ${explanation.length} chars`);
      }

      const { error: updateError } = await supabase
        .from('game_hands')
        .update({ explanation })
        .eq('id', hand.id);

      if (updateError) {
        safeLogError(LogEvent.DB_UPDATE_ERROR, updateError, { endpoint: 'generate-explanations' });
        failed++;
      } else {
        updated++;
      }
    }

    safeLog(LogEvent.REQUEST_SUCCESS, { endpoint: 'generate-explanations', updated, failed });

    return createCorsResponse({
      message: 'Explanations generated successfully',
      total: hands.length,
      updated,
      failed,
      warnings: warnings.length > 0 ? warnings : undefined,
    }, 200, origin);

  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: 'generate-explanations' });
    return createCorsResponse({ error: 'Internal server error' }, 500, origin);
  }
});
