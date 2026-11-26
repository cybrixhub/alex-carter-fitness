"use client";

import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import poseImg from "@/public/images/coach-pose.jpg";
import trackImg from "@/public/images/track-stretch.jpg";
import { MILESTONES, PROGRESS_METRICS } from "@/lib/content";
import { Reveal, RevealLines } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

function Counter({ to, pad = 2 }: { to: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref} aria-label={String(to)}>
      {String(val).padStart(pad, "0")}
    </span>
  );
}

function Meter({ label, value, delay }: { label: string; value: number; delay: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[0.92rem] text-ivory/80">{label}</span>
        <span className="font-mono text-[0.75rem] text-lime">{value}%</span>
      </div>
      <div className="mt-3 h-[6px] w-full bg-ivory/10">
        <motion.div
          className="h-full origin-left bg-lime"
          style={{ width: `${value}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, ease: EASE, delay }}
        />
      </div>
    </div>
  );
}

export function Transformation() {
  const imgRef = useRef<HTMLDivElement>(null);
  const colourIn = useInView(imgRef, { amount: 0.55 });
  const timeline = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 85%", "end 55%"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="transformation" aria-labelledby="transformation-title" className="grain relative overflow-hidden bg-ink">
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left: headline + journal */}
          <div className="lg:col-span-7">
            <SectionLabel index="10" label="Transformation & Progress" />
            <RevealLines
              className="mt-8"
              lines={[
                <span key="1" id="transformation-title" className="display text-huge lg:text-[clamp(3.4rem,5.6vw,6.25rem)]">
                  Every transformation
                </span>,
                <span key="2" className="display text-huge lg:text-[clamp(3.4rem,5.6vw,6.25rem)]">
                  starts with a <span className="text-lime">decision.</span>
                </span>,
              ]}
            />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-lg leading-relaxed text-ivory/70">
                Progress is not luck. It is measured, reviewed and built week after week. Every Built Different
                client gets a clear baseline, honest check-ins and milestones worth celebrating.
              </p>
            </Reveal>

            {/* Structure counters */}
            <dl className="mt-12 grid grid-cols-3 border-y border-line">
              {[
                { n: 12, label: "Week training blocks" },
                { n: 4, label: "Progressive phases" },
                { n: 6, label: "Integrated disciplines" },
              ].map((s, i) => (
                <div key={s.label} className={`py-6 ${i > 0 ? "border-l border-line pl-4 md:pl-8" : ""}`}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="display block text-[clamp(3rem,6vw,5.5rem)] leading-none text-ivory">
                      <Counter to={s.n} />
                    </span>
                    <span className="eyebrow mt-3 block !text-[0.6rem] leading-relaxed text-sage-light">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            {/* Sample journal */}
            <Reveal className="mt-12 border border-line bg-ink-2/80 p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow text-ivory">Progress journal · Week 08</p>
                <p className="eyebrow !text-[0.58rem] text-sage-light">Illustrative demo data</p>
              </div>
              <div className="mt-8 grid gap-7 sm:grid-cols-2 sm:gap-x-10">
                {PROGRESS_METRICS.map((m, i) => (
                  <Meter key={m.label} label={m.label} value={m.value} delay={i * 0.12} />
                ))}
              </div>
              <p className="mt-8 text-[0.75rem] leading-relaxed text-sage-light">
                Example of how progress is tracked inside coaching. Figures are fictional and do not represent real
                client results.
              </p>
            </Reveal>
          </div>

          {/* Right: imagery */}
          <div className="relative lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <div ref={imgRef} className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src={poseImg}
                alt="Alex Carter standing in a studio, flexing slightly, lit from the side against a dark backdrop."
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={`object-cover object-[50%_20%] transition-[filter,transform] duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  colourIn ? "scale-100 grayscale-0" : "scale-105 grayscale"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
                <p className="serif text-[1.8rem] leading-none">Day one, or one day.</p>
                <span className="eyebrow text-lime">You decide</span>
              </div>
              <div className="absolute left-4 top-4 hidden w-[34%] border-4 border-ink sm:block">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={trackImg}
                    alt="Athlete stretching on a red running track before a session."
                    fill
                    placeholder="blur"
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="mt-24 md:mt-32">
          <p className="eyebrow text-sage-light">A typical 12-week block</p>
          <ol ref={timeline} className="relative mt-10 grid gap-10 md:grid-cols-4 md:gap-8">
            <span className="absolute left-[7px] top-0 h-full w-px bg-ivory/10 md:left-0 md:top-[7px] md:h-px md:w-full" aria-hidden="true" />
            <motion.span
              style={{ scaleX: line }}
              className="absolute left-0 top-[7px] hidden h-px w-full origin-left bg-lime md:block"
              aria-hidden="true"
            />
            <motion.span
              style={{ scaleY: line }}
              className="absolute left-[7px] top-0 h-full w-px origin-top bg-lime md:hidden"
              aria-hidden="true"
            />
            {MILESTONES.map((m, i) => (
              <li key={m.week} className="relative pl-10 md:pl-0 md:pt-12">
                <span
                  className="absolute left-0 top-0 h-[15px] w-[15px] border border-lime bg-ink md:top-0"
                  aria-hidden="true"
                >
                  <span className="absolute inset-[3px] bg-lime" />
                </span>
                <Reveal delay={i * 0.08} y={16}>
                  <p className="eyebrow text-lime">{m.week}</p>
                  <h3 className="display mt-3 text-[2.4rem] leading-none">{m.title}</h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-ivory/60">{m.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
