'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, type Content, type Lang } from './content';

type Ctx = { lang: Lang; c: Content; setLang: (l: Lang) => void; toggle: () => void };

const LangContext = createContext<Ctx | null>(null);

// The page is exported in English for search engines. Indonesian is applied
// after load from ?lang=id or the visitor's saved choice.
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem('lang'); } catch {}
    const q = new URLSearchParams(window.location.search).get('lang');
    const initial = q === 'id' || q === 'en' ? q : saved === 'id' ? 'id' : 'en';
    if (initial !== 'en') setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content[lang].meta.title;
    window.dispatchEvent(new CustomEvent('site:lang', { detail: lang }));
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch {}
  }, []);

  const toggle = useCallback(() => setLang(lang === 'en' ? 'id' : 'en'), [lang, setLang]);

  return <LangContext.Provider value={{ lang, c: content[lang], setLang, toggle }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
