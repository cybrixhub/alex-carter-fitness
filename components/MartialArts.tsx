"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import boxerImg from "@/public/images/boxer.jpg";
import bwImg from "@/public/images/boxing-bw.jpg";
import bagImg from "@/public/images/boxing-bag.jpg";
import { COMBAT_ROUNDS } from "@/lib/content";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function MartialArts() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-strike]", root.current);
      lines.forEach((line, i) => {
        gsap.fromTo(
          line,
          { xPercent: i % 2 === 0 ? -14 : 14 },
          {
            xPercent: i % 2 === 0 ? 4 : -4,
            ease: "none",
            scrollTrigger: {
              trigger: line,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-depth]", root.current).forEach((el) => {
        const depth = Number(el.dataset.depth ?? 0);
        gsap.fromTo(
          el,
          { yPercent: depth },
          {
            yPercent: -depth,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="martial-arts"
      aria-labelledby="martial-title"
      className="grain relative overflow-hidden bg-[#070807]"
    >
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionLabel index="06" label="Martial Arts & Combat Fitness" />
          <p className="eyebrow text-sage-light">Round-based training · Beginners welcome</p>
        </div>
      </div>

      {/* Strike words + layered imagery */}
      <div className="relative z-10 mt-10 md:mt-16">
        <h2 id="martial-title" className="display relative z-0 text-[clamp(3.4rem,18vw,17rem)] leading-[0.82] md:text-[clamp(4.5rem,17vw,17rem)]">
          <span data-strike className="block whitespace-nowrap pl-[4vw] text-outline">
            Discipline.
          </span>
          <span data-strike className="block whitespace-nowrap pl-[22vw] text-lime">
            Power.
          </span>
          <span data-strike className="block whitespace-nowrap pl-[8vw] text-ivory">
            Control.
          </span>
        </h2>

        {/* Main fighter — black background melts into the section */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-full mix-blend-lighten md:w-[66%]">
          <div className="relative h-full w-full">
            <Image
              src={boxerImg}
              alt="Muscular boxer throwing a straight punch in black gloves, lit dramatically against pure black."
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 66vw, 92vw"
              className="object-cover object-[30%_50%] opacity-90 [mask-image:radial-gradient(ellipse_62%_58%_at_55%_50%,black_45%,transparent_100%)]"
            />
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto max-w-[1600px] px-5 pb-24 md:px-10 md:pb-36">
        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
          {/* Layered stills */}
          <div className="relative h-[460px] md:col-span-5 md:h-[620px]">
            <div data-depth="12" className="absolute left-0 top-0 w-[62%] will-change-transform">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={bwImg}
                  alt="Black-and-white photo of a boxer stepping forward in a gym, gloves raised."
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 25vw, 60vw"
                  className="object-cover grayscale"
                />
              </div>
              <p className="eyebrow mt-3 text-sage-light">01 — Footwork</p>
            </div>
            <div data-depth="-10" className="absolute bottom-0 right-0 w-[52%] will-change-transform">
              <div className="relative aspect-[2/3] overflow-hidden border border-line">
                <Image
                  src={bagImg}
                  alt="Boxer working a heavy bag under a striped gym ceiling."
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 22vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="eyebrow mt-3 text-right text-sage-light">02 — Bag work</p>
            </div>
          </div>

          {/* Copy + rounds */}
          <div className="md:col-span-7 md:pl-8 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="text-[clamp(1.3rem,2vw,1.75rem)] font-medium leading-snug">
                Combat training builds more than fitness. It teaches you to stay{" "}
                <span className="text-lime">calm when it gets hard</span>, think under fatigue and move with
                purpose.
              </p>
              <p className="mt-5 max-w-lg leading-relaxed text-ivory/65">
                Sessions use boxing and kickboxing fundamentals, pad work and round-based conditioning. Contact is
                always optional — the focus is technique, coordination and confidence.
              </p>
            </Reveal>

            <ol className="mt-12 grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
              {COMBAT_ROUNDS.map((r, i) => (
                <li key={r.title} className="group relative bg-[#070807] p-6 transition-colors duration-500 hover:bg-ink-2">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-lime transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                  <div className="flex items-baseline justify-between">
                    <span className="eyebrow text-lime">Round 0{i + 1}</span>
                    <span className="font-mono text-[0.7rem] text-sage" aria-hidden="true">03:00</span>
                  </div>
                  <h3 className="display mt-5 text-[2rem] leading-none">{r.title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-ivory/60">{r.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#contact">Start Combat Training</Button>
              <Button href="#journey" variant="ghost">Find Your Goal</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
