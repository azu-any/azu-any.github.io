"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, BookOpen, Mail } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import {
  GitHubIcon,
  LinkedInIcon,
} from "@/components/PuzzleIcons";

export function FooterSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].footer;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(true);
  const [piecesJoined, setPiecesJoined] = useState(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
      setVisible(false);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer aria-labelledby="footer-heading" className="draft-footer">
      <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-between">
        <div
          data-joined={piecesJoined}
          className="draft-footer-top grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_auto_0.9fr]"
        >
          <div className="max-w-[500px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#3cc7ba]">
              {copy.eyebrow}
            </p>
            <h2
              id="footer-heading"
              ref={headingRef}
              data-visible={visible}
              className="scroll-unfold mt-3 text-[clamp(3rem,6.2vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
            >
              {copy.heading}
              <span className="text-[#3cc7ba]">.</span>
            </h2>
            <p className="mt-5 max-w-[400px] text-[15px] leading-[1.65] text-[#c8c3da]">
              {copy.subtitle}
            </p>
            <a
              href={`mailto:${SITE_META.email}`}
              className="mt-8 inline-flex items-center gap-7 border-b border-white/50 pb-2 text-[12px] font-medium tracking-[0.04em] text-white transition-colors hover:border-teal hover:text-lilac"
            >
              <span>{SITE_META.email}</span>
              <ArrowUpRight className="h-4 w-4 text-[#3cc7ba]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center gap-3 lg:self-end lg:pb-8">
            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.linkedinLabel}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-ink"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={SITE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.githubLabel}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-ink"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={SITE_META.readmeBlog}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.blogLabel}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-ink"
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_META.email}`}
              aria-label={copy.emailLabel}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-ink"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          {/* Complementary interlocking interior puzzle pair (tabs & sockets on all edges, snaps together on hover or tap) */}
          <button
            type="button"
            aria-pressed={piecesJoined}
            aria-label={piecesJoined ? copy.puzzleJoined : copy.puzzleOpen}
            onClick={() => setPiecesJoined((prev) => !prev)}
            className="relative flex h-[170px] cursor-pointer items-center justify-start border-0 bg-transparent p-0 lg:h-[240px] lg:justify-end"
          >
            <svg
              viewBox="0 0 340 220"
              aria-hidden="true"
              className="h-[152px] w-[240px] overflow-visible lg:h-[210px] lg:w-[330px]"
            >
              {/* Left interior puzzle piece: top tab, right connecting tab, bottom socket, left socket */}
              <path
                d="M 34 34 L 84 34 C 84 34 78 10 102 10 C 126 10 120 34 120 34 L 170 34 L 170 90 C 170 90 198 84 198 110 C 198 136 170 130 170 130 L 170 186 L 120 186 C 120 186 126 162 102 162 C 78 162 84 186 84 186 L 34 186 L 34 130 C 34 130 58 136 58 110 C 58 84 34 90 34 90 Z"
                fill="rgba(21, 150, 139, 0.08)"
                stroke="#15968b"
                strokeWidth="1.75"
                strokeLinejoin="round"
                className="footer-puzzle-a"
              />
              {/* Right interior puzzle piece: top socket, right tab, bottom tab, matching left connecting socket */}
              <path
                d="M 170 34 L 220 34 C 220 34 214 58 238 58 C 262 58 256 34 256 34 L 306 34 L 306 90 C 306 90 330 84 330 110 C 330 136 306 130 306 130 L 306 186 L 256 186 C 256 186 262 210 238 210 C 214 210 220 186 220 186 L 170 186 L 170 130 C 170 130 198 136 198 110 C 198 84 170 90 170 90 Z"
                fill="rgba(201, 185, 234, 0.08)"
                stroke="rgba(201, 185, 234, 0.85)"
                strokeWidth="1.75"
                strokeLinejoin="round"
                className="footer-puzzle-b"
              />
            </svg>
          </button>
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-[10px] font-medium uppercase tracking-[0.12em] text-white/60">
            <span>© 2026</span>
            <span>{copy.credit}</span>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-lilac"
            >
              <span>{copy.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-bleed translucent closing watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-4 w-full select-none overflow-hidden text-center"
      >
        <p className="whitespace-nowrap text-[clamp(4rem,16.5vw,16.5rem)] font-extrabold leading-[0.78] tracking-[-0.055em] text-white/[0.07]">
          Azuany Mila
        </p>
      </div>
    </footer>
  );
}
