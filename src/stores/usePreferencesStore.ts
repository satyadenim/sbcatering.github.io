import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'dark' | 'light';
export type LanguageCode = 'en' | 'hi' | 'mr' | 'te';

interface PreferencesState {
  theme: ThemeMode;
  language: LanguageCode;
  languagePromptDismissed: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLanguage: (language: LanguageCode) => void;
  dismissLanguagePrompt: () => void;
}

export function applyThemeToDocument(theme: ThemeMode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(theme);
  root.setAttribute('data-theme', theme);
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      language: 'en',
      languagePromptDismissed: false,

      setTheme: (theme) => {
        applyThemeToDocument(theme);
        set({ theme });
      },

      toggleTheme: () => {
        const next: ThemeMode = get().theme === 'dark' ? 'light' : 'dark';
        applyThemeToDocument(next);
        set({ theme: next });
      },

      setLanguage: (language) =>
        set({ language, languagePromptDismissed: true }),

      dismissLanguagePrompt: () => set({ languagePromptDismissed: true }),
    }),
    {
      name: 'sbc-emerald-preferences-v1',
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDocument(state.theme);
        }
      },
    }
  )
);
