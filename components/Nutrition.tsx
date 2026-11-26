"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import bowlImg from "@/public/images/bowl.jpg";
import { MEALS, NUTRITION_PRINCIPLES } from "@/lib/content";
import { Button } from "./ui/Button";
import { ImageReveal, Reveal, RevealLines } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

const MACRO_STYLE = {
  protein: { label: "Protein", cls: "bg-lime" },
  carbs: { label: "Carbs", cls: "bg-ivory" },
  fats: { label: "Fats", cls: "bg-sage" },
} as const;

export function Nutrition() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const meal = MEALS[index];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % MEALS.length;
    if (e.key === "ArrowLeft") next = (index - 1 + MEALS.length) % MEALS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = MEALS.length - 1;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="relative bg-ivory-2 text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        {/* Heading */}
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="05" label="Nutrition & Diet" tone="dark" />
            <RevealLines
              className="mt-8"
              lines={[
                <span key="1" id="nutrition-title" className="display text-huge">Fuel your body.</span>,
                <span key="2" className="serif text-[clamp(2.6rem,6.6vw,6.5rem)] leading-[0.95] text-ink/70">
                  Feed your potential.
                </span>,
              ]}
            />
          </div>
          <Reveal className="md:col-span-4" delay={0.15}>
            <p className="max-w-sm leading-relaxed text-ink/70">
              Training builds the engine. Food decides how well it runs. Built Different nutrition is practical,
              flexible and designed around real life — no fads, no forbidden foods.
            </p>
            <div className="mt-7">
              <Button href="#programs" variant="ink">Explore Nutrition</Button>
            </div>
          </Reveal>
        </div>

        {/* Editorial spread */}
        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
          <figure className="md:col-span-6 lg:col-span-7">
            <ImageReveal className="relative aspect-[4/5] w-full bg-ink md:aspect-[5/6] lg:aspect-[6/5]">
              <Image
                src={bowlImg}
                alt="Overhead shot of a nourishing bowl with quinoa, chickpeas, avocado, peppers and greens on a dark slate surface."
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 55vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-[50%_45%]"
              />
            </ImageReveal>
            <figcaption className="eyebrow mt-4 flex justify-between text-ink/55">
              <span>Fig. 05 — The balanced plate</span>
              <span>Protein · Plants · Carbs · Fats</span>
            </figcaption>
          </figure>

          <ol className="self-center border-t border-line-dark md:col-span-6 lg:col-span-5">
            {NUTRITION_PRINCIPLES.map((p, i) => (
              <li key={p.title} className="border-b border-line-dark">
                <Reveal delay={i * 0.06} y={14} className="grid grid-cols-[2.75rem_1fr] gap-x-4 py-6">
                  <span className="display text-[1.6rem] leading-none text-ink/30">0{i + 1}</span>
                  <div>
                    <h3 className="display-wide text-[1rem] leading-tight">{p.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/65">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Meal-plan preview */}
        <Reveal className="mt-20 md:mt-32">
          <div className="grain relative overflow-hidden bg-ink text-ivory">
            <div className="relative z-10 flex flex-col gap-6 border-b border-line p-6 md:flex-row md:items-end md:justify-between md:p-10">
              <div>
                <p className="eyebrow text-lime">Meal-plan preview</p>
                <h3 className="display mt-3 text-[clamp(2.2rem,4vw,3.6rem)]">A day on the plate</h3>
              </div>
              <p className="eyebrow max-w-xs border border-lime/40 px-3 py-2 !leading-relaxed !tracking-[0.14em] text-lime/90">
                Illustrative sample — not an individual dietary prescription
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Meals of the day"
              onKeyDown={onKeyDown}
              className="relative z-10 grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-4"
            >
              {MEALS.map((m, i) => {
                const selected = i === index;
                return (
                  <button
                    key={m.id}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`meal-tab-${m.id}`}
                    aria-selected={selected}
                    aria-controls="meal-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setIndex(i)}
                    className={`relative min-w-0 bg-ink px-5 py-4 text-left transition-colors sm:py-5 lg:px-10 lg:py-6 ${
                      selected ? "text-ivory" : "text-ivory/50 hover:text-ivory/80"
                    }`}
                  >
                    <span className="eyebrow block !text-[0.6rem] text-sage-light md:!text-[0.66rem]">{m.time}</span>
                    <span className="display-wide mt-2 block truncate text-[0.95rem] md:text-[1.05rem]">{m.label}</span>
                    {selected && (
                      <motion.span
                        layoutId="meal-indicator"
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-lime"
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id="meal-panel"
              role="tabpanel"
              aria-labelledby={`meal-tab-${meal.id}`}
              tabIndex={0}
              className="relative z-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={meal.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="grid md:grid-cols-2"
                >
                  <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[460px]">
                    <motion.div
                      className="absolute inset-0"
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.2, ease: EASE }}
                    >
                      <Image
                        src={meal.image}
                        alt={meal.alt}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </div>

                  <div className="flex flex-col p-6 md:p-10">
                    <p className="eyebrow text-sage-light">
                      {meal.label} · {meal.time}
                    </p>
                    <h4 className="display mt-3 text-[clamp(2rem,3.4vw,3.1rem)]">{meal.name}</h4>
                    <p className="mt-4 max-w-md leading-relaxed text-ivory/70">{meal.description}</p>

                    <ul className="mt-7 grid grid-cols-2 gap-px bg-line">
                      {meal.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 bg-ink px-1 py-3 text-[0.92rem]">
                          <span className="h-1.5 w-1.5 shrink-0 bg-lime" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-9">
                      <p className="eyebrow text-sage-light">Approximate energy split</p>
                      <div
                        className="mt-4 flex h-3 w-full gap-[3px]"
                        role="img"
                        aria-label={`Protein ${meal.macros.protein}%, carbohydrates ${meal.macros.carbs}%, fats ${meal.macros.fats}%`}
                      >
                        {(Object.keys(MACRO_STYLE) as (keyof typeof MACRO_STYLE)[]).map((k, i) => (
                          <motion.span
                            key={k}
                            className={`block h-full origin-left ${MACRO_STYLE[k].cls}`}
                            style={{ width: `${meal.macros[k]}%` }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.1 }}
                          />
                        ))}
                      </div>
                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        {(Object.keys(MACRO_STYLE) as (keyof typeof MACRO_STYLE)[]).map((k) => (
                          <li key={k} className="eyebrow flex items-center gap-2 !text-[0.62rem] text-ivory/70">
                            <span className={`h-2 w-2 ${MACRO_STYLE[k].cls}`} aria-hidden="true" />
                            {MACRO_STYLE[k].label} <span className="text-ivory">{meal.macros[k]}%</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 max-w-2xl text-[0.78rem] leading-relaxed text-ink/55">
          The sample day above is a general illustration of balanced eating for a healthy adult. It is not medical or
          dietetic advice. Individual needs vary — consult a registered dietitian or doctor for personalised dietary
          guidance, allergies or medical conditions.
        </p>
      </div>
    </section>
  );
}
