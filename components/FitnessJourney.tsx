"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { DISCIPLINES, GOALS, type Goal } from "@/lib/content";
import { ArrowSwap, buttonClass } from "./ui/Button";
import { GOAL_EVENT } from "./ui/ContactForm";
import { RevealLines, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

const TONES: Record<Goal["week"][number]["tone"], { label: string; bar: string; h: string }> = {
  lift: { label: "Strength", bar: "bg-lime", h: "h-[88%]" },
  fight: { label: "Combat", bar: "bg-ivory", h: "h-[80%]" },
  cond: { label: "Conditioning", bar: "bg-sage-light", h: "h-[64%]" },
  move: { label: "Mobility", bar: "bg-sage", h: "h-[46%]" },
  rest: { label: "Recovery", bar: "bg-ivory/15", h: "h-[18%]" },
};


export function FitnessJourney() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const goal = GOALS[index];
  const disciplines = goal.disciplines
    .map((id) => DISCIPLINES.find((d) => d.id === id))
    .filter((d): d is (typeof DISCIPLINES)[number] => Boolean(d));
  const usedTones = Array.from(new Set(goal.week.map((w) => w.tone)));

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % GOALS.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (index - 1 + GOALS.length) % GOALS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = GOALS.length - 1;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  const startWithGoal = () => {
    window.dispatchEvent(new CustomEvent(GOAL_EVENT, { detail: goal.label }));
  };

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative overflow-hidden bg-ink-2">
      {/* Oversized ghost index */}
      <AnimatePresence mode="wait">
        <motion.span
          key={goal.id}
          aria-hidden="true"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="display pointer-events-none absolute -bottom-10 -right-6 hidden select-none text-[clamp(14rem,30vw,30rem)] leading-none text-outline opacity-[0.06] lg:block"
        >
          0{index + 1}
        </motion.span>
      </AnimatePresence>

      <div className="relative mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="04" label="Personalised Fitness Journey" />
            <RevealLines
              className="mt-8"
              lines={[
                <span key="1" id="journey-title" className="display text-huge">Your goal.</span>,
                <span key="2" className="display text-huge text-lime">Your game plan.</span>,
              ]}
            />
          </div>
          <Reveal className="md:col-span-5" delay={0.15}>
            <p className="max-w-md leading-relaxed text-ivory/70">
              Choose what matters most to you right now and see how a Built Different plan comes together. Your real
              plan is shaped with Alex after a consultation.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Goal list */}
          <div
            role="tablist"
            aria-label="Fitness goals"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0"
          >
            {GOALS.map((g, i) => {
              const selected = i === index;
              return (
                <button
                  key={g.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`goal-tab-${g.id}`}
                  aria-selected={selected}
                  aria-controls="goal-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={`group relative flex shrink-0 items-center justify-between gap-6 border px-5 py-4 text-left transition-colors duration-300 lg:border-x-0 lg:border-t-0 lg:border-b lg:px-4 lg:py-5 ${
                    selected
                      ? "border-lime bg-lime text-ink"
                      : "border-ivory/15 text-ivory/80 hover:bg-ivory/[0.04] hover:text-ivory lg:border-line"
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className={`eyebrow ${selected ? "text-ink/60" : "text-sage"}`}>0{i + 1}</span>
                    <span className="display-wide whitespace-nowrap text-[0.95rem] leading-none lg:text-[1.05rem]">
                      {g.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`hidden transition-transform duration-500 lg:inline ${selected ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            id="goal-panel"
            role="tabpanel"
            aria-labelledby={`goal-tab-${goal.id}`}
            tabIndex={0}
            className="relative border border-line bg-ink/90 p-5 sm:p-6 md:p-10 lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div className="grid gap-8 xl:grid-cols-[1.15fr_1fr]">
                  <div>
                    <p className="eyebrow text-lime">Goal 0{index + 1} — {goal.label}</p>
                    <h3 className="display mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)]">{goal.headline}</h3>
                    <p className="mt-5 max-w-lg leading-relaxed text-ivory/75">{goal.intro}</p>
                  </div>

                  <div>
                    <p className="eyebrow text-sage-light">Suggested disciplines</p>
                    <ul className="mt-4 border-t border-line">
                      {disciplines.map((d) => (
                        <li key={d.id}>
                          <a
                            href={d.href}
                            className="group flex items-center justify-between gap-4 border-b border-line py-3.5 transition-colors hover:text-lime"
                          >
                            <span className="flex items-baseline gap-4">
                              <span className="eyebrow text-sage">{d.index}</span>
                              <span className="font-medium">{d.title}</span>
                            </span>
                            <span aria-hidden="true" className="text-sage transition-transform group-hover:translate-x-1 group-hover:text-lime">
                              →
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Weekly emphasis */}
                <div className="mt-10 border-t border-line pt-8">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <p className="eyebrow text-sage-light">A sample week — training emphasis</p>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legend">
                      {usedTones.map((t) => (
                        <li key={t} className="eyebrow flex items-center gap-2 !text-[0.6rem] text-ivory/60">
                          <span className={`h-2 w-2 ${TONES[t].bar}`} aria-hidden="true" />
                          {TONES[t].label}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ol className="mt-6 grid grid-cols-7 gap-1.5 md:gap-3">
                    {goal.week.map((w, i) => (
                      <li key={w.day} className="flex flex-col">
                        <div className="relative flex h-28 items-end bg-ivory/[0.03] md:h-36">
                          <motion.span
                            className={`block w-full origin-bottom ${TONES[w.tone].bar} ${TONES[w.tone].h}`}
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.05 }}
                          />
                        </div>
                        <span className="eyebrow mt-3 !text-[0.6rem] text-ivory">{w.day}</span>
                        <span className="mt-1.5 hidden text-[0.75rem] leading-snug text-ivory/60 md:block">{w.focus}</span>
                        <span className="sr-only md:hidden">{w.focus}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 text-[0.75rem] leading-relaxed text-sage-light">
                    Illustrative example only — not a medical assessment or individual prescription. Your plan is built
                    around your health, history and schedule. Check with a doctor before starting a new programme.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a href="#contact" onClick={startWithGoal} className={buttonClass("lime")}>
                    <span>{goal.cta}</span>
                    <ArrowSwap />
                  </a>
                  <a href="#programs" className="link-underline eyebrow pb-1 text-ivory/70 hover:text-ivory">
                    View programmes
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
