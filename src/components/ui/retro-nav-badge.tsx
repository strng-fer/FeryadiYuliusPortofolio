"use client";

import { cn } from '@/lib/utils';

interface RetroNavBadgeProps {
  isVisible: boolean;
  className?: string;
}

export function RetroNavBadge({ isVisible, className }: RetroNavBadgeProps) {
  if (!isVisible) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[2px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-gold-fill)] px-1 py-0.5 font-micro text-[9px] font-bold uppercase leading-none text-[var(--rpg-gold-ink)]",
        className
      )}
      aria-label="Unviewed entries"
    >
      NEW
    </span>
  );
}
