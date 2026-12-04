/**
 * Translation hook
 * Provides locale-aware strings based on user settings
 */

import { useSettings } from '@/contexts/SettingsContext';
import { translations } from '@/locales';
import type { Translation } from '@/locales';

export const useTranslation = (): Translation => {
  const { settings } = useSettings();
  return translations[settings.language];
};
