/**
 * Layout Constants
 *
 * RUNTIME SOURCE OF TRUTH: CSS variables in index.css
 * - --bottom-nav-height: 3.75rem (60px)
 * - --bottom-nav-offset: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom, 0px))
 * - --top-bar-height: 3rem (48px)
 * - --top-bar-offset: calc(var(--top-bar-height) + env(safe-area-inset-top, 0px))
 *
 * These TypeScript constants are for REFERENCE ONLY.
 * They document the base values but DO NOT control runtime layout.
 *
 * ALWAYS use CSS variables in styles:
 * - Pages with bottom nav: min-h-[calc(100dvh-var(--bottom-nav-offset))]
 * - Home page (top bar + bottom nav): min-h-[calc(100dvh-var(--bottom-nav-offset)-var(--top-bar-offset))]
 * - Training page (no nav): 100svh
 *
 * DO NOT import these constants into components for layout calculations.
 */

/** Bottom navigation bar height in pixels (base, excluding safe-area) */
export const BOTTOM_NAV_HEIGHT_PX = 92;
export const BOTTOM_NAV_HEIGHT_REM = 5.75;

/** Minimal top bar height (Home page only) */
export const TOP_BAR_HEIGHT_PX = 48;
export const TOP_BAR_HEIGHT_REM = 3;

/** Routes where bottom nav is hidden */
export const BOTTOM_NAV_HIDDEN_ROUTES = ['/', '/onboarding', '/auth', '/training', '/terms', '/privacy'];
