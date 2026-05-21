import {
  Tolgee,
  DevTools,
  FormatSimple,
  LanguageDetector,
  LanguageStorage,
} from '@tolgee/react';
import { env } from '@/config/env';

export const SUPPORTED_LOCALES = ['pt-BR', 'en', 'es'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const LOCALE_LABELS: Record<SupportedLocale, string> = {
  'pt-BR': 'Português',
  en: 'English',
  es: 'Español',
};

export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatSimple())
  .use(LanguageDetector())
  .use(LanguageStorage())
  .init({
    availableLanguages: [...SUPPORTED_LOCALES],
    defaultLanguage: env.VITE_DEFAULT_LOCALE,
    fallbackLanguage: 'en',

    // JSONs estáticos gerados/atualizados pelo `npm run i18n:pull` (Tolgee CLI).
    staticData: {
      'pt-BR': () => import('./locales/pt-BR.json'),
      en: () => import('./locales/en.json'),
      es: () => import('./locales/es.json'),
    },

    // Em dev, conecta no Tolgee Cloud para edição in-context (alt+click no texto).
    // Em prod, usa apenas os JSONs estáticos acima.
    apiUrl: import.meta.env.DEV ? env.VITE_TOLGEE_API_URL : undefined,
    apiKey: import.meta.env.DEV ? env.VITE_TOLGEE_API_KEY : undefined,
  });
