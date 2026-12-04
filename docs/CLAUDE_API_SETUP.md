# Claude API Setup Guide

This project uses Claude API (via your personal Anthropic account) to generate high-quality poker hand explanations.

## Where to Configure the API Key

**Important:** The API key is configured in **Supabase**, not in Cursor settings or code.

### For Production (Supabase Cloud)

1. Go to your Supabase project dashboard: https://supabase.com/dashboard/project/ghezitbbjiuxwuufeyul
2. Navigate to **Project Settings** → **Edge Functions** → **Secrets**
3. Click **Add new secret**
4. Set:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** Your Anthropic API key from https://console.anthropic.com/
5. Click **Save**

### For Local Development

If you're running Supabase locally:

1. Create a `.env.local` file in the project root (or use Supabase CLI secrets)
2. Add:
   ```
   ANTHROPIC_API_KEY=your-api-key-here
   ```
3. Or use Supabase CLI:
   ```bash
   supabase secrets set ANTHROPIC_API_KEY=your-api-key-here
   ```

## Getting Your API Key

1. Go to https://console.anthropic.com/
2. Sign in with your personal account
3. Navigate to **API Keys**
4. Create a new API key or copy an existing one
5. Use this key in Supabase secrets (see above)

## How It Works

- The code reads `ANTHROPIC_API_KEY` from environment variables (via `Deno.env.get()`)
- If the key is **not set**, the system falls back to rule-based explanations
- If the key **is set**, Claude API generates more nuanced, educational explanations
- The function automatically detects whether Claude is configured

## Verification

To verify Claude API is working:

1. Check Supabase Edge Function logs after calling `generate-explanations`
2. Look for log entries showing `usingClaude: true`
3. Generated explanations should be more detailed and educational

## Security Notes

- ✅ API key is stored securely in Supabase secrets (encrypted)
- ✅ Never commit API keys to git
- ✅ API key is only accessible server-side (Edge Functions)
- ✅ Client code never sees the API key

## Troubleshooting

**Claude not being used:**
- Verify `ANTHROPIC_API_KEY` is set in Supabase secrets
- Check Edge Function logs for errors
- Ensure the secret name is exactly `ANTHROPIC_API_KEY` (case-sensitive)

**API errors:**
- Verify your API key is valid and has credits
- Check Anthropic console for rate limits or account issues
- System will automatically fall back to rule-based explanations on errors
