"use client";

import { useEffect } from "react";

export function ThemeSync() {
  useEffect(() => {
    const applyStoredTheme = () => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem("theme");
      } catch (e) {}

      if (stored === "light") {
        document.documentElement.classList.remove("dark");
      } else {
        document.documentElement.classList.add("dark");
      }
    };

    applyStoredTheme();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === "theme") {
        applyStoredTheme();
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return null;
}
