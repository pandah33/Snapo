import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Language } from '@/locales';

interface Settings {
  soundEnabled: boolean;
  language: Language;
}

interface SettingsContextType {
  settings: Settings;
  setSoundEnabled: (enabled: boolean) => void;
  setLanguage: (language: Language) => void;
}

const defaultSettings: Settings = {
  soundEnabled: true,
  language: 'en',
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const STORAGE_KEY = 'snapo-settings';

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const setSoundEnabled = (enabled: boolean) => {
    setSettings(prev => ({ ...prev, soundEnabled: enabled }));
  };

  const setLanguage = (language: Language) => {
    setSettings(prev => ({ ...prev, language }));
  };

  return (
    <SettingsContext.Provider value={{ settings, setSoundEnabled, setLanguage }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
