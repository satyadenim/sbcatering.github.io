import { translations, type TranslationStrings } from '@/config/i18n';
import { usePreferencesStore } from '@/stores/usePreferencesStore';

export function useTranslation(): {
  t: TranslationStrings;
  language: 'en' | 'hi' | 'mr' | 'te';
  setLanguage: (lang: 'en' | 'hi' | 'mr' | 'te') => void;
} {
  const language = usePreferencesStore((s) => s.language);
  const setLanguage = usePreferencesStore((s) => s.setLanguage);
  return {
    t: translations[language],
    language,
    setLanguage,
  };
}
