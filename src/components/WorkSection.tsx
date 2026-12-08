"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import {
  getDisciplines,
  getFeaturedProjects,
  getMoreProjects,
  UI_COPY,
} from "@/data/translations";

const PASTEL_FILLS_LIGHT = [
  "#ece5fb", // soft lilac
  "#d9f1eb", // seafoam mint
  "#fcf0d6", // warm butter
  "#e2effb", // airy sky
] as const;

const PASTEL_FILLS_DARK = [
  "#1e192e", // deep twilight plum
  "#172229", // midnight slate-teal
  "#211b2d", // warm twilight plum
  "#191d2e", // dusk indigo-plum
] as const;

// Shape 1: classic square interior puzzle silhouette (3 tabs + 1 right socket)
const SQUARE_PUZZLE_PATH =
  "M 32 32 L 88 32 C 88 32 82 10 110 10 C 138 10 132 32 132 32 L 172 32 A 16 16 0 0 1 188 48 L 188 88 C 188 88 166 82 166 110 C 166 138 188 132 188 132 L 188 172 A 16 16 0 0 1 172 188 L 132 188 C 132 188 138 210 110 210 C 82 210 88 188 88 188 L 32 188 L 32 132 C 32 132 10 138 10 110 C 10 82 32 88 32 88 Z";

// Shape 2: distinct landscape interior puzzle silhouette (top & bottom sockets, left & right tabs)
const WIDE_PUZZLE_PATH =
  "M 34 26 L 96 26 C 96 26 90 48 120 48 C 150 48 144 26 144 26 L 190 26 A 16 16 0 0 1 206 42 L 206 78 C 206 78 230 72 230 100 C 230 128 206 122 206 122 L 206 158 A 16 16 0 0 1 190 174 L 144 174 C 144 174 150 152 120 152 C 90 152 96 174 96 174 L 50 174 A 16 16 0 0 1 34 158 L 34 122 C 34 122 10 128 10 100 C 10 72 34 78 34 78 L 34 42 A 16 16 0 0 1 50 26 Z";

