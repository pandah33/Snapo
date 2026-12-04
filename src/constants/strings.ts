/**
 * @deprecated This file is deprecated. Use the i18n system instead.
 *
 * Import and use the `useTranslation` hook from '@/hooks/useTranslation'
 * Translation files are in '@/locales/en.ts' and '@/locales/es.ts'
 *
 * Example:
 * ```tsx
 * import { useTranslation } from '@/hooks/useTranslation';
 *
 * const MyComponent = () => {
 *   const t = useTranslation();
 *   return <div>{t.settings.title}</div>;
 * };
 * ```
 */

// Re-export English translations for backward compatibility
export { en as STRINGS } from '@/locales/en';
export type { Translation as StringKey } from '@/locales';
