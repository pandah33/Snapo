/**
 * Localization exports
 */

import { en } from './en';
import { es } from './es';

export const translations = {
  en,
  es,
} as const;

export type Language = keyof typeof translations;
export type { Translation } from './en';
