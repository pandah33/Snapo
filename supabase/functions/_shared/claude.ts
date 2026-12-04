/**
 * Shared Claude API utility for Supabase Edge Functions
 * 
 * Uses Anthropic Claude API to generate poker hand explanations.
 * Requires ANTHROPIC_API_KEY environment variable to be set.
 */

interface ClaudeMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ClaudeResponse {
  content: Array<{
    type: 'text';
    text: string;
  }>;
}

/**
 * Generate a poker hand explanation using Claude API
 * 
 * @param hand - Hand data to generate explanation for
 * @returns Generated explanation (max 140 characters)
 */
export async function generateClaudeExplanation(hand: {
  spot_type: string;
  hand_notation: string;
  hero_position: string;
  villain_position: string | null;
  stack_bb: number;
  correct_action: string;
}): Promise<string> {
  const apiKey = Deno.env.get('ANTHROPIC_API_KEY');
  
  if (!apiKey) {
    throw new Error('ANTHROPIC_API_KEY environment variable is not set');
  }

  // Build context for Claude
  const spotContext = buildSpotContext(hand);
  
  const prompt = `You are a poker training coach. Generate a concise, educational explanation for this poker hand scenario.

${spotContext}

Requirements:
- Maximum 140 characters
- Be educational and clear
- Focus on the strategic reasoning
- Use poker terminology correctly
- Keep it concise and actionable

Generate only the explanation text, nothing else.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 150,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Claude API error: ${response.status} - ${errorText}`);
    }

    const data = (await response.json()) as ClaudeResponse;
    const explanation = data.content[0]?.text?.trim() || '';

    if (!explanation) {
      throw new Error('Claude API returned empty explanation');
    }

    // Ensure it's under 140 characters
    if (explanation.length > 140) {
      return explanation.substring(0, 137) + '...';
    }

    return explanation;
  } catch (error) {
    console.error('[Claude API] Error:', error);
    throw error;
  }
}

/**
 * Build context string from hand data
 */
function buildSpotContext(hand: {
  spot_type: string;
  hand_notation: string;
  hero_position: string;
  villain_position: string | null;
  stack_bb: number;
  correct_action: string;
}): string {
  const { spot_type, hand_notation, hero_position, villain_position, stack_bb, correct_action } = hand;

  let context = `Spot Type: ${spot_type}\n`;
  context += `Hand: ${hand_notation}\n`;
  context += `Hero Position: ${hero_position}\n`;
  context += `Stack Size: ${stack_bb}bb\n`;
  
  if (villain_position) {
    context += `Villain Position: ${villain_position}\n`;
  }
  
  context += `Correct Action: ${correct_action}\n`;

  // Add spot-specific context
  if (spot_type === 'OPEN') {
    context += '\nThis is an opening decision. Hero is first to act or facing no raises.';
  } else if (spot_type === 'SHOVE') {
    context += '\nThis is a short-stack shove decision (typically <20bb).';
  } else if (spot_type === 'DEFEND_VS_OPEN') {
    context += '\nThis is a defense decision against an opponent\'s open.';
  }

  return context;
}

/**
 * Check if Claude API is configured
 */
export function isClaudeConfigured(): boolean {
  return Boolean(Deno.env.get('ANTHROPIC_API_KEY'));
}
