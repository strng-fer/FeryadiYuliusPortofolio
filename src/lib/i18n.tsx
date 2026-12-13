"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_LANG, LANG_STORAGE_KEY, isLang, resolveLang, type Lang } from '@/lib/i18n-core';
import { UI_STRINGS, type UIStrings } from '@/lib/ui-strings';
import {
  ABOUT_DATA,
  CERTIFICATIONS_DATA,
  CONTACT_DATA,
  EDUCATION_DATA,
  PROJECTS_DATA,
  SIDE_PROJECTS,
  PROJECT_CATEGORIES,
  PUBLICATIONS_DATA,
  SKILLS_DATA,
} from '@/lib/data';

type LangContextValue = { lang: Lang; setLang: (lang: Lang) => void };

const LangContext = createContext<LangContextValue>({ lang: DEFAULT_LANG, setLang: () => {} });

// Runs before paint on the client, so a saved language replaces the English prerender without a visible flash.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useIsoLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {}
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Interface copy for the current language. */
export function useT(): UIStrings {
  return UI_STRINGS[useLang().lang];
}

/** Stable id for a project, independent of the display language (used for "viewed" badges). */
export const projectKey = (p: { category: string; title: { en: string } }) =>
  `${p.category}-${p.title.en.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

function buildContent(lang: Lang) {
  return {
    ABOUT_DATA: resolveLang(ABOUT_DATA, lang),
    SKILLS_DATA: resolveLang(SKILLS_DATA, lang),
    PROJECT_CATEGORIES: resolveLang(PROJECT_CATEGORIES, lang),
    SIDE_PROJECTS: resolveLang(SIDE_PROJECTS, lang),
    PROJECTS_DATA: {
      ...resolveLang({ title: PROJECTS_DATA.title, description: PROJECTS_DATA.description }, lang),
      projects: PROJECTS_DATA.projects.map((p) => ({ ...resolveLang(p, lang), key: projectKey(p) })),
    },
    EDUCATION_DATA: resolveLang(EDUCATION_DATA, lang),
    PUBLICATIONS_DATA: {
      ...resolveLang({ title: PUBLICATIONS_DATA.title, description: PUBLICATIONS_DATA.description }, lang),
      // `kind` is derived from the English text so it doesn't depend on the display language
      entries: PUBLICATIONS_DATA.entries.map((e) => ({
        ...resolveLang(e, lang),
        kind: (e.journal.en.toLowerCase().includes('intellectual property')
          ? 'ip'
          : e.title.en.toLowerCase().includes('place')
          ? 'award'
          : 'paper') as 'ip' | 'award' | 'paper',
      })),
    },
    CERTIFICATIONS_DATA: resolveLang(CERTIFICATIONS_DATA, lang),
    CONTACT_DATA: resolveLang(CONTACT_DATA, lang),
  };
}

const CONTENT = { en: buildContent('en'), id: buildContent('id') };

export type Content = ReturnType<typeof buildContent>;
export type ResolvedProject = Content['PROJECTS_DATA']['projects'][number];
export type ResolvedSkill = Content['SKILLS_DATA']['skills'][number];

/** Content for a given language, for code that must not depend on the display language. */
export const getContent = (lang: Lang): Content => CONTENT[lang];

/** Portfolio content for the current language. */
export function useContent(): Content {
  return CONTENT[useLang().lang];
}
