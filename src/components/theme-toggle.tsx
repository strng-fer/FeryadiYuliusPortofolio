"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useT } from "@/lib/i18n";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const t = useT();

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
        aria-label={t.theme.toggle}
        className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center gap-1.5 rounded-lg border border-[var(--rpg-border)] bg-[var(--rpg-surface)] px-2.5 text-xs font-medium text-[var(--rpg-ink)] opacity-80 ${className}`}
      >
        <Moon className="h-4 w-4" aria-hidden="true" />
        {showLabel && <span>{t.theme.dark}</span>}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? t.theme.toLight : t.theme.toDark}
      title={isDark ? t.theme.toLight : t.theme.toDark}
      className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center gap-1.5 rounded-lg border border-[var(--rpg-border)] bg-[var(--rpg-surface)] px-2.5 text-xs font-medium text-[var(--rpg-ink)] transition-colors hover:border-[var(--rpg-border-hi)] hover:bg-[var(--rpg-inset)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--rpg-focus)] focus-visible:outline-offset-2 ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {showLabel && <span>{isDark ? t.theme.light : t.theme.dark}</span>}
    </button>
  );
}
