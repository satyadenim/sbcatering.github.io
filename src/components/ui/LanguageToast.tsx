import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Globe, X } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '@/config/i18n';
import { usePreferencesStore } from '@/stores/usePreferencesStore';
import { cn } from '@/utils/cn';

/**
 * First-visit compact toast bar prompting users to pick their preferred reading language
 * (English/Hinglish, Hindi, Marathi, or Telugu). Remembers choice in localStorage.
 * WhatsApp enquiry messages always remain in English.
 */
export const LanguageToast: React.FC = () => {
  const language = usePreferencesStore((s) => s.language);
  const setLanguage = usePreferencesStore((s) => s.setLanguage);
  const dismissed = usePreferencesStore((s) => s.languagePromptDismissed);
  const dismiss = usePreferencesStore((s) => s.dismissLanguagePrompt);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (dismissed) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(true), 450);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.aside
          initial={{ opacity: 0, y: 24, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          role="dialog"
          aria-label="Choose your reading language"
          className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-5.5rem)] max-w-2xl rounded-xl border border-gold/40 bg-[#101827]/95 px-3.5 py-2.5 text-[#FBF8F1] shadow-royal backdrop-blur-md sm:bottom-5 sm:w-auto sm:px-4"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-2.5">
            <span className="inline-flex shrink-0 items-center gap-1.5 font-ornament text-xs font-semibold text-[#E6C78B]">
              <Globe className="h-3.5 w-3.5 text-[#E6C78B]" />
              <span>Language:</span>
            </span>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:flex-nowrap">
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    title="WhatsApp enquiries stay in English"
                    className={cn(
                      'whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all sm:px-3',
                      active
                        ? 'border-[#E6C78B] bg-[#E6C78B] text-[#101827] font-bold'
                        : 'border-white/20 bg-[#087F5B] text-[#EDF4F1] hover:border-[#E6C78B]'
                    )}
                  >
                    {opt.label.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss language chooser"
              className="ml-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/25 text-[#CFE0DA] transition hover:border-[#E6C78B] hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
