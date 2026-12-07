"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className = "", showLabel = true }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);

    if (nextDark) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch (e) {}
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch (e) {}
    }
  };

  if (!mounted) {
    return (
      <button
        type="button"
        disabled
        aria-label="Toggle realm theme"
        className={`inline-flex min-h-[44px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--rpg-border)] bg-[var(--rpg-surface)] px-2.5 text-xs font-medium text-[var(--rpg-ink)] opacity-80 ${className}`}
      >
        <Sun className="h-3.5 w-3.5 text-[var(--rpg-gold)]" aria-hidden="true" />
        {showLabel && <span>Parchment</span>}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to Parchment Light Theme" : "Switch to Midnight Dark Fantasy Theme"}
      title={isDark ? "Switch to Parchment Light Theme" : "Switch to Midnight Dark Fantasy Theme"}
      className={`inline-flex min-h-[44px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--rpg-border)] bg-[var(--rpg-surface)] px-2.5 text-xs font-medium text-[var(--rpg-ink)] transition-colors hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--rpg-focus)] focus-visible:outline-offset-2 ${className}`}
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5 shrink-0 text-[var(--rpg-gold)]" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 shrink-0 text-[var(--rpg-gold)]" aria-hidden="true" />
      )}
      {showLabel && <span>{isDark ? "Parchment" : "Midnight"}</span>}
    </button>
  );
}
