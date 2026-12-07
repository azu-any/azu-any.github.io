"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { JOURNEY_STAGES, JOURNEY_STORY } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { getJourneyStages, UI_COPY } from "@/data/translations";
import { JIGSAW_PATH } from "@/components/PuzzleIcons";
import { PueblaMapModal } from "@/components/PueblaMapModal";

// Sparse twinkling background puzzle pieces around the Azuany Mila identity canvas
const TWINKLE_PIECES = [
  { top: "10%", left: "7%", size: 28, rotate: -14, filled: true, color: "#c9b9ea", duration: "6.4s", delay: "0s" },
  { top: "16%", left: "22%", size: 20, rotate: 18, filled: false, color: "#15968b", duration: "7.8s", delay: "-2.1s" },
  { top: "12%", right: "18%", size: 24, rotate: 11, filled: true, color: "#b9e3db", duration: "6.9s", delay: "-3.8s" },
  { top: "22%", right: "7%", size: 32, rotate: -22, filled: false, color: "#9e87d4", duration: "8.2s", delay: "-1.4s" },
  { top: "48%", left: "5%", size: 22, rotate: 24, filled: false, color: "rgba(40,36,58,0.42)", duration: "7.2s", delay: "-4.6s" },
  { top: "54%", right: "6%", size: 26, rotate: -10, filled: true, color: "#f6df9e", duration: "6.1s", delay: "-2.9s" },
  { top: "78%", left: "9%", size: 30, rotate: 14, filled: true, color: "#bce6de", duration: "7.6s", delay: "-5.2s" },
  { top: "84%", left: "24%", size: 19, rotate: -18, filled: false, color: "#15968b", duration: "6.8s", delay: "-0.9s" },
  { top: "82%", right: "22%", size: 24, rotate: 20, filled: true, color: "#ddd3f4", duration: "8.4s", delay: "-3.3s" },
  { top: "76%", right: "8%", size: 22, rotate: -12, filled: false, color: "rgba(40,36,58,0.38)", duration: "7.1s", delay: "-1.8s" },
] as const;

// Soft, rounder puzzle-piece silhouettes for the corner title & description badges
const TITLE_PIECE_PATH =
  "M 26 16 L 72 16 C 72 16 66 2 90 2 C 114 2 108 16 108 16 L 150 16 A 20 20 0 0 1 170 36 L 170 38 C 170 38 186 33 186 50 C 186 67 170 62 170 62 L 170 64 A 20 20 0 0 1 150 84 L 26 84 A 20 20 0 0 1 6 64 L 6 36 A 20 20 0 0 1 26 16 Z";

const DESC_PIECE_PATH =
  "M 38 16 L 104 16 C 104 16 98 2 126 2 C 154 2 148 16 148 16 L 224 16 A 22 22 0 0 1 246 38 L 246 68 A 22 22 0 0 1 224 90 L 38 90 A 22 22 0 0 1 16 68 L 16 64 C 16 64 1 69 1 52 C 1 35 16 40 16 40 L 16 38 A 22 22 0 0 1 38 16 Z";

const CORNER_TINTS_LIGHT = [
  { titleFill: "#eee9f7", descFill: "#faf9f6", bg: "bg-[#f3f0fa]" },
  { titleFill: "#dcefeb", descFill: "#fdf9ee", bg: "bg-[#ebf6f3]" },
  { titleFill: "#fdf2d8", descFill: "#faf9f6", bg: "bg-[#f8f4e9]" },
  { titleFill: "#e4effb", descFill: "#f7f4fc", bg: "bg-[#edf4fb]" },
] as const;

const CORNER_TINTS_DARK = [
  { titleFill: "#211c33", descFill: "#171422", bg: "bg-[#181524]" },
  { titleFill: "#18242b", descFill: "#181524", bg: "bg-[#151b24]" },
  { titleFill: "#231d32", descFill: "#171422", bg: "bg-[#1b1726]" },
  { titleFill: "#191e30", descFill: "#181524", bg: "bg-[#161927]" },
] as const;

