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
        "inline-flex items-center justify-center rounded-md bg-gradient-to-r from-[#e11d48] to-[#c026d3] px-1 py-0.5 font-micro text-[9px] font-bold uppercase leading-none text-[#ffffff]",
        className
      )}
      aria-label="Unviewed entries"
    >
      NEW
    </span>
  );
}
