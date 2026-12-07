"use client";

import { useId, useState } from "react";
import { ArrowDown } from "lucide-react";
import { HERO_DATA } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { UI_COPY } from "@/data/translations";

// Four interior (non-border) puzzle pieces: every outer edge also has a jigsaw tab or socket,
// symbolizing that the puzzle is ongoing rather than boxed in.
const PIECE_TL =
  "M 40 40 L 104 40 C 104 40 96 72 125 72 C 154 72 146 40 146 40 L 210 40 L 210 104 C 210 104 242 96 242 125 C 242 154 210 146 210 146 L 210 210 L 146 210 C 146 210 154 178 125 178 C 96 178 104 210 104 210 L 40 210 L 40 146 C 40 146 8 154 8 125 C 8 96 40 104 40 104 Z";

const PIECE_TR =
  "M 210 40 L 274 40 C 274 40 266 8 295 8 C 324 8 316 40 316 40 L 380 40 L 380 104 C 380 104 348 96 348 125 C 348 154 380 146 380 146 L 380 210 L 316 210 C 316 210 324 242 295 242 C 266 242 274 210 274 210 L 210 210 L 210 146 C 210 146 242 154 242 125 C 242 96 210 104 210 104 Z";

const PIECE_BL =
  "M 40 210 L 104 210 C 104 210 96 178 125 178 C 154 178 146 210 146 210 L 210 210 L 210 274 C 210 274 178 266 178 295 C 178 324 210 316 210 316 L 210 380 L 146 380 C 146 380 154 412 125 412 C 96 412 104 380 104 380 L 40 380 L 40 316 C 40 316 72 324 72 295 C 72 266 40 274 40 274 Z";

const PIECE_BR =
  "M 210 210 L 274 210 C 274 210 266 242 295 242 C 324 242 316 210 316 210 L 380 210 L 380 274 C 380 274 412 266 412 295 C 412 324 380 316 380 316 L 380 380 L 316 380 C 316 380 324 348 295 348 C 266 348 274 380 274 380 L 210 380 L 210 316 C 210 316 178 324 178 295 C 178 266 210 274 210 274 Z";

const FIXED_PIECES = [
  { id: "tl", d: PIECE_TL },
  { id: "bl", d: PIECE_BL },
  { id: "br", d: PIECE_BR },
] as const;

export function HeroSection() {
  const uid = useId().replace(/:/g, "");
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const copy = UI_COPY[lang].hero;
  const [locked, setLocked] = useState(false);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="draft-hero"
    >
      <div className="draft-hero-content">
        <div className="hero-perspective">
          <p className="hero-fade-rise delay-eyebrow text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
            {copy.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 max-w-[14ch] text-[clamp(2.65rem,4.6vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ink"
          >
            <span className="hero-line-reveal delay-1">{copy.line1}</span>
            <span className="hero-line-reveal delay-2">{copy.line2}</span>
          </h1>

          <p className="hero-fade-rise delay-intro mt-7 max-w-[48ch] text-[clamp(1rem,1.35vw,1.2rem)] leading-[1.65] text-[var(--muted)]">
            {copy.intro}
          </p>

          <div className="hero-fade-rise delay-cta relative mt-10 inline-block">
            <a
              href="#work"
              id="hero-primary-action"
              className="hero-cta-link relative z-10 inline-flex items-center gap-5 overflow-visible rounded-full border border-[var(--line)] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-ink transition-all duration-300"
            >
              <span
                aria-hidden="true"
                className="hero-cta-sun-sheen pointer-events-none absolute"
              />
              <span className="relative z-10">{copy.cta}</span>
              <ArrowDown
                className="relative z-10 h-3.5 w-3.5 text-teal-ink transition-transform duration-300"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* 4 interior puzzle pieces (tabs & sockets on outer edges too): 3 connected, 4th poised to click home */}
        <button
          id="hero-puzzle-stage"
          type="button"
          aria-pressed={locked}
          aria-label={locked ? copy.puzzleLocked : copy.puzzleOpen}
          onClick={() => setLocked((prev) => !prev)}
          data-locked={locked}
          className="draft-hero-puzzle hero-fade-rise delay-puzzle group mx-auto block w-full max-w-[450px] border-0 bg-transparent p-0 text-left focus-visible:outline-offset-8"
        >
          <svg
            viewBox="-4 -4 448 430"
            aria-hidden="true"
            className="w-full overflow-visible"
          >
            <defs>
              {FIXED_PIECES.map((piece) => (
                <clipPath
                  key={piece.id}
                  id={`${uid}-${piece.id}`}
                  clipPathUnits="userSpaceOnUse"
                >
                  <path d={piece.d} />
                </clipPath>
              ))}
              <clipPath id={`${uid}-tr`} clipPathUnits="userSpaceOnUse">
                <path d={PIECE_TR} />
              </clipPath>
              <filter
                id={`${uid}-float`}
                x="-15%"
                y="-15%"
                width="135%"
                height="135%"
              >
                <feDropShadow
                  dx="0"
                  dy="10"
                  stdDeviation="10"
                  floodColor="#28243a"
                  floodOpacity="0.14"
                />
              </filter>
            </defs>

            {/* Soft recess showing where the 4th piece belongs */}
            <path
              d={PIECE_TR}
              fill={
                isDark
                  ? "rgba(60, 199, 186, 0.2)"
                  : "rgba(220, 239, 235, 0.72)"
              }
              stroke="none"
              className="hero-slot-guide"
            />

            {/* Three seamlessly connected interior puzzle pieces */}
            {FIXED_PIECES.map((piece) => (
              <g key={piece.id}>
                <g clipPath={`url(#${uid}-${piece.id})`}>
                  <rect
                    x="0"
                    y="0"
                    width="420"
                    height="420"
                    fill={isDark ? "#201c2e" : "#faf9f6"}
                  />
                  <image
                    href={HERO_DATA.portraitSrc}
                    x="6"
                    y="-28"
                    width="408"
                    height="470"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </g>
                <path
                  d={piece.d}
                  fill="none"
                  stroke={
                    isDark
                      ? "rgba(245, 242, 251, 0.28)"
                      : "rgba(40, 36, 58, 0.22)"
                  }
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* 4th interior piece: gently lifted & angled at rest, glides seamlessly into place on hover or click */}
            <g
              className="draft-final-piece"
              filter={locked ? undefined : `url(#${uid}-float)`}
            >
              <g clipPath={`url(#${uid}-tr)`}>
                <rect
                  x="0"
                  y="0"
                  width="420"
                  height="420"
                  fill={isDark ? "#201c2e" : "#faf9f6"}
                />
                <image
                  href={HERO_DATA.portraitSrc}
                  x="6"
                  y="-28"
                  width="408"
                  height="470"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
              <path
                d={PIECE_TR}
                fill="none"
                stroke={
                  isDark
                    ? "rgba(70, 214, 200, 0.78)"
                    : "rgba(21, 150, 139, 0.55)"
                }
                strokeWidth="1.4"
                strokeLinejoin="round"
                className="draft-final-piece-stroke"
              />
            </g>
          </svg>
        </button>
      </div>
    </section>
  );
}
