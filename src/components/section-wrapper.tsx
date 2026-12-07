"use client";

import type { ReactNode } from 'react';
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionWrapper({
  id,
  eyebrow,
  title,
  description,
  meta,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-12 md:py-16", className)}
    >
      <div className="mb-7 space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1.5">
            {eyebrow && (
              <p className="font-micro text-[10px] sm:text-[11px] uppercase tracking-widest text-[var(--rpg-gold)]">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide text-[var(--rpg-ink)]">
              {title}
            </h2>
          </div>
          {meta && <div className="shrink-0">{meta}</div>}
        </div>

        {description && (
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--rpg-ink-soft)]">
            {description}
          </p>
        )}

        <div className="rpg-divider" aria-hidden="true" />
      </div>

      <div>{children}</div>
    </section>
  );
}
