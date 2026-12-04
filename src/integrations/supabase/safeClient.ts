import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/**
 * Safe backend client
 *
 * The auto-generated client expects Vite env vars to be present at runtime.
 * In some preview environments these may briefly be missing, which can hard-crash
 * the app with: "supabaseUrl is required".
 *
 * We defensively derive the URL from VITE_SUPABASE_PROJECT_ID when needed.
 */

const PROJECT_ID = import.meta.env.VITE_SUPABASE_PROJECT_ID as string | undefined;
const ENV_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;

// Accept either naming convention.
const PUBLISHABLE_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined);

const SUPABASE_URL =
  ENV_URL || (PROJECT_ID ? `https://${PROJECT_ID}.supabase.co` : undefined);

/**
 * Last-resort fallback for preview environments where Vite env injection is missing.
 * Note: For production, ensure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY
 * are properly set in your environment.
 */
const HARDCODED_PROJECT_ID = "YOUR_SUPABASE_PROJECT_ID";
const HARDCODED_URL = `https://${HARDCODED_PROJECT_ID}.supabase.co`;
// Empty key - requires proper env configuration
const HARDCODED_PUBLISHABLE_KEY = "";

const EFFECTIVE_URL = SUPABASE_URL ?? HARDCODED_URL;
const EFFECTIVE_KEY = PUBLISHABLE_KEY ?? HARDCODED_PUBLISHABLE_KEY;

// Ensure we never throw during module evaluation.
const FALLBACK_URL = "https://example.invalid";
const FALLBACK_KEY = "invalid";

export const backendConfigOk = Boolean(EFFECTIVE_URL && EFFECTIVE_KEY);

export const supabase = createClient<Database>(
  EFFECTIVE_URL ?? FALLBACK_URL,
  EFFECTIVE_KEY ?? FALLBACK_KEY,
  {
    auth: {
      storage: localStorage,
      persistSession: true,
      autoRefreshToken: true,
    },
  }
);
