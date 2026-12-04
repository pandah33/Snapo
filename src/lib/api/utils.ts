/**
 * Shared API Utilities
 *
 * Consolidated error handling and authentication utilities
 * used across all API modules (serverApi, adminApi, gdprApi).
 */

import { supabase } from '@/integrations/supabase/safeClient';

// ============================================================================
// Type Definitions
// ============================================================================

/** Error structure from Supabase Functions */
export interface FunctionsError {
  message?: string;
  context?: { status?: number };
  status?: number;
}

/** Generic result type for functions that return success/error */
export interface ApiResult {
  success: boolean;
  error?: string;
}

/** Response from invokeWithAuthRetry */
export interface InvokeResult<T> {
  data: T;
  error: FunctionsError | null;
  response?: Response;
}

// ============================================================================
// Error Status Extraction
// ============================================================================

/**
 * Extract HTTP status from error or response
 */
export function getFunctionsErrorStatus(
  err: unknown,
  response?: Response
): number | undefined {
  if (response) return response.status;

  const funcError = err as FunctionsError | undefined;
  return funcError?.context?.status ?? funcError?.status;
}

/**
 * Read error message from Response body
 */
export async function readResponseError(
  response: Response
): Promise<string | undefined> {
  try {
    const contentType = response.headers.get('Content-Type') || '';

    if (contentType.includes('application/json')) {
      const json = await response.json().catch(() => null);
      const msg = json?.error || json?.message;
      if (typeof msg === 'string' && msg.trim()) return msg;
      if (json) return JSON.stringify(json);
      return undefined;
    }

    const text = await response.text();
    return text?.trim() ? text : undefined;
  } catch {
    return undefined;
  }
}

// ============================================================================
// Error Handlers
// ============================================================================

/**
 * Centralized error handler for Edge Function calls (throw pattern)
 * Use this for functions that should throw on error.
 */
export async function handleFunctionError(
  error: FunctionsError | null,
  response: Response | undefined,
  context: string,
  defaultMessage: string
): Promise<never> {
  const status = getFunctionsErrorStatus(error, response);
  const serverMessage = response ? await readResponseError(response) : undefined;

  if (status === 401 || error?.message === 'Not authenticated') {
    const extra = serverMessage ? ` (${serverMessage})` : '';
    throw new Error(`AUTH_ERROR: Session expired. Please log in again.${extra}`);
  }

  if (status === 403) {
    throw new Error(
      `PERMISSION_ERROR: Access denied (${serverMessage ?? 'Permission denied'})`
    );
  }

  if (status === 500) {
    throw new Error(
      `SERVER_ERROR: Server error (${serverMessage ?? 'Internal server error'})`
    );
  }

  console.error(`[${context}] Error:`, {
    status,
    message: serverMessage ?? error?.message,
  });
  throw new Error(
    status
      ? `HTTP ${status} - ${serverMessage ?? error?.message}`
      : serverMessage ?? error?.message ?? defaultMessage
  );
}

/**
 * Error handler that returns a result object instead of throwing.
 * Use this for functions that return { success, error } results.
 */
export async function handleResultError<T extends ApiResult>(
  error: FunctionsError | null,
  response: Response | undefined,
  context: string,
  defaultMessage: string,
  statusHandlers?: Partial<Record<number, string>>
): Promise<T> {
  const status = getFunctionsErrorStatus(error, response);
  const serverMessage = response ? await readResponseError(response) : undefined;

  // Check custom status handlers first
  if (status && statusHandlers?.[status]) {
    return { success: false, error: statusHandlers[status] } as T;
  }

  // Default status handling
  if (status === 403) {
    return { success: false, error: 'Access denied: Admin role required' } as T;
  }

  if (status === 401 || error?.message === 'Not authenticated') {
    return { success: false, error: 'Not authenticated' } as T;
  }

  if (status === 404) {
    return { success: false, error: 'Not found' } as T;
  }

  console.error(`[${context}] Error:`, {
    status,
    message: serverMessage ?? error?.message,
  });
  return {
    success: false,
    error: serverMessage ?? error?.message ?? defaultMessage,
  } as T;
}

// ============================================================================
// Session Management
// ============================================================================

/**
 * Cached session reference to avoid repeated getSession() calls.
 * The Supabase client maintains its own session state, but getSession()
 * can still add latency. We cache the session and only refresh on 401.
 */
let cachedSession: { access_token: string } | null = null;

// Listen for auth state changes to keep cache in sync
supabase.auth.onAuthStateChange((_event, session) => {
  cachedSession = session;
});

/**
 * Get a valid session, optionally forcing a refresh.
 *
 * When forceRefresh is true (e.g. after a 401), we ALWAYS call
 * refreshSession() to get a new access_token — getSession() alone
 * can return an expired token from localStorage.
 */
async function getValidSession(forceRefresh = false) {
  if (!forceRefresh && cachedSession?.access_token) {
    return cachedSession;
  }

  if (forceRefresh) {
    // Force a real token refresh — don't rely on getSession() which may
    // return an expired access_token from storage.
    const { data: refreshData } = await supabase.auth.refreshSession();
    cachedSession = refreshData?.session ?? null;
    return cachedSession;
  }

  // Normal path: read session from storage
  const {
    data: { session },
  } = await supabase.auth.getSession();
  cachedSession = session;

  // If nothing in storage, try refreshing as last resort
  if (!cachedSession?.access_token) {
    const { data: refreshData } = await supabase.auth.refreshSession();
    cachedSession = refreshData?.session ?? null;
  }

  return cachedSession;
}

// ============================================================================
// Auth-Aware Invoke Helper
// ============================================================================

/**
 * Invoke a Supabase Edge Function with automatic auth retry.
 *
 * - Uses cached session for fast path
 * - On 401, refreshes session and retries once
 * - Returns typed result with data, error, and response
 */
export async function invokeWithAuthRetry<T>(
  fnName: string,
  body: Record<string, unknown>
): Promise<InvokeResult<T>> {
  const attempt = async (forceRefresh = false) => {
    const session = await getValidSession(forceRefresh);

    if (!session?.access_token) {
      return {
        data: null as T,
        error: { message: 'Not authenticated' } as FunctionsError,
        response: undefined,
      };
    }

    // Let the client attach `apikey` + `Authorization` correctly.
    return supabase.functions.invoke<T>(fnName, { body });
  };

  // First attempt uses cached session (fast path)
  let res = await attempt(false);

  // On 401, refresh session and retry once
  if (res.error) {
    const status =
      res.response?.status ?? getFunctionsErrorStatus(res.error, res.response);
    if (status === 401) {
      res = await attempt(true);
    }
  }

  return res as InvokeResult<T>;
}
