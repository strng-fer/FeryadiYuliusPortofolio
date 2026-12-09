"use client";

import { cn } from '@/lib/utils';

interface RetroNotificationBadgeProps {
  isVisible: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function RetroNotificationBadge({
  isVisible,
  className,
  size = 'md',
}: RetroNotificationBadgeProps) {
  if (!isVisible) return null;

  const badgeSize = {
    sm: 'px-1.5 py-0.5 text-[9px]',
    md: 'px-2 py-0.5 text-[10px]',
    lg: 'px-2.5 py-1 text-[11px]',
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md bg-gradient-to-r from-[#e11d48] to-[#c026d3] font-micro font-bold uppercase leading-none text-[#ffffff]",
        badgeSize[size],
        className
      )}
    >
      NEW
    </span>
  );
}
