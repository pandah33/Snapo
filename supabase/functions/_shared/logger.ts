/**
 * Safe logging utilities for Supabase Edge Functions
 *
 * SECURITY:
 * - Never logs tokens, auth headers, or session objects
 * - Never logs user IDs paired with security context
 * - Never logs emails or IP addresses
 * - Production logs are minimal and event-based
 * - Verbose logs only in local dev
 */

const IS_DEV = Deno.env.get('ENVIRONMENT') === 'development' || Deno.env.get('ENVIRONMENT') === 'dev';

export interface SafeLogMeta {
  requestId?: string;
  userId?: string; // Only log userId for non-security events
  endpoint?: string;
  [key: string]: unknown;
}

/**
 * Safe event codes that can be logged
 */
export enum LogEvent {
  // Auth events (don't log userId with these)
  AUTH_MISSING = 'AUTH_MISSING',
  AUTH_INVALID = 'AUTH_INVALID',
  AUTH_SUCCESS = 'AUTH_SUCCESS',

  // Rate limit events
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  RATE_LIMIT_CHECK_ERROR = 'RATE_LIMIT_CHECK_ERROR',

  // Validation events
  VALIDATION_SUCCESS = 'VALIDATION_SUCCESS',
  VALIDATION_FAILED = 'VALIDATION_FAILED',
  INVALID_INPUT = 'INVALID_INPUT',

  // Daily limit events
  DAILY_LIMIT_REACHED = 'DAILY_LIMIT_REACHED',
  DAILY_LIMIT_CHECK_ERROR = 'DAILY_LIMIT_CHECK_ERROR',

  // Hand generation events
  HAND_GENERATION_SUCCESS = 'HAND_GENERATION_SUCCESS',
  HAND_GENERATION_ERROR = 'HAND_GENERATION_ERROR',

  // Database events
  DB_INSERT_ERROR = 'DB_INSERT_ERROR',
  DB_UPDATE_ERROR = 'DB_UPDATE_ERROR',
  DB_FETCH_ERROR = 'DB_FETCH_ERROR',

  // General events
  REQUEST_START = 'REQUEST_START',
  REQUEST_SUCCESS = 'REQUEST_SUCCESS',
  REQUEST_ERROR = 'REQUEST_ERROR',

  // Admin events
  ADMIN_ACTION = 'ADMIN_ACTION',
  ADMIN_UNAUTHORIZED = 'ADMIN_UNAUTHORIZED',

  // PHASE 4: Critical progression events (always logged in production)
  DAILY_COMPLETION = 'DAILY_COMPLETION',
  XP_AWARDED = 'XP_AWARDED',
  STREAK_UPDATED = 'STREAK_UPDATED',
  STREAK_RESET = 'STREAK_RESET',
}

/**
 * Scrub sensitive data from metadata
 */
function scrubMeta(meta: SafeLogMeta): Record<string, unknown> {
  const scrubbed: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(meta)) {
    const keyLower = key.toLowerCase();

    // Never log these fields
    if (
      keyLower.includes('token') ||
      keyLower.includes('password') ||
      keyLower.includes('secret') ||
      keyLower.includes('auth') ||
      keyLower.includes('session') ||
      keyLower.includes('jwt') ||
      keyLower.includes('email') ||
      keyLower.includes('ip')
    ) {
      scrubbed[key] = '[REDACTED]';
      continue;
    }

    // Safe to log
    scrubbed[key] = value;
  }

  return scrubbed;
}

/**
 * Safe logging function
 * Only logs in development or for critical events in production
 */
export function safeLog(event: LogEvent | string, meta: SafeLogMeta = {}): void {
  const scrubbedMeta = scrubMeta(meta);

  // In production, only log errors and critical events
  if (!IS_DEV) {
    // Log errors, rate limits, and PHASE 4 critical progression events in production
    if (
      typeof event === 'string' && event.includes('ERROR') ||
      event === LogEvent.RATE_LIMIT_EXCEEDED ||
      event === LogEvent.DAILY_LIMIT_REACHED ||
      event === LogEvent.ADMIN_UNAUTHORIZED ||
      // PHASE 4: Always log critical progression events for observability
      event === LogEvent.DAILY_COMPLETION ||
      event === LogEvent.XP_AWARDED ||
      event === LogEvent.STREAK_UPDATED ||
      event === LogEvent.STREAK_RESET ||
      event === LogEvent.VALIDATION_SUCCESS // Log all hand validations
    ) {
      console.log(JSON.stringify({ event, ...scrubbedMeta }));
    }
    return;
  }

  // In dev, log everything
  console.log(JSON.stringify({ event, ...scrubbedMeta, dev: true }));
}

/**
 * Safe error logging
 * Logs error message but not full error object (may contain sensitive data)
 */
export function safeLogError(event: LogEvent | string, error: unknown, meta: SafeLogMeta = {}): void {
  const errorMessage = error instanceof Error ? error.message : String(error);

  safeLog(event, {
    ...meta,
    errorMessage,
  });
}
