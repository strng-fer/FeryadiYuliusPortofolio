"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[var(--rpg-bg)] px-4 py-12 text-[var(--rpg-ink)]">
      <div className="rpg-window-gilded w-full max-w-md space-y-4 p-6 text-center">
        <p className="font-micro text-[10px] uppercase tracking-widest text-[var(--rpg-gold)]">
          {t.error.label}
        </p>
        <h1 className="font-display text-5xl font-bold text-[var(--rpg-gold)]">500</h1>
        <h2 className="font-display text-lg font-bold text-[var(--rpg-ink)]">
          {t.error.title}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
          {t.error.body}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button type="button" onClick={() => reset()}>
            {t.error.retry}
          </Button>
          <Button asChild variant="outline">
            <Link href="/">{t.error.home}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
