"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, FileText } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { PROJECTS_DATA, PUBLICATIONS_DATA } from '@/lib/data';
import { RetroNavBadge } from '@/components/ui/retro-nav-badge';
import { useViewedItems } from '@/hooks/use-viewed-items';
import { ThemeToggle } from '@/components/theme-toggle';
import { LanguageToggle } from '@/components/language-toggle';
import { LogoMark } from '@/components/logo-mark';
import { projectKey, useT } from '@/lib/i18n';
import { handleArrowNav } from '@/lib/arrow-nav';
import type { UIStrings } from '@/lib/ui-strings';

const SECTION_NAV: Array<{ key: keyof UIStrings['nav']; href: string; trackKey: 'projects' | 'publications' | null }> = [
  { key: 'about', href: '#about', trackKey: null },
  { key: 'experience', href: '#experience', trackKey: null },
  { key: 'projects', href: '#projects', trackKey: 'projects' },
  { key: 'skills', href: '#skills', trackKey: null },
  { key: 'research', href: '#publications', trackKey: 'publications' },
  { key: 'certificates', href: '#certifications', trackKey: null },
  { key: 'contact', href: '#contact', trackKey: null },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="text-[17px] font-semibold tracking-tight text-[var(--rpg-ink)]">
        Feryadi Yulius
      </span>
    </span>
  );
}

export function Header() {
  const { hasNewItems, isLoaded } = useViewedItems();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = useT();

  const hasNewForSection = (trackKey: 'projects' | 'publications' | null) => {
    if (!isLoaded || !trackKey) return false;
    if (trackKey === 'projects') {
      return hasNewItems(PROJECTS_DATA.projects.map(projectKey));
    }
    return hasNewItems(PUBLICATIONS_DATA.entries.map((_, i) => `publication-${i}`));
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] rounded-lg bg-[var(--rpg-gold-fill)] px-3 py-2 text-xs font-semibold text-[var(--rpg-gold-ink)]"
      >
        {t.nav.skip}
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-[var(--rpg-border)] bg-[var(--rpg-bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="#hero" className="min-w-0" aria-label={t.nav.backToTop}>
            <Logo />
          </Link>

          <nav
            aria-label={t.nav.sectionsAria}
            onKeyDown={(e) => handleArrowNav(e, { selector: 'a', loop: true })}
            className="hidden lg:flex items-center gap-0.5 rounded-xl border border-[var(--rpg-border)] bg-[var(--rpg-inset)] p-1"
          >
            {SECTION_NAV.map((item) => {
              const showNew = hasNewForSection(item.trackKey);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium text-[var(--rpg-ink-soft)] transition-colors hover:bg-[var(--rpg-surface)] hover:text-[var(--rpg-ink)]"
                >
                  <span>{t.nav[item.key] as string}</span>
                  <RetroNavBadge isVisible={showNew} />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <Button asChild size="sm">
              <a href="/CV - Feryadi Yulius.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.nav.downloadCv}</span>
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle />
            <ThemeToggle />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button type="button" size="sm" aria-label={t.nav.openMenu}>
                  <Menu className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.nav.menu}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="pt-14">
                <SheetTitle className="border-b border-[var(--rpg-border)] pb-3 text-base font-semibold text-[var(--rpg-ink)]">
                  {t.nav.sections}
                </SheetTitle>
                <SheetDescription className="sr-only">
                  {t.nav.sheetDescription}
                </SheetDescription>

                <nav
                  aria-label={t.nav.mobileAria}
                  className="mt-4 space-y-1.5"
                  onKeyDown={(e) => handleArrowNav(e, { selector: 'a', loop: true })}
                >
                  {SECTION_NAV.map((item, idx) => {
                    const showNew = hasNewForSection(item.trackKey);
                    return (
                      <SheetClose asChild key={item.key}>
                        <Link
                          href={item.href}
                          className="flex min-h-[44px] items-center justify-between rounded-lg border border-[var(--rpg-border)] bg-[var(--rpg-surface)] px-3.5 text-sm font-medium text-[var(--rpg-ink)] hover:bg-[var(--rpg-inset)]"
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-code text-[11px] text-[var(--rpg-ink-soft)]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {t.nav[item.key] as string}
                          </span>
                          <RetroNavBadge isVisible={showNew} />
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>

                <div className="mt-6">
                  <Button asChild className="w-full">
                    <a href="/CV - Feryadi Yulius.pdf" target="_blank" rel="noopener noreferrer">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>{t.nav.downloadCvPdf}</span>
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
