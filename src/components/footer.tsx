"use client";

import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/data';

const FOOTER_CHAPTERS = [
  { label: 'Character', href: '#about' },
  { label: 'World Map', href: '#experience' },
  { label: 'Quests', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Grimoire', href: '#publications' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-12 border-t border-[var(--rpg-border)] bg-[var(--rpg-surface)] pb-20 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8 shrink-0">
              <polygon
                points="16,2 30,16 16,30 2,16"
                fill="var(--rpg-inset)"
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
            <div>
              <p className="font-display text-sm font-bold tracking-wide text-[var(--rpg-ink)]">
                Feryadi Yulius
              </p>
              <p className="text-xs text-[var(--rpg-ink-soft)]">
                Data Scientist &amp; AI Engineer · Bandar Lampung, Indonesia
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_CHAPTERS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-[var(--rpg-ink-soft)] transition-colors hover:text-[var(--rpg-gold)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--rpg-border)] bg-[var(--rpg-inset)] text-[var(--rpg-ink-soft)] transition-colors hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]"
              >
                <social.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--rpg-border)] pt-5 text-xs text-[var(--rpg-ink-soft)] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Feryadi Yulius. All rights reserved.</p>
          <p className="font-code text-[11px]">ITERA Data Science · Real Portfolio Archive</p>
        </div>
      </div>
    </footer>
  );
}
