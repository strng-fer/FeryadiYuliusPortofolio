"use client";

import type { ReactNode } from 'react';
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion";

// Full class names so Tailwind keeps them.
const TONES = ['tone-blue', 'tone-violet', 'tone-coral', 'tone-teal', 'tone-amber', 'tone-pink', 'tone-sky'] as const;

type SectionProps = {
  id: string;
  /** Two-digit section number, e.g. "01". */
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionWrapper({
  id,
  index,
  eyebrow,
  title,
  description,
  meta,
  children,
  className,
}: SectionProps) {
  const toneIdx = index ? (parseInt(index, 10) - 1 + TONES.length) % TONES.length : 0;
  const tone = TONES[Number.isNaN(toneIdx) ? 0 : toneIdx];

  return (
    <section id={id} className={cn("scroll-mt-24 py-14 md:py-20", tone, className)}>
      <Reveal className="mb-9 grid grid-cols-1 gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-10">
        <div className="space-y-3">
          {(index || eyebrow) && (
            <p className="flex items-center gap-2.5 font-code text-xs font-medium text-[var(--rpg-ink-soft)]">
              {index && <span className="tone-chip rounded-full px-2 py-0.5">{index}</span>}
              {eyebrow && <span>{eyebrow}</span>}
            </p>
          )}
          <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--rpg-ink)]">
            {title}
          </h2>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          {description && (
            <p className="max-w-md text-[15px] leading-relaxed text-[var(--rpg-ink-soft)] md:text-right">
              {description}
            </p>
          )}
          {meta && <div>{meta}</div>}
        </div>
      </Reveal>

      <Reveal delay={0.08}>{children}</Reveal>
    </section>
  );
}
