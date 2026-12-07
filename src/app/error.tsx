"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[var(--rpg-bg)] px-4 py-12 text-[var(--rpg-ink)]">
      <div className="rpg-window-gilded w-full max-w-md space-y-4 p-6 text-center">
        <p className="font-micro text-[10px] uppercase tracking-widest text-[var(--rpg-gold)]">
          System Interrupt
        </p>
        <h1 className="font-display text-5xl font-bold text-[var(--rpg-gold)]">500</h1>
        <h2 className="font-display text-lg font-bold text-[var(--rpg-ink)]">
          Encounter Interrupted
        </h2>
        <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
          Something failed while rendering this realm. Retry the action or return to the main portfolio.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button type="button" onClick={() => reset()}>
            Retry Quest
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Return to Realm</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
