import { useState, useEffect, useRef } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useTolgee } from '@tolgee/react';
import { SUPPORTED_LOCALES, LOCALE_LABELS, type SupportedLocale } from './index';

const FLAGS: Record<SupportedLocale, string> = {
  'pt-BR': '🇧🇷',
  en: '🇺🇸',
  es: '🇪🇸',
};

const SHORT_LABELS: Record<SupportedLocale, string> = {
  'pt-BR': 'PT',
  en: 'EN',
  es: 'ES',
};

export const LanguageSwitcher = () => {
  const tolgee = useTolgee(['language']);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = (tolgee.getLanguage() ?? 'pt-BR') as SupportedLocale;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-lg p-2.5 text-foreground-secondary transition-colors hover:text-white hover:bg-white/5"
        aria-label="Mudar idioma / Change language"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe className="h-5 w-5" />
        <span className="hidden text-sm font-medium uppercase sm:inline">{SHORT_LABELS[current]}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 top-full mt-2 w-48 glass-dropdown rounded-xl p-2 shadow-xl shadow-black/50 z-50"
        >
          {SUPPORTED_LOCALES.map((locale) => {
            const isActive = current === locale;
            return (
              <button
                key={locale}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  void tolgee.changeLanguage(locale);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-accent-blue/10 text-white'
                    : 'text-foreground-secondary hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-base leading-none">{FLAGS[locale]}</span>
                  <span>{LOCALE_LABELS[locale]}</span>
                </span>
                {isActive && <Check className="h-4 w-4 text-accent-blue" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
