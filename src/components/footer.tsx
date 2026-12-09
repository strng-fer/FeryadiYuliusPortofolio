"use client";

import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/data';
import { Logo } from '@/components/header';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Research', href: '#publications' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-8 border-t border-[var(--rpg-border)] pb-20 sm:pb-10">
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <Logo />
            <p className="text-[13px] text-[var(--rpg-ink-soft)]">
              Data Scientist &amp; AI Engineer · Bandar Lampung, Indonesia
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[13px] font-medium text-[var(--rpg-ink-soft)] transition-colors hover:text-[var(--rpg-ink)]"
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--rpg-border)] bg-[var(--rpg-surface)] text-[var(--rpg-ink-soft)] transition-colors hover:bg-[var(--rpg-inset)] hover:text-[var(--rpg-ink)]"
              >
                <social.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--rpg-border)] pt-5 font-code text-[11px] text-[var(--rpg-ink-soft)] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Feryadi Yulius</p>
          <p>ITERA Data Science · Bandar Lampung</p>
        </div>
      </div>
    </footer>
  );
}
