import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import { loadState, saveState, STORAGE_KEYS } from '../utils/storage';

type Params = Record<string, string | number>;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Translate a key, interpolating any {placeholders} from params. */
  t: (key: string, params?: Params) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

function interpolate(template: string, params?: Params): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    params[k] != null ? String(params[k]) : `{${k}}`,
  );
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() =>
    loadState<Lang>(STORAGE_KEYS.lang, 'en'),
  );

  useEffect(() => {
    saveState(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((l) => (l === 'en' ? 'fr' : 'en')),
    [],
  );

  const t = useCallback(
    (key: string, params?: Params) => {
      const template = TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;
      return interpolate(template, params);
    },
    [lang],
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, setLang, toggleLang, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider');
  return ctx;
}
