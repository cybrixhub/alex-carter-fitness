"use client";

import { motion, useScroll } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { Fragment, useRef } from "react";
import coachingImg from "@/public/images/coaching.jpg";
import coaching2Img from "@/public/images/coaching-2.jpg";
import { PROGRAMS } from "@/lib/content";
import { ArrowSwap, buttonClass } from "./ui/Button";
import { Reveal, RevealLines } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const INTERLUDES: Record<number, { img: StaticImageData; alt: string; caption: string }> = {
  1: {
    img: coachingImg,
    alt: "A coach in a grey polo guiding a client through a dumbbell exercise in a modern gym.",
    caption: "Hands-on technique coaching",
  },
  3: {
    img: coaching2Img,
    alt: "A coach talking a client through her next set between machines in a busy gym.",
    caption: "Every session has a purpose",
  },
};

export function CoachingPrograms() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: track });

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const panel = el.querySelector<HTMLElement>("[data-panel]");
    const step = panel ? panel.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="programs" aria-labelledby="programs-title" className="relative overflow-hidden bg-ivory text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-36">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="09" label="Personal Coaching Programs" tone="dark" />
            <RevealLines
              className="mt-8"
              lines={[
                <span key="1" id="programs-title" className="display text-huge">Coaching,</span>,
                <span key="2" className="display text-huge">
                  built <span className="serif normal-case text-sage">around</span> you.
                </span>,
              ]}
            />
          </div>
          <Reveal className="md:col-span-5" delay={0.15}>
            <p className="max-w-md leading-relaxed text-ink/70">
              Six ways to work with Alex — from fully hands-on 1-on-1 sessions to flexible online coaching. Every
              programme begins with a free consultation, and investment is tailored to your plan.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Previous programmes"
                aria-controls="programs-track"
                className="grid h-12 w-12 place-items-center border border-ink/20 transition-colors hover:bg-ink hover:text-ivory"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Next programmes"
                aria-controls="programs-track"
                className="grid h-12 w-12 place-items-center border border-ink/20 transition-colors hover:bg-ink hover:text-ivory"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="relative h-px flex-1 bg-ink/15" aria-hidden="true">
                <motion.span style={{ scaleX: scrollXProgress }} className="absolute inset-0 origin-left bg-ink" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        ref={track}
        id="programs-track"
        role="region"
        aria-label="Coaching programmes, scroll horizontally"
        tabIndex={0}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-24 md:mt-20 md:scroll-px-10 md:px-10 md:pb-36 xl:px-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))]"
      >
        {PROGRAMS.map((p, i) => (
          <Fragment key={p.n}>
            <article
              data-panel
              aria-labelledby={`program-${p.n}`}
              className="group relative flex min-h-[600px] w-[86vw] shrink-0 snap-start flex-col border border-ink/15 bg-ivory p-7 transition-colors duration-500 hover:bg-ink hover:text-ivory sm:w-[62vw] md:p-9 lg:w-[38vw] xl:w-[32vw] 2xl:w-[520px]"
            >
              <div className="flex items-start justify-between">
                <span className="display text-[5.5rem] leading-[0.75] text-ink/15 transition-colors duration-500 group-hover:text-lime">
                  {p.n}
                </span>
                <span className="eyebrow border border-current px-3 py-2 !text-[0.6rem] opacity-70">{p.format}</span>
              </div>

              <h3 id={`program-${p.n}`} className="display mt-10 text-[clamp(2.1rem,3vw,2.9rem)]">
                {p.title}
              </h3>
              <p className="mt-4 leading-relaxed opacity-75">{p.description}</p>

              <div className="mt-7 border-t border-current/15 pt-5">
                <p className="eyebrow !text-[0.6rem] opacity-55">Who it&apos;s for</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed">{p.forWho}</p>
              </div>

              <ul className="mt-6 space-y-2.5">
                {p.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[0.95rem]">
                    <span className="h-1.5 w-1.5 shrink-0 bg-ink transition-colors duration-500 group-hover:bg-lime" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-10">
                <div>
                  <p className="eyebrow !text-[0.6rem] opacity-55">Investment</p>
                  <p className="mt-1.5 font-medium">Consultation-based</p>
                </div>
                <a
                  href="#contact"
                  className={buttonClass("ink", "group-hover:bg-lime group-hover:text-ink")}
                  aria-label={`Enquire about ${p.title}`}
                >
                  <span>Enquire</span>
                  <ArrowSwap />
                </a>
              </div>
            </article>

            {INTERLUDES[i] && (
              <figure className="relative w-[70vw] shrink-0 snap-start overflow-hidden bg-ink sm:w-[44vw] lg:w-[26vw] 2xl:w-[400px]">
                <Image
                  src={INTERLUDES[i].img}
                  alt={INTERLUDES[i].alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 26vw, 60vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                />
                <figcaption className="eyebrow absolute bottom-0 left-0 bg-ink px-4 py-3 text-ivory">
                  {INTERLUDES[i].caption}
                </figcaption>
              </figure>
            )}
          </Fragment>
        ))}
        <div className="flex w-[70vw] shrink-0 snap-start flex-col justify-center bg-lime p-9 text-ink sm:w-[44vw] lg:w-[26vw] 2xl:w-[400px]">
          <p className="eyebrow">Not sure where to start?</p>
          <p className="display mt-5 text-[2.6rem]">Book a free consultation</p>
          <a href="#contact" className={buttonClass("ink", "mt-8 self-start")}>
            <span>Let&apos;s talk</span>
            <ArrowSwap />
          </a>
        </div>
      </div>
    </section>
  );
}
