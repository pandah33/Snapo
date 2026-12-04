/**
 * Language detection based on IP geolocation
 * Detects user's country and suggests appropriate language
 */

import type { Language } from '@/locales';

const SPANISH_SPEAKING_COUNTRIES = [
  'ES', // Spain
  'MX', // Mexico
  'AR', // Argentina
  'CO', // Colombia
  'CL', // Chile
  'PE', // Peru
  'VE', // Venezuela
  'EC', // Ecuador
  'GT', // Guatemala
  'CU', // Cuba
  'BO', // Bolivia
  'DO', // Dominican Republic
  'HN', // Honduras
  'PY', // Paraguay
  'SV', // El Salvador
  'NI', // Nicaragua
  'CR', // Costa Rica
  'PA', // Panama
  'UY', // Uruguay
  'PR', // Puerto Rico
  'GQ', // Equatorial Guinea
];

/**
 * Detects the user's language based on their IP location
 * Falls back to English if detection fails
 */
export async function detectLanguageFromIP(): Promise<Language> {
  try {
    // Using ipapi.co free tier (1000 requests/day, no API key needed)
    const response = await fetch('https://ipapi.co/json/', {
      signal: AbortSignal.timeout(5000), // 5 second timeout
    });

    if (!response.ok) {
      throw new Error('Failed to fetch IP location');
    }

    const data = await response.json();
    const countryCode = data.country_code as string;

    // Return Spanish if user is from a Spanish-speaking country
    if (SPANISH_SPEAKING_COUNTRIES.includes(countryCode)) {
      return 'es';
    }

    return 'en';
  } catch (error) {
    // Silently fail and default to English
    console.debug('Language detection failed, defaulting to English:', error);
    return 'en';
  }
}

/**
 * Detects language from browser settings as a fallback
 */
export function detectLanguageFromBrowser(): Language {
  const browserLang = navigator.language.split('-')[0];
  return browserLang === 'es' ? 'es' : 'en';
}
