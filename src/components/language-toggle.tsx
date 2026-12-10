"use client";

import { useId } from 'react';
import { ActivePill } from '@/components/motion';
import { useLang, useT } from '@/lib/i18n';
import { LANGS } from '@/lib/i18n-core';
import { handleArrowNav } from '@/lib/arrow-nav';

/** Two-option switch between English and Bahasa Indonesia. Same frame as ThemeToggle. */
export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  const t = useT();
  const pillId = `lang-pill-${useId()}`;

  return (
    <div
      role="group"
      aria-label={t.lang.switchTo}
      onKeyDown={(e) => handleArrowNav(e, { selector: 'button', activate: true, loop: true })}
      className={`inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-0.5 rounded-lg border border-[var(--rpg-border)] bg-[var(--rpg-surface)] p-0.5 ${className}`}
    >
      {LANGS.map((code) => {
        const isActive = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isActive}
            aria-label={t.lang.names[code]}
            title={t.lang.names[code]}
            onClick={() => setLang(code)}
            className={`relative inline-flex min-h-[40px] sm:min-h-[30px] min-w-[40px] sm:min-w-[34px] items-center justify-center rounded-md px-2 font-code text-[11px] font-semibold uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--rpg-focus)] focus-visible:outline-offset-1 ${
              isActive ? 'text-[var(--rpg-gold-ink)]' : 'text-[var(--rpg-ink-soft)] hover:text-[var(--rpg-ink)]'
            }`}
          >
            {isActive && <ActivePill layoutId={pillId} className="absolute inset-0 rounded-md bg-[var(--rpg-gold-fill)]" />}
            <span className="relative">{code}</span>
          </button>
        );
      })}
    </div>
  );
}
