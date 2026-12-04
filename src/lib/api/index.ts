/**
 * API Module Index
 *
 * Re-exports all API functions for convenient importing.
 * Import from '@/lib/api' for cleaner imports.
 */

// Shared utilities
export {
  invokeWithAuthRetry,
  handleFunctionError,
  handleResultError,
  getFunctionsErrorStatus,
  readResponseError,
  type FunctionsError,
  type ApiResult,
  type InvokeResult,
} from './utils';

// Admin API
export {
  adminResetDailyLimit,
  adminResetStreak,
  type AdminResetResult,
  type AdminResetStreakResult,
} from './adminApi';

// GDPR API
export {
  exportUserData,
  deleteAccount,
  type UserDataExport,
  type DeleteAccountResult,
} from './gdprApi';
