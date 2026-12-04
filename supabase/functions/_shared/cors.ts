/**
 * Shared CORS utilities for Supabase Edge Functions
 *
 * SECURITY:
 * - Never uses wildcard '*' for Access-Control-Allow-Origin
 * - Validates origin against explicit allowlist
 * - Returns proper CORS headers only for allowed origins
 * - Includes Vary: Origin for correct caching behavior
 */

// Parse allowed origins from environment variable
// Format: "https://app.snapo.xyz,https://staging.snapo.xyz,http://localhost:5173"
function getAllowedOrigins(): string[] {
  const originsEnv = Deno.env.get('ALLOWED_ORIGINS') || '';

  // Base allowed origins (always included)
  const baseOrigins = ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:8080'];

  if (!originsEnv) {
    // Default to localhost for dev if not configured
    console.warn('[CORS] No ALLOWED_ORIGINS configured, using defaults only');
    return baseOrigins;
  }

  const configuredOrigins = originsEnv.split(',').map(origin => origin.trim()).filter(Boolean);
  return [...baseOrigins, ...configuredOrigins];
}

const ALLOWED_ORIGINS = getAllowedOrigins();

// Patterns for dynamic origins (e.g., preview deployments)
const ALLOWED_ORIGIN_PATTERNS = [
  /^https:\/\/[a-z0-9-]+\.lovable\.app$/,        // Lovable.app preview deployments
  /^https:\/\/[a-z0-9-]+\.lovable\.dev$/,        // Lovable.dev deployments
  /^https:\/\/[a-z0-9-]+\.lovableproject\.com$/, // Lovable project preview URLs
  /^https:\/\/[a-z0-9-]+\.vercel\.app$/,         // Vercel deployments
  /^https:\/\/snapo-training\.vercel\.app$/,     // Production Vercel domain
];

/**
 * Check if an origin is allowed
 */
export function isOriginAllowed(origin: string | null): boolean {
  if (!origin) return false;

  // Check exact match in allowed list
  if (ALLOWED_ORIGINS.includes(origin)) return true;

  // Check against dynamic patterns (for preview deployments)
  return ALLOWED_ORIGIN_PATTERNS.some(pattern => pattern.test(origin));
}

/**
 * Get CORS headers for a request
 * Returns appropriate headers only if origin is allowed
 */
export function getCorsHeaders(requestOrigin: string | null): HeadersInit {
  const isAllowed = isOriginAllowed(requestOrigin);

  if (!isAllowed) {
    // For disallowed origins, don't include CORS headers
    // This will cause browser to block the request
    return {
      'Vary': 'Origin',
    };
  }

  // For allowed origins, return full CORS headers
  return {
    'Access-Control-Allow-Origin': requestOrigin!,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Credentials': 'true',
    'Vary': 'Origin',
  };
}

/**
 * Handle OPTIONS preflight request
 * Returns 200 with CORS headers if origin is allowed, 403 otherwise
 */
export function handleCorsPreflightRequest(req: Request): Response {
  const origin = req.headers.get('Origin');

  if (!isOriginAllowed(origin)) {
    return new Response(null, {
      status: 403,
      headers: { 'Vary': 'Origin' },
    });
  }

  return new Response(null, {
    status: 200,
    headers: getCorsHeaders(origin),
  });
}

/**
 * Create a JSON response with proper CORS headers
 */
export function createCorsResponse(
  body: unknown,
  status: number,
  requestOrigin: string | null,
  additionalHeaders: HeadersInit = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...getCorsHeaders(requestOrigin),
      'Content-Type': 'application/json',
      ...additionalHeaders,
    },
  });
}
