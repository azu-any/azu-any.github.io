"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EXPERIENCES, SKILL_LOGOS } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { getExperiences, UI_COPY } from "@/data/translations";
import { JIGSAW_PATH } from "@/components/PuzzleIcons";

const CARD_TINTS = [
  "ivory",
  "butter",
  "seafoam",
  "lilac",
  "sky",
  "mint",
] as const;

export function ExperienceSection() {
  const uid = useId().replace(/:/g, "");
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].experience;
  const experiences = getExperiences(lang);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<Record<string, boolean>>({});
  const [frames, setFrames] = useState<Record<string, number>>({});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const all: Record<string, boolean> = {};
      EXPERIENCES.forEach((r) => {
        all[r.id] = true;
      });
      setVisibleCards(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.roleId;
            if (id) {
              setVisibleCards((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -4% 0px" },
    );

    cardRefs.current.forEach((node) => {
      if (!node) return;
      const id = node.dataset.roleId;
      if (id && node.getBoundingClientRect().top < window.innerHeight * 0.92) {
        setVisibleCards((prev) => ({ ...prev, [id]: true }));
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, []);

  const moveFrame = (roleId: string, total: number, delta: number) => {
    setFrames((prev) => {
      const current = prev[roleId] ?? 0;
      const next = (current + delta + total) % total;
      return {
        ...prev,
        [roleId]: next,
      };
    });
  };

  const setFrame = (roleId: string, index: number) => {
    setFrames((prev) => ({
      ...prev,
      [roleId]: index,
    }));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="draft-experience"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2
          id="experience-heading"
          className="text-[clamp(2.6rem,4.4vw,3.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-ink"
        >
          {copy.heading}
        </h2>

        <div className="draft-experience-deck">
          {experiences.map((role, idx) => {
            const frame = frames[role.id] ?? 0;
            const currentPhoto = role.photos[frame] ?? role.photos[0];
            const clipId = `${uid}-exp-${role.id}`;

            return (
              <article
                key={role.id}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                data-role-id={role.id}
                data-visible={Boolean(visibleCards[role.id])}
                data-tint={CARD_TINTS[idx % CARD_TINTS.length]}
                style={{ zIndex: idx + 1 }}
                className="draft-experience-card"
              >
                <header className="col-span-full flex items-center justify-between border-b border-[var(--line)] pb-5 text-[11px] font-bold uppercase tracking-[0.13em]">
                  <span>{role.company}</span>
                  <span className="text-[var(--teal-dark)]">{role.year}</span>
                </header>

                <div className="flex flex-col justify-center py-4 lg:pl-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--teal-dark)]">
                    {role.date}
                  </p>
                  <h3 className="mt-4 max-w-[18ch] text-[clamp(1.75rem,2.8vw,2.65rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em] text-ink">
                    {role.role}
                  </h3>
                  <p className="mt-5 max-w-[48ch] text-[14.5px] leading-[1.68] text-[var(--muted)]">
                    {role.summary}
                  </p>

                  <ul className="mt-7 max-w-[50ch] list-none p-0">
                    {role.highlights.map((item) => (
                      <li
                        key={item}
                        className="relative border-t border-[var(--line)] py-3 pl-5 text-[12.5px] leading-[1.55] text-[var(--ink-soft)]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[18px] h-[6px] w-[6px] rounded-full bg-teal"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Large full-coverage puzzle photo with inline left/right carousel arrows */}
                <div className="flex flex-col items-center justify-center gap-4 py-2">
                  <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                    {role.photos.length > 1 && (
                      <button
                        type="button"
                        aria-label={copy.prevPhoto(role.company)}
                        onClick={() =>
                          moveFrame(role.id, role.photos.length, -1)
                        }
                        className="relative z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-ink shadow-sm transition-all hover:scale-105 hover:border-teal hover:bg-teal hover:text-[#13101c]"
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                    )}

                    <div className="relative aspect-square w-full max-w-[460px]">
                      <svg
                        viewBox="-6 -6 112 112"
                        role="img"
                        aria-label={currentPhoto.alt}
                        className="pointer-events-none h-full w-full overflow-visible drop-shadow-[0_14px_28px_rgba(40,36,58,0.09)]"
                      >
                        <title>{currentPhoto.alt}</title>
                        <defs>
                          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                            <path d={JIGSAW_PATH} />
                          </clipPath>
                        </defs>

                        <g clipPath={`url(#${clipId})`}>
                          {role.photos.map((photo, photoIdx) => (
                            <image
                              key={photo.src}
                              href={photo.src}
                              x="-10"
                              y="-10"
                              width="120"
                              height="120"
                              preserveAspectRatio="xMidYMid slice"
                              style={{
                                opacity: photoIdx === frame ? 1 : 0,
                                transition: "opacity 360ms ease",
                              }}
                            />
                          ))}
                        </g>
                      </svg>
                    </div>

                    {role.photos.length > 1 && (
                      <button
                        type="button"
                        aria-label={copy.nextPhoto(role.company)}
                        onClick={() =>
                          moveFrame(role.id, role.photos.length, 1)
                        }
                        className="relative z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-ink shadow-sm transition-all hover:scale-105 hover:border-teal hover:bg-teal hover:text-[#13101c]"
                      >
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {role.photos.length > 1 && (
                    <>
                      <p className="sr-only" aria-live="polite" aria-atomic="true">
                        {copy.livePhoto(frame + 1, role.photos.length, currentPhoto.alt)}
                      </p>
                      <div
                        role="group"
                        aria-label={copy.photoSelector(role.company)}
                        className="flex items-center gap-1"
                      >
                        {role.photos.map((photo, dot) => (
                          <button
                            key={photo.src}
                            type="button"
                            aria-current={dot === frame ? "true" : undefined}
                            aria-label={copy.showPhoto(dot + 1, role.photos.length)}
                            onClick={() => setFrame(role.id, dot)}
                            className="inline-flex h-9 min-w-[28px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent px-1"
                          >
                            <span
                              aria-hidden="true"
                              className={`block h-2 rounded-full transition-all duration-300 ${
                                dot === frame
                                  ? "w-6 bg-teal"
                                  : "w-2 bg-[var(--line)] hover:bg-[var(--muted)]"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Real skill logos marquee */}
        <div
          role="region"
          aria-label={copy.skillsLabel}
          className="mt-14"
        >
          <div className="tools-window py-3">
            <div className="tools-marquee items-center">
              {[...SKILL_LOGOS, ...SKILL_LOGOS].map((skill, index) => (
                <span
                  key={`${skill.name}-${index}`}
                  aria-hidden={index >= SKILL_LOGOS.length ? true : undefined}
                  className="inline-flex items-center gap-3 text-ink/85 transition-transform duration-300 hover:-translate-y-1"
                >
                  <img
                    src={skill.src}
                    alt=""
                    loading="lazy"
                    className="h-7 w-7 shrink-0 object-contain"
                  />
                  <span className="text-[13px] font-medium tracking-[0.02em]">
                    {skill.name}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
