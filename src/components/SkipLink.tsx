"use client";

import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

export function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:font-semibold focus:text-surface"
    >
      {UI_COPY[lang].skipLink}
    </a>
  );
}
