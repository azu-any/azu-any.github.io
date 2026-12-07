"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { UI_COPY } from "@/data/translations";

interface PueblaMapModalProps {
  open: boolean;
  onClose: () => void;
}

export function PueblaMapModal({ open, onClose }: PueblaMapModalProps) {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const copy = UI_COPY[lang].pueblaModal;
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [flightKey, setFlightKey] = useState(0);

  useEffect(() => {
    if (!open) return;
    setFlightKey((k) => k + 1);
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="puebla-modal-title"
      className="fixed inset-0 z-[150] flex items-center justify-center bg-[rgba(40,36,58,0.42)] p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="puebla-modal-card relative w-full max-w-[560px] overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--paper)] p-6 shadow-[0_32px_80px_rgba(5,4,12,0.38)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--teal-dark)]">
              19.04° N, 98.21° W
            </p>
            <h3
              id="puebla-modal-title"
              className="mt-1 text-[22px] font-semibold tracking-[-0.03em] text-ink"
            >
              {copy.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label={copy.closeLabel}
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-ink transition-colors hover:border-teal hover:bg-teal hover:text-[#13101c]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Minimalist illustrated map of Mexico with animated plane landing in Puebla */}
        <div
          className={`relative mt-5 overflow-hidden rounded-2xl border border-[var(--line)] ${
            isDark ? "bg-[#142327]" : "bg-[#eaf5f3]"
          }`}
        >
          <svg
            key={flightKey}
            viewBox="0 0 460 300"
            role="img"
            aria-label={copy.mapAlt}
            className="block h-auto w-full"
          >
            <title>{copy.mapTitle}</title>

            {/* Subtle latitude/longitude grid */}
            <g
              stroke={
                isDark ? "rgba(245, 242, 251, 0.06)" : "rgba(40, 36, 58, 0.05)"
              }
              strokeWidth="1"
            >
              <line x1="0" y1="75" x2="460" y2="75" />
              <line x1="0" y1="150" x2="460" y2="150" />
              <line x1="0" y1="225" x2="460" y2="225" />
              <line x1="115" y1="0" x2="115" y2="300" />
              <line x1="230" y1="0" x2="230" y2="300" />
              <line x1="345" y1="0" x2="345" y2="300" />
            </g>

            {/* Stylized minimalist silhouette of Mexico (Baja + mainland + Yucatán) */}
            <path
              d="M 52 50 L 90 54 L 104 68 L 132 76 L 164 62 L 198 66 L 222 88 L 246 112 L 264 114 L 266 146 L 284 182 L 310 198 L 344 190 L 368 170 L 398 164 L 414 176 L 404 204 L 386 220 L 366 226 L 350 248 L 326 244 L 298 228 L 266 222 L 234 212 L 204 196 L 178 176 L 154 148 L 128 118 L 106 94 L 94 118 L 108 148 L 116 172 L 106 176 L 90 144 L 74 106 L 56 76 Z"
              fill={isDark ? "#231e34" : "#faf7ee"}
              stroke={
                isDark ? "rgba(217, 211, 228, 0.3)" : "rgba(40, 36, 58, 0.22)"
              }
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Soft highlight halo around Puebla state region */}
            <circle
              cx="272"
              cy="196"
              r="24"
              fill={
                isDark
                  ? "rgba(201, 185, 234, 0.22)"
                  : "rgba(201, 185, 234, 0.34)"
              }
            />

            {/* Curved flight path approaching Puebla from the northwest */}
            <path
              d="M 46 38 Q 168 78 272 196"
              fill="none"
              stroke={isDark ? "#46d6c8" : "#15968b"}
              strokeWidth="1.8"
              strokeDasharray="5 5"
              strokeLinecap="round"
              className="puebla-flight-path"
            />

            {/* Landing ripple rings at Puebla (19.04° N, 98.21° W) */}
            <circle
              cx="272"
              cy="196"
              r="7"
              fill="none"
              stroke={isDark ? "#46d6c8" : "#15968b"}
              strokeWidth="1.6"
              className="puebla-landing-ring"
            />
            <circle
              cx="272"
              cy="196"
              r="5"
              fill={isDark ? "#46d6c8" : "#15968b"}
              stroke={isDark ? "#171422" : "#faf9f6"}
              strokeWidth="2"
            />

            {/* Puebla label */}
            <g transform="translate(284 202)">
              <rect
                x="0"
                y="-13"
                width="62"
                height="21"
                rx="10.5"
                fill={isDark ? "#f5f2fb" : "#28243a"}
              />
              <text
                x="31"
                y="1"
                textAnchor="middle"
                fill={isDark ? "#171422" : "#faf9f6"}
                fontSize="10"
                fontWeight="700"
                letterSpacing="0.06em"
              >
                PUEBLA
              </text>
            </g>

            {/* Small airplane following the curved path and landing smoothly on Puebla */}
            <g className="puebla-plane">
              <path
                d="M 10 0 L -6 -6 L -3 -1 L -9 -3 L -9 3 L -3 1 L -6 6 Z"
                fill={isDark ? "#f5f2fb" : "#28243a"}
                stroke={isDark ? "#171422" : "#faf9f6"}
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] leading-[1.5] text-[var(--muted)]">
            {copy.caption}
          </p>
          <button
            type="button"
            onClick={() => setFlightKey((k) => k + 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-teal hover:text-[var(--teal-dark)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>{copy.replay}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
