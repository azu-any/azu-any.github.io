"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { UI_COPY } from "@/data/translations";
import { BrandLogo } from "@/components/BrandLogo";
import { ConnectModal } from "@/components/ConnectModal";

export function SiteNav() {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = UI_COPY[lang].nav;
  const [connectOpen, setConnectOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <header>
      <nav className="draft-nav" aria-label={copy.primaryLabel}>
        <Link
          href="/#hero"
          aria-label={copy.homeLabel}
          className="inline-flex items-center gap-3 justify-self-start"
        >
          <BrandLogo className="h-7 w-7 shrink-0" />
          <span className="text-[13px] font-bold tracking-[0.14em] text-ink">
            {SITE_META.brand}
          </span>
        </Link>

        <div className="draft-nav-links text-ink">
          <Link href="/#work">{copy.projects}</Link>
          <Link href="/#experience">{copy.experience}</Link>
          <Link href="/#journey">{copy.about}</Link>
        </div>

        <div className="flex items-center gap-2 justify-self-end sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? copy.switchToLight : copy.switchToDark
            }
            aria-pressed={theme === "dark"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-ink transition-colors hover:border-[var(--teal)] hover:text-[var(--teal-dark)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`cursor-pointer rounded-full border-0 px-2.5 py-1.5 transition-colors ${
                lang === "en"
                  ? "bg-ink text-[var(--paper)]"
                  : "bg-transparent text-[var(--muted)] hover:text-ink"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("es")}
              aria-pressed={lang === "es"}
              className={`cursor-pointer rounded-full border-0 px-2.5 py-1.5 transition-colors ${
                lang === "es"
                  ? "bg-ink text-[var(--paper)]"
                  : "bg-transparent text-[var(--muted)] hover:text-ink"
              }`}
            >
              ES
            </button>
          </div>

          <button
            ref={triggerRef}
            type="button"
            className="draft-connect-btn border-0"
            onClick={() => setConnectOpen(true)}
          >
            <span>{copy.connect}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <ConnectModal
        open={connectOpen}
        onClose={() => {
          setConnectOpen(false);
          requestAnimationFrame(() => triggerRef.current?.focus());
        }}
      />
    </header>
  );
}
