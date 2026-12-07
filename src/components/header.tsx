"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, FileText, Eye, EyeOff } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { PROJECTS_DATA, PUBLICATIONS_DATA } from '@/lib/data';
import { RetroNavBadge } from '@/components/ui/retro-nav-badge';
import { useViewedItems } from '@/hooks/use-viewed-items';
import { ThemeToggle } from '@/components/theme-toggle';

interface HeaderProps {
  fxEnabled?: boolean;
  onToggleFx?: () => void;
}

const CHAPTER_NAV = [
  { name: 'Character', href: '#about', trackKey: null },
  { name: 'World Map', href: '#experience', trackKey: null },
  { name: 'Quests', href: '#projects', trackKey: 'projects' as const },
  { name: 'Skills', href: '#skills', trackKey: null },
  { name: 'Grimoire', href: '#publications', trackKey: 'publications' as const },
  { name: 'Contact', href: '#contact', trackKey: null },
];

export function Header({
  fxEnabled = true,
  onToggleFx,
}: HeaderProps) {
  const { hasNewItems, isLoaded } = useViewedItems();
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasNewForSection = (trackKey: 'projects' | 'publications' | null) => {
    if (!isLoaded || !trackKey) return false;
    if (trackKey === 'projects') {
      return hasNewItems(
        PROJECTS_DATA.projects.map(
          (p) => `${p.category}-${p.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`
        )
      );
    }
    return hasNewItems(PUBLICATIONS_DATA.entries.map((_, i) => `publication-${i}`));
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] rounded-[4px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-gold-fill)] px-3 py-2 text-xs font-semibold text-[var(--rpg-gold-ink)]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-[var(--rpg-border)] bg-[var(--rpg-bg)] shadow-[0_4px_16px_-6px_rgba(11,16,32,0.28)] dark:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.7)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          {/* Crest & Name */}
          <Link href="#hero" className="flex items-center gap-2.5 min-w-0">
            <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8 shrink-0">
              <polygon
                points="16,2 30,16 16,30 2,16"
                fill="var(--rpg-surface)"
                stroke="var(--rpg-gold-border)"
                strokeWidth="2"
              />
              <text
                x="16"
                y="20"
                textAnchor="middle"
                fontFamily="Cinzel, Georgia, serif"
                fontWeight="700"
                fontSize="11"
                fill="var(--rpg-gold)"
              >
                FY
              </text>
            </svg>
            <div className="min-w-0">
              <span className="block truncate font-display text-sm sm:text-base font-bold tracking-wide text-[var(--rpg-ink)]">
                Feryadi Yulius
              </span>
              <span className="hidden sm:block font-micro text-[9px] uppercase tracking-wider text-[var(--rpg-gold)]">
                AI Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Chapter Links */}
          <nav aria-label="Portfolio chapters" className="hidden lg:flex items-center gap-0.5">
            {CHAPTER_NAV.map((item) => {
              const showNew = hasNewForSection(item.trackKey);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-[4px] px-2 py-2 text-xs font-medium text-[var(--rpg-ink-soft)] transition-colors hover:bg-[var(--rpg-surface)] hover:text-[var(--rpg-gold)]"
                >
                  <span>{item.name}</span>
                  <RetroNavBadge isVisible={showNew} />
                </Link>
              );
            })}
          </nav>

          {/* Desktop HUD Controls */}
          <div className="hidden lg:flex items-center gap-1.5">
            {onToggleFx && (
              <button
                type="button"
                onClick={onToggleFx}
                aria-pressed={fxEnabled}
                aria-label={fxEnabled ? "Disable interactive cursor realm effects" : "Enable interactive cursor realm effects"}
                title={fxEnabled ? "Cursor familiar, sparks, and aura active" : "Cursor effects paused"}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[4px] border border-[var(--rpg-border)] bg-[var(--rpg-surface)] px-2 text-xs font-medium text-[var(--rpg-ink)] transition-colors hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]"
              >
                {fxEnabled ? (
                  <Eye className="h-3.5 w-3.5 text-[var(--rpg-emerald)]" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5 text-[var(--rpg-ink-soft)]" aria-hidden="true" />
                )}
                <span>{fxEnabled ? "FX ON" : "FX OFF"}</span>
              </button>
            )}

            <ThemeToggle />

            <Button asChild size="sm">
              <a href="/CV - Feryadi Yulius.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CV PDF</span>
              </a>
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle showLabel={false} />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button type="button" size="sm" aria-label="Open navigation menu">
                  <Menu className="h-4 w-4" aria-hidden="true" />
                  <span>MENU</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="pt-14">
                <SheetTitle className="border-b border-[var(--rpg-border)] pb-3 font-display text-base font-bold text-[var(--rpg-ink)]">
                  Adventure Folio
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate portfolio chapters, toggle cursor effects, or open CV.
                </SheetDescription>

                {onToggleFx && (
                  <button
                    type="button"
                    onClick={onToggleFx}
                    aria-pressed={fxEnabled}
                    className="mt-3 flex min-h-[44px] w-full items-center justify-between rounded-[4px] border border-[var(--rpg-border)] bg-[var(--rpg-surface)] px-3 text-xs font-medium text-[var(--rpg-ink)]"
                  >
                    <span>Realm Cursor Effects</span>
                    <span className="font-micro text-[10px] text-[var(--rpg-gold)]">
                      {fxEnabled ? "ACTIVE" : "PAUSED"}
                    </span>
                  </button>
                )}

                <nav aria-label="Mobile chapters" className="mt-5 space-y-2">
                  {CHAPTER_NAV.map((item) => {
                    const showNew = hasNewForSection(item.trackKey);
                    return (
                      <SheetClose asChild key={item.name}>
                        <Link
                          href={item.href}
                          className="rpg-window flex min-h-[44px] items-center justify-between px-3.5 text-sm font-medium text-[var(--rpg-ink)] hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]"
                        >
                          <span>{item.name}</span>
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
                      <span>Inspect CV (PDF)</span>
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