export function JourneySection() {
  const clipId = useId().replace(/:/g, "");
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const copy = UI_COPY[lang].journey;
  const stages = getJourneyStages(lang);
  const cornerTints = isDark ? CORNER_TINTS_DARK : CORNER_TINTS_LIGHT;
  const identityRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [visibleSteps, setVisibleSteps] = useState<Record<string, boolean>>({});
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const mapTriggerRef = useRef<HTMLButtonElement>(null);
  // Continuous signed parallax (-1 entering bottom -> 0 centered -> +1 exiting top)
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const el = identityRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setParallax(0);
      return;
    }

    let rafId = 0;
    const update = () => {
      setIsMobile(window.innerWidth < 768);
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const center = rect.top + rect.height / 2;
      // -1 when below viewport center, 0 at exact viewport center, +1 when above center
      const raw = (vh / 2 - center) / (vh * 0.75);
      setParallax(Math.max(-1.2, Math.min(1.2, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const all: Record<string, boolean> = {};
      JOURNEY_STAGES.forEach((s) => {
        all[s.step] = true;
      });
      setVisibleSteps(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const step = (entry.target as HTMLElement).dataset.step;
            if (step) {
              setVisibleSteps((prev) =>
                prev[step] ? prev : { ...prev, [step]: true },
              );
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );

    cardRefs.current.forEach((node) => {
      if (!node) return;
      const step = node.dataset.step;
      if (step && node.getBoundingClientRect().top < window.innerHeight * 0.92) {
        setVisibleSteps((prev) => ({ ...prev, [step]: true }));
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Distinct scroll speeds: Azuany drifts faster up-left, portrait moves slowly, Mila drifts faster down-right
  const xScale = isMobile ? 0.35 : 1;
  const yScale = isMobile ? 0.65 : 1;
  const firstX = parallax * -52 * xScale;
  const firstY = parallax * -62 * yScale;
  const portraitY = parallax * 20 * yScale;
  const portraitRotate = parallax * -4.5;
  const lastX = parallax * 56 * xScale;
  const lastY = parallax * 66 * yScale;

  return (
    <section id="journey" aria-labelledby="journey-heading">
      {/* Multi-speed Parallax Identity Divider: oversized borderless jigsaw portrait overlapped by Azuany / Mila */}
      <div ref={identityRef} className="draft-identity">
        {/* Sparse, casually twinkling background puzzle pieces (solid & outline) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {TWINKLE_PIECES.map((piece, idx) => (
            <svg
              key={idx}
              viewBox="-6 -6 112 112"
              width={piece.size}
              height={piece.size}
              className="identity-twinkle-piece"
              style={{
                top: piece.top,
                left: "left" in piece ? piece.left : undefined,
                right: "right" in piece ? piece.right : undefined,
                animationDuration: piece.duration,
                animationDelay: piece.delay,
                ["--twinkle-rot" as string]: `${piece.rotate}deg`,
              }}
            >
              <path
                d={JIGSAW_PATH}
                fill={piece.filled ? piece.color : "none"}
                stroke={piece.filled ? "none" : piece.color}
                strokeWidth={piece.filled ? undefined : 5}
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>

        <div className="draft-identity-stage">
          <span
            aria-hidden="true"
            className="draft-identity-word first"
            style={{
              transform: `translate3d(${firstX}px, ${firstY}px, 0)`,
            }}
          >
            Azuany
          </span>

          <div
            className="draft-identity-portrait-wrap"
            style={{
              transform: `translate3d(0, ${portraitY}px, 0) rotate(${portraitRotate}deg)`,
            }}
          >
            <div className="draft-identity-portrait">
              <svg
                viewBox="-6 -6 112 112"
                role="img"
                aria-label={copy.portraitAlt}
                className="h-full w-full overflow-visible"
              >
                <title>{copy.portraitAlt}</title>
                <defs>
                  <clipPath id={`${clipId}-id`} clipPathUnits="userSpaceOnUse">
                    <path d={JIGSAW_PATH} />
                  </clipPath>
                </defs>
                <g clipPath={`url(#${clipId}-id)`}>
                  <image
                    href={JOURNEY_STORY.portraitSrc}
                    x="-8"
                    y="-8"
                    width="116"
                    height="126"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </g>
              </svg>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="draft-identity-word last"
            style={{
              transform: `translate3d(${lastX}px, ${lastY}px, 0)`,
            }}
          >
            Mila
          </span>
        </div>
      </div>

      {/* Minimal Centered Journey & Outside-Tech Corner-Puzzle Gallery */}
      <div className="draft-gallery">
        <div className="mx-auto w-full max-w-[1240px]">
          <div className="mx-auto mb-16 max-w-[660px] text-center">
            <h2
              id="journey-heading"
              className="text-[clamp(2.6rem,4.4vw,3.8rem)] font-semibold tracking-[-0.04em] text-ink"
            >
              {copy.heading}
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.75] text-[var(--muted)]">
              {copy.bioBeforeCity}
              <button
                ref={mapTriggerRef}
                type="button"
                onClick={() => setMapOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1 border-b border-dashed border-[var(--teal-dark)] bg-transparent p-0 font-semibold text-[var(--teal-dark)] transition-colors hover:border-ink hover:text-ink"
              >
                <span>{copy.cityLabel}</span>
                <MapPin className="inline h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {copy.bioAfterCity}
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[var(--muted-soft)]">
              {copy.bioParagraph2}
            </p>
          </div>

          {/* Outside tech: photo canvases with corner puzzle pieces for title & description */}
          <div className="outside-grid">
            {stages.map((stage, index) => {
              const tint = cornerTints[index % cornerTints.length];
              const showPhoto = Boolean(
                stage.image && !missingImages[stage.step],
              );
              return (
                <article
                  key={stage.step}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  data-step={stage.step}
                  data-visible={Boolean(visibleSteps[stage.step])}
                  className="outside-card group"
                >
                  {/* Full-bleed rounded photo canvas */}
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[var(--line)] shadow-[0_18px_42px_rgba(40,36,58,0.06)] ${tint.bg}`}
                  >
                    {showPhoto ? (
                      <img
                        src={stage.image}
                        alt={stage.imageAlt ?? `${stage.verb} — ${stage.title}`}
                        loading="lazy"
                        onError={() =>
                          setMissingImages((prev) => ({
                            ...prev,
                            [stage.step]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute left-[26%] top-[22%] aspect-square h-[52%] rounded-full border border-teal/70"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -left-[10%] top-1/2 h-[1px] w-[120%] -rotate-[28deg] bg-[var(--line)]"
                        />
                      </>
                    )}
                  </div>

                  {/* Top-left corner puzzle piece: title */}
                  <div className="outside-piece-title">
                    <svg
                      viewBox="0 0 190 90"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_10px_22px_rgba(40,36,58,0.16)]"
                    >
                      <path
                        d={TITLE_PIECE_PATH}
                        fill={tint.titleFill}
                        stroke={
                          isDark
                            ? "rgba(245, 242, 251, 0.16)"
                            : "rgba(40, 36, 58, 0.14)"
                        }
                        strokeWidth="1.25"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-center pl-2 pr-5 pt-2.5">
                      <h3 className="text-[15px] font-bold tracking-[0.02em] text-ink sm:text-[16px]">
                        {stage.verb}
                      </h3>
                    </div>
                  </div>

                  {/* Bottom-right corner puzzle piece: description */}
                  <div className="outside-piece-desc">
                    <svg
                      viewBox="0 0 254 96"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_12px_26px_rgba(40,36,58,0.18)]"
                    >
                      <path
                        d={DESC_PIECE_PATH}
                        fill={tint.descFill}
                        stroke={
                          isDark
                            ? "rgba(245, 242, 251, 0.16)"
                            : "rgba(40, 36, 58, 0.14)"
                        }
                        strokeWidth="1.25"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="relative z-10 pl-7 pr-5 pt-3 text-[12.5px] font-medium leading-[1.45] text-[var(--ink-soft)] sm:text-[13px]">
                      {stage.title}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      <PueblaMapModal
        open={mapOpen}
        onClose={() => {
          setMapOpen(false);
          requestAnimationFrame(() => mapTriggerRef.current?.focus());
        }}
      />
    </section>
  );
}
