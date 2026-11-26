"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";

const LINES = [["Your", "body", "can", "do"], ["more", "than", "your", "mind"], ["believes."]];
const TOTAL = LINES.flat().length;
const INDEXED = LINES.map((line, li) =>
  line.map((word, wi) => ({ word, idx: LINES.slice(0, li).flat().length + wi })),
);

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block pr-[0.22em]">
      {word}
    </motion.span>
  );
}

export function Philosophy() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });

  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="relative overflow-hidden bg-lime text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="11" label="Fitness Philosophy" tone="dark" />
          <p className="eyebrow text-ink/60">The Built Different creed</p>
        </div>

        <h2 ref={ref} id="philosophy-title" className="display mt-14 text-giant md:mt-20">
          {INDEXED.map((line, li) => (
            <span key={li} className="block">
              {line.map(({ word, idx }) => (
                <Word key={idx} word={word} progress={scrollYProgress} range={[idx / TOTAL, (idx + 1) / TOTAL]} />
              ))}
            </span>
          ))}
        </h2>

        <div className="mt-16 grid gap-10 border-t border-ink/20 pt-10 md:mt-24 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <blockquote>
              <p className="serif text-[clamp(1.7rem,3vw,2.75rem)] leading-[1.15]">
                “Consistency creates progress. Discipline creates change. The strongest transformation begins when you
                decide to show up for yourself.”
              </p>
              <footer className="eyebrow mt-6 text-ink/60">— Alex Carter</footer>
            </blockquote>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9" delay={0.12}>
            <ul className="space-y-0 border-t border-ink/20">
              {["Show up.", "Do it well.", "Recover.", "Repeat."].map((t, n) => (
                <li key={t} className="flex items-baseline justify-between border-b border-ink/20 py-4">
                  <span className="display text-[2rem] leading-none">{t}</span>
                  <span className="font-mono text-[0.7rem] text-ink/50">0{n + 1}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