function PuzzlePreviewGraphic({
  project,
  fillHex,
  secondaryFillHex,
  isDark,
  compact = false,
}: {
  project: ProjectItem;
  fillHex: string;
  secondaryFillHex: string;
  isDark: boolean;
  compact?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const strokeInk = isDark ? "#e9e4f5" : "#28243a";
  const strokeTeal = isDark ? "#46d6c8" : "#15968b";
  const cardFill = isDark ? "#181524" : "#fcfbff";
  const accentFill = isDark ? "#1c3638" : "#dcefeb";
  const rimStroke = isDark
    ? "rgba(245, 242, 251, 0.18)"
    : "rgba(40, 36, 58, 0.16)";

  return (
    <div
      className={`relative ${
        compact ? "h-[290px] w-[320px]" : "h-[450px] w-[460px] max-w-full"
      }`}
    >
      {/* Primary puzzle piece (top-left, square form, gently tilted -4deg) */}
      <div
        key={`${project.id}-primary`}
        className="work-preview-snap-a absolute left-0 top-0 z-10 aspect-square w-[66%]"
      >
        <svg
          viewBox="0 0 220 220"
          role="img"
          aria-label={project.imageAlt ?? project.name}
          className="h-full w-full overflow-visible drop-shadow-[0_18px_34px_rgba(40,36,58,0.16)]"
        >
          <title>{project.imageAlt ?? project.name}</title>
          <defs>
            <clipPath id={`${uid}-p1`} clipPathUnits="userSpaceOnUse">
              <path d={SQUARE_PUZZLE_PATH} />
            </clipPath>
          </defs>

          <path d={SQUARE_PUZZLE_PATH} fill={fillHex} />

          <g clipPath={`url(#${uid}-p1)`}>
            {project.image ? (
              <image
                href={project.image}
                x="6"
                y="6"
                width="208"
                height="208"
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              <g transform="translate(12 56)">
                {project.diagram === "abacus" && (
                  <>
                    <line x1="24" y1="12" x2="172" y2="12" stroke={strokeInk} strokeWidth="2" />
                    <line x1="24" y1="96" x2="172" y2="96" stroke={strokeInk} strokeWidth="2" />
                    {[48, 80, 112, 144].map((x, idx) => (
                      <g key={x}>
                        <line x1={x} y1="12" x2={x} y2="96" stroke={strokeInk} strokeWidth="1.5" />
                        <circle cx={x} cy={34 + idx * 8} r="7.5" fill={strokeTeal} stroke={strokeInk} strokeWidth="1.5" />
                        <circle cx={x} cy={72 - idx * 4} r="7.5" fill={cardFill} stroke={strokeInk} strokeWidth="1.5" />
                      </g>
                    ))}
                  </>
                )}
                {project.diagram === "pdf-tree" && (
                  <>
                    <rect x="24" y="16" width="54" height="74" rx="6" fill={cardFill} stroke={strokeInk} strokeWidth="1.5" />
                    <line x1="34" y1="34" x2="68" y2="34" stroke={strokeTeal} strokeWidth="2.5" />
                    <line x1="34" y1="50" x2="64" y2="50" stroke={strokeInk} strokeWidth="1.2" opacity="0.5" />
                    <line x1="34" y1="62" x2="60" y2="62" stroke={strokeInk} strokeWidth="1.2" opacity="0.5" />
                    <path d="M 86 53 L 106 53" stroke={strokeTeal} strokeWidth="1.6" strokeDasharray="3 3" />
                    <rect x="114" y="16" width="54" height="74" rx="6" fill={accentFill} stroke={strokeTeal} strokeWidth="1.5" />
                    <rect x="122" y="28" width="38" height="11" rx="3" fill={cardFill} />
                    <rect x="122" y="46" width="38" height="11" rx="3" fill={cardFill} />
                    <rect x="122" y="64" width="38" height="11" rx="3" fill={cardFill} />
                  </>
                )}
                {project.diagram === "quantum" && (
                  <>
                    {[30, 54, 78].map((y) => (
                      <line key={y} x1="22" y1={y} x2="174" y2={y} stroke={strokeInk} strokeWidth="1.5" />
                    ))}
                    <rect x="40" y="20" width="22" height="68" rx="5" fill={cardFill} stroke={strokeInk} strokeWidth="1.5" />
                    <rect x="80" y="20" width="38" height="68" rx="5" fill={strokeTeal} fillOpacity="0.22" stroke={strokeTeal} strokeWidth="1.5" />
                    <circle cx="148" cy="54" r="13" fill={cardFill} stroke={strokeInk} strokeWidth="1.5" />
                  </>
                )}
                {project.diagram === "readme" && (
                  <>
                    <rect x="28" y="8" width="140" height="92" rx="8" fill={cardFill} stroke={strokeInk} strokeWidth="1.5" />
                    <rect x="40" y="20" width="52" height="7" rx="3.5" fill={strokeTeal} />
                    <rect x="130" y="19" width="26" height="9" rx="4.5" fill={accentFill} stroke={strokeTeal} strokeWidth="1" />
                    <line x1="40" y1="38" x2="154" y2="38" stroke={strokeInk} strokeWidth="1.4" opacity="0.45" />
                    <line x1="40" y1="48" x2="138" y2="48" stroke={strokeInk} strokeWidth="1.4" opacity="0.45" />
                    <rect x="40" y="60" width="116" height="28" rx="5" fill={accentFill} stroke={strokeTeal} strokeWidth="1.2" />
                    <line x1="50" y1="71" x2="96" y2="71" stroke={strokeTeal} strokeWidth="1.6" />
                    <line x1="50" y1="80" x2="124" y2="80" stroke={strokeInk} strokeWidth="1.3" opacity="0.55" />
                  </>
                )}
              </g>
            )}
          </g>

          <path
            d={SQUARE_PUZZLE_PATH}
            fill="none"
            stroke={rimStroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Secondary puzzle piece (bottom-right, different landscape form, overlapped & tilted +5.5deg) */}
      <div
        key={`${project.id}-secondary`}
        className="work-preview-snap-b absolute bottom-0 right-0 z-20 aspect-[6/5] w-[65%]"
      >
        <svg
          viewBox="0 0 240 200"
          role={project.secondaryImage ? "img" : undefined}
          aria-label={
            project.secondaryImage
              ? (project.secondaryImageAlt ?? `${project.name} detail`)
              : undefined
          }
          aria-hidden={project.secondaryImage ? undefined : true}
          className="h-full w-full overflow-visible drop-shadow-[0_20px_38px_rgba(40,36,58,0.18)]"
        >
          {project.secondaryImage && (
            <title>{project.secondaryImageAlt ?? `${project.name} detail`}</title>
          )}
          <defs>
            <clipPath id={`${uid}-p2`} clipPathUnits="userSpaceOnUse">
              <path d={WIDE_PUZZLE_PATH} />
            </clipPath>
          </defs>

          <path d={WIDE_PUZZLE_PATH} fill={secondaryFillHex} />

          <g clipPath={`url(#${uid}-p2)`}>
            {project.secondaryImage ? (
              <image
                href={project.secondaryImage}
                x="6"
                y="18"
                width="228"
                height="164"
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              <g>
                <circle
                  cx="120"
                  cy="100"
                  r="34"
                  fill="none"
                  stroke={strokeTeal}
                  strokeWidth="1.5"
                  opacity="0.65"
                />
                <circle
                  cx="120"
                  cy="100"
                  r="12"
                  fill={strokeTeal}
                  opacity="0.22"
                />
                <line
                  x1="52"
                  y1="146"
                  x2="188"
                  y2="54"
                  stroke={strokeInk}
                  strokeWidth="1.2"
                  opacity="0.22"
                />
              </g>
            )}
          </g>

          <path
            d={WIDE_PUZZLE_PATH}
            fill="none"
            stroke={rimStroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function InteractiveProjectList({
  projects,
}: {
  projects: readonly ProjectItem[];
}) {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const copy = UI_COPY[lang].work;
  const opensNewTab = UI_COPY[lang].opensNewTab;
  const [activeIdx, setActiveIdx] = useState(0);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoverLockRef = useRef(false);

  // Scroll-synced progression: as you scroll down the list, whichever row crosses
  // the viewport sweet spot automatically clicks its puzzle pieces into view.
  useEffect(() => {
    let rafId = 0;

    const syncFromScroll = () => {
      if (hoverLockRef.current) return;
      if (window.innerWidth < 1024) return;
      const vh = window.innerHeight || 900;
      const targetY = vh * 0.46;

      let bestIdx = 0;
      let bestDist = Infinity;

      rowRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const rowCenter = rect.top + rect.height / 2;
        const dist = Math.abs(rowCenter - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const onScroll = () => {
      hoverLockRef.current = false;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [projects.length]);

  const safeIdx = activeIdx < projects.length ? activeIdx : 0;
  const activeProject = projects[safeIdx];
  const fills = isDark ? PASTEL_FILLS_DARK : PASTEL_FILLS_LIGHT;
  const activeFill = fills[safeIdx % fills.length];
  const activeSecondaryFill = fills[(safeIdx + 1) % fills.length];

  return (
    <div className="work-editorial-split">
      {/* Left column: airy hairline-separated editorial project list */}
      <div className="work-editorial-list">
        {projects.map((project, index) => {
          const isActive = index === safeIdx;
          const fillHex = fills[index % fills.length];
          const num = String(index + 1).padStart(2, "0");

          const rowInner = (
            <div className="flex w-full items-start justify-between gap-4">
              <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                <span
                  className={`shrink-0 text-[11px] font-semibold tabular-nums tracking-[0.12em] transition-colors ${
                    isActive ? "text-[var(--teal-dark)]" : "text-[var(--muted-soft)]"
                  }`}
                >
                  {num}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3
                      className={`work-row-title text-[clamp(1.3rem,2.1vw,1.8rem)] font-semibold leading-[1.15] tracking-[-0.03em] transition-all duration-300 ${
                        isActive ? "translate-x-1.5 text-ink" : "text-ink/80"
                      }`}
                    >
                      {project.name}
                    </h3>
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--teal-dark)]">
                      {project.type}
                    </span>
                  </div>

                  <p
                    className={`mt-2 max-w-[52ch] text-[14px] leading-[1.6] transition-colors duration-300 ${
                      isActive ? "text-[var(--muted)]" : "text-[var(--muted-soft)]"
                    }`}
                  >
                    {project.connection}
                  </p>
                </div>
              </div>

              {project.link && (
                <span
                  aria-hidden="true"
                  className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isActive
                      ? "border-[var(--teal)] bg-[var(--teal)] text-[#13101c]"
                      : "border-[var(--line)] text-[var(--muted)]"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              )}
            </div>
          );

          return (
            <div
              key={project.id}
              ref={(node) => {
                rowRefs.current[index] = node;
              }}
              data-active={isActive}
              onMouseEnter={() => {
                hoverLockRef.current = true;
                setActiveIdx(index);
              }}
              onMouseLeave={() => {
                hoverLockRef.current = false;
              }}
              className="work-editorial-row"
            >
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onFocus={() => {
                    hoverLockRef.current = true;
                    setActiveIdx(index);
                  }}
                  className="flex min-h-[120px] items-center py-7 focus-visible:outline-offset-4 lg:min-h-[260px] lg:py-14"
                >
                  {rowInner}
                  <span className="sr-only">
                    {` — ${project.linkLabel ?? copy.defaultLinkLabel}${opensNewTab}`}
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    hoverLockRef.current = true;
                    setActiveIdx(index);
                  }}
                  onFocus={() => {
                    hoverLockRef.current = true;
                    setActiveIdx(index);
                  }}
                  aria-pressed={isActive}
                  className="flex min-h-[120px] w-full cursor-pointer items-center border-0 bg-transparent py-7 text-left focus-visible:outline-offset-4 lg:min-h-[260px] lg:py-14"
                >
                  {rowInner}
                </button>
              )}

              {/* Mobile inline 2-piece puzzle preview when this row is active */}
              {isActive && (
                <div className="flex flex-col items-center pb-7 pt-2 lg:hidden">
                  <PuzzlePreviewGraphic
                    project={project}
                    fillHex={fillHex}
                    secondaryFillHex={fills[(index + 1) % fills.length]}
                    isDark={isDark}
                    compact
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right column: sticky two-piece puzzle preview centered in the viewport as you scroll */}
      {activeProject && (
        <aside
          aria-live="polite"
          className="sticky top-[20vh] hidden flex-col items-center justify-center py-4 lg:flex"
        >
          <PuzzlePreviewGraphic
            project={activeProject}
            fillHex={activeFill}
            secondaryFillHex={activeSecondaryFill}
            isDark={isDark}
          />

          <div className="mt-7 flex flex-col items-center text-center">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--teal-dark)]">
              {activeProject.type}
            </p>
            {activeProject.link && (
              <a
                href={activeProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-2 border-b border-[var(--line)] pb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-teal hover:text-[var(--teal-dark)]"
              >
                <span>
                  {activeProject.linkLabel ?? copy.defaultLinkLabel}
                  <span className="sr-only">{opensNewTab}</span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--teal-dark)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}

export function WorkSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].work;
  const disciplines = getDisciplines(lang);
  const featured = getFeaturedProjects(lang);
  const tickerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [headingVisible, setHeadingVisible] = useState(true);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
      setHeadingVisible(false);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeadingVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.98;
      const end = vh * 0.24;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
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

  const eased = 1 - Math.pow(1 - progress, 2.2);
  const offsetPercent = (1 - eased) * 11;

  return (
    <section id="work" aria-labelledby="work-heading" className="draft-work">
      <div className="mx-auto max-w-[1160px]">
        {/* Two-line scroll-converging discipline banner */}
        <div ref={tickerRef} className="draft-ticker-lines">
          <p
            className="draft-ticker-row"
            style={{ transform: `translate3d(${-offsetPercent}vw, 0, 0)` }}
          >
            <span>{disciplines[0]}</span>
            <span className="draft-ticker-dot" aria-hidden="true">
              •
            </span>
            <span>{disciplines[1]}</span>
          </p>
          <p
            className="draft-ticker-row"
            style={{ transform: `translate3d(${offsetPercent}vw, 0, 0)` }}
          >
            <span>{disciplines[2]}</span>
            <span className="draft-ticker-dot" aria-hidden="true">
              •
            </span>
            <span>{disciplines[3]}</span>
          </p>
        </div>

        <div className="mb-14 flex flex-col justify-between gap-6 pt-10 md:flex-row md:items-end">
          <h2
            id="work-heading"
            ref={headingRef}
            data-visible={headingVisible}
            className="scroll-unfold text-[clamp(2.6rem,4.4vw,3.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-ink"
          >
            {copy.heading}
          </h2>
          <p className="max-w-[360px] text-[14px] leading-[1.65] text-[var(--muted)]">
            {copy.subtitle}
          </p>
        </div>

        <InteractiveProjectList projects={featured} />

        <div className="mt-16 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 border-b border-[var(--line)] pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-[var(--teal-dark)]"
          >
            <span>{copy.moreProjects}</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[var(--teal-dark)] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MoreProjectsView() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].work;
  const moreProjects = getMoreProjects(lang);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="draft-work pt-36 focus:outline-none sm:pt-44"
    >
      <div className="mx-auto max-w-[1160px]">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)] transition-colors hover:text-ink"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 text-[var(--teal-dark)] transition-transform duration-300 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span>{copy.morePageBack}</span>
        </Link>

        <div className="mb-14 mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="text-[clamp(2.6rem,4.4vw,3.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-ink">
            {copy.morePageHeading}
          </h1>
          <p className="max-w-[380px] text-[14px] leading-[1.65] text-[var(--muted)]">
            {copy.morePageSubtitle}
          </p>
        </div>

        <InteractiveProjectList projects={moreProjects} />
      </div>
    </main>
  );
}
