"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FAQS } from "@/lib/content";
import { ArrowSwap, buttonClass } from "./ui/Button";
import { RevealLines } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-ink-2">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <SectionLabel index="12" label="FAQ" />
            <RevealLines
              className="mt-8"
              lines={[
                <span key="1" id="faq-title" className="display text-big">Questions,</span>,
                <span key="2" className="serif text-[clamp(2.3rem,5vw,4.75rem)] leading-none text-lime">answered.</span>,
              ]}
            />
            <p className="mt-6 max-w-sm leading-relaxed text-ivory/65">
              Can&apos;t find what you&apos;re looking for? Send a message and Alex&apos;s team will get back to you.
            </p>
            <a href="#contact" className={buttonClass("ghost", "mt-8")}>
              <span>Ask a question</span>
              <ArrowSwap />
            </a>
          </div>
        </div>

        <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className={`font-mono text-[0.7rem] transition-colors ${isOpen ? "text-lime" : "text-sage"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-[clamp(1.1rem,1.6vw,1.4rem)] font-medium leading-snug transition-colors ${
                          isOpen ? "text-ivory" : "text-ivory/80 group-hover:text-ivory"
                        }`}
                      >
                        {f.q}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative grid h-10 w-10 shrink-0 place-items-center border transition-colors duration-300 ${
                        isOpen ? "border-lime bg-lime text-ink" : "border-ivory/20 text-ivory group-hover:border-ivory/50"
                      }`}
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span
                        className={`absolute h-3.5 w-px bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? "rotate-90 scale-y-0" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pl-9 leading-relaxed text-ivory/65">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
