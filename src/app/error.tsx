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
          Error
        </p>
        <h1 className="font-display text-5xl font-bold text-[var(--rpg-gold)]">500</h1>
        <h2 className="font-display text-lg font-bold text-[var(--rpg-ink)]">
          Something went wrong
        </h2>
        <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
          This page failed to load. Try again or go back to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button type="button" onClick={() => reset()}>
            Try again
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
