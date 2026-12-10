"use client";

import React from 'react';
import { Download } from 'lucide-react';
import { useT } from '@/lib/i18n';

interface FloatingRobotButtonProps {
  className?: string;
}

export const FloatingRobotButton: React.FC<FloatingRobotButtonProps> = ({ className = "" }) => {
  const t = useT();
  return (
    <a
      href="/CV - Feryadi Yulius.pdf"
      download="Feryadi_Yulius_CV.pdf"
      aria-label={t.nav.downloadCvAria}
      className={`rpg-window-gilded fixed bottom-4 right-4 z-40 inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[var(--rpg-ink)] transition-colors hover:text-[var(--rpg-gold)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--rpg-focus)] focus-visible:outline-offset-2 ${className}`}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--rpg-gold-fill)] text-[var(--rpg-gold-ink)]">
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span>CV PDF</span>
    </a>
  );
};
