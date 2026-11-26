"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { DISCIPLINES } from "@/lib/content";
import { ArrowSwap, buttonClass } from "./ui/Button";
import { RevealLines, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {points.map((p) => (
        <li key={p} className="eyebrow border border-ivory/15 px-3 py-2 !text-[0.62rem] text-ivory/80">
          {p}
        </li>
      ))}
    </ul>
  );
}

export function Disciplines() {
  const [active, setActive] = useState(0);
  const current = DISCIPLINES[active];

  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-title"
      className="grain relative bg-ink"
    >
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="03" label="Complete Fitness Disciplines" />
            <RevealLines
              className="mt-8"
              lines={[
                <span key="1" id="disciplines-title" className="display text-huge">One coach.</span>,
                <span key="2" className="display text-huge text-outline">Six disciplines.</span>,
                <span key="3" className="display text-huge text-lime">Zero guesswork.</span>,
              ]}
            />
          </div>
          <Reveal className="md:col-span-4" delay={0.2}>
            <p className="max-w-sm leading-relaxed text-ivory/70">
              Most programmes do one thing well. Built Different connects strength, body composition, nutrition,
              combat, mobility and conditioning — so every part of your training supports the rest.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Index */}
          <ol className="border-t border-line lg:col-span-7" role="list">
            {DISCIPLINES.map((d, i) => {
              const isActive = i === active;
              return (
                <li key={d.id} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      id={`disc-btn-${d.id}`}
                      aria-expanded={isActive}
                      aria-controls={`disc-panel-${d.id}`}
                      onClick={() => setActive(i)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") setActive(i);
                      }}
                      className="group grid w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 py-5 text-left sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-4 md:grid-cols-[4rem_minmax(0,1fr)_auto] md:py-7"
                    >
                      <span className={`eyebrow transition-colors ${isActive ? "text-lime" : "text-sage"}`}>
                        {d.index}
                      </span>
                      <span
                        className={`display text-[clamp(1.4rem,7.2vw,2.4rem)] leading-[0.92] md:text-[clamp(2.4rem,4.4vw,4.1rem)] transition-[color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive ? "text-lime md:translate-x-2" : "text-ivory/85 group-hover:text-ivory"
                        }`}
                      >
                        {d.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid h-10 w-10 place-items-center border transition-all duration-500 ${
                          isActive ? "rotate-45 border-lime bg-lime text-ink" : "border-ivory/20 text-ivory"
                        }`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`disc-panel-${d.id}`}
                        role="region"
                        aria-labelledby={`disc-btn-${d.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="grid grid-cols-1 gap-6 pb-8 pl-0 sm:pl-[calc(2.5rem+1rem)] md:grid-cols-[minmax(0,1fr)_auto] md:pl-[calc(4rem+1rem)] [&>*]:min-w-0">
                          <div className="relative aspect-[16/11] overflow-hidden md:col-span-2">
                            <Image
                              src={d.image}
                              alt={d.alt}
                              fill
                              placeholder="blur"
                              sizes="(min-width: 768px) 60vw, 90vw"
                              className="object-cover"
                              style={{ objectPosition: d.position }}
                            />
                          </div>
                          <div className="max-w-lg">
                            <p className="leading-relaxed text-ivory/75">{d.description}</p>
                            <Points points={d.points} />
                          </div>
                          <a
                            href={d.href}
                            className={buttonClass("ghost", "self-end justify-self-start")}
                          >
                            <span>Explore</span>
                            <span className="sr-only"> {d.title}</span>
                            <ArrowSwap />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* Sticky visual (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--nav-h)+1.5rem)]">
              <div className="relative aspect-[10/9] w-full overflow-hidden bg-ink-2">
                {DISCIPLINES.map((d, i) => (
                  <div
                    key={d.id}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      i === active ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
                    }`}
                    aria-hidden={i !== active}
                  >
                    <Image
                      src={d.image}
                      alt={i === active ? d.alt : ""}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1600px) 640px, 40vw"
                      className="object-cover"
                      style={{ objectPosition: d.position }}
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" aria-hidden="true" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={current.id}
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="display text-[9rem] leading-[0.75] text-lime"
                      aria-hidden="true"
                    >
                      {current.index}
                    </motion.p>
                  </AnimatePresence>
                  <p className="eyebrow max-w-[12rem] text-right text-ivory/80">{current.short}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                {DISCIPLINES.map((d, i) => (
                  <span
                    key={d.id}
                    className={`h-px flex-1 transition-colors duration-500 ${i === active ? "bg-lime" : "bg-ivory/15"}`}
                  />
                ))}
              </div>

              <div aria-live="polite" className="relative mt-6 min-h-[13rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <p className="max-w-md leading-relaxed text-ivory/75">{current.description}</p>
                    <Points points={current.points} />
                    <a href={current.href} className={buttonClass("ghost", "mt-6")}>
                      <span>Explore</span>
                      <span className="sr-only"> {current.title}</span>
                      <ArrowSwap />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
