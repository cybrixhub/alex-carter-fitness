import { Check } from "lucide-react";
import Image from "next/image";
import authorImg from "@/public/images/coach-pose.jpg";
import { BOOK_CHAPTERS, BOOK_LEARNINGS } from "@/lib/content";
import { BookStage } from "./3d/BookStage";
import { Button } from "./ui/Button";
import { Reveal, RevealLines } from "./ui/Reveal";
import { SampleDialog } from "./ui/SampleDialog";
import { SectionLabel } from "./ui/SectionLabel";

export function BookShowcase() {
  return (
    <section id="book" aria-labelledby="book-title" className="grain relative overflow-hidden bg-ink">
      {/* Oversized background title */}
      <p
        aria-hidden="true"
        className="display pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 select-none whitespace-nowrap text-[30vw] leading-none text-ivory/[0.025]"
      >
        Built Different
      </p>

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <SectionLabel index="08" label="The Featured Book" />
          <p className="eyebrow flex items-center gap-3 text-lime">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
            New hardcover
          </p>
        </div>

        {/* Hero row */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative h-[440px] sm:h-[560px] lg:col-span-6 lg:h-[720px]">
            <BookStage />
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="eyebrow text-sage-light">Alex Carter presents</p>
            <RevealLines
              className="mt-5"
              lines={[
                <span key="1" id="book-title" className="display text-giant text-lime">Built</span>,
                <span key="2" className="display text-giant text-lime">Different</span>,
              ]}
            />
            <Reveal delay={0.15}>
              <p className="serif mt-6 text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight text-ivory">
                The Science of Building Your Strongest Self
              </p>
              <p className="mt-6 max-w-lg leading-relaxed text-ivory/70">
                Built Different is a practical guide to understanding your body, developing discipline, building
                sustainable habits, and creating a stronger approach to everyday life.
              </p>
              <dl className="mt-8 grid max-w-lg grid-cols-3 border-y border-line">
                {[
                  ["Format", "Hardcover"],
                  ["Chapters", "Seven"],
                  ["Author", "Alex Carter"],
                ].map(([k, v], i) => (
                  <div key={k} className={`py-4 ${i > 0 ? "border-l border-line pl-4" : ""}`}>
                    <dt className="eyebrow !text-[0.6rem] text-sage">{k}</dt>
                    <dd className="mt-2 text-[0.95rem]">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="#contact">Buy the Book</Button>
                <SampleDialog />
              </div>
            </Reveal>
          </div>
        </div>

        {/* About / Learn / Author */}
        <div className="mt-24 grid gap-px bg-line md:mt-32 md:grid-cols-3">
          <Reveal className="bg-ink p-0 md:p-8 md:pl-0" y={20}>
            <div className="py-8 md:py-0">
              <p className="eyebrow text-lime">About the book</p>
              <p className="mt-5 leading-relaxed text-ivory/75">
                Part training manual, part mindset playbook. Built Different distils the principles behind Alex&apos;s
                coaching into clear, actionable chapters — for beginners finding their footing and experienced
                athletes looking for a smarter way forward.
              </p>
              <p className="mt-4 leading-relaxed text-ivory/75">
                No gimmicks, no extremes: just the fundamentals of strength, nutrition, recovery and habit, explained
                with honesty and built to last.
              </p>
            </div>
          </Reveal>
          <Reveal className="bg-ink md:p-8" y={20} delay={0.08}>
            <div className="py-8 md:py-0">
              <p className="eyebrow text-lime">What you will learn</p>
              <ul className="mt-5 space-y-3.5">
                {BOOK_LEARNINGS.map((l) => (
                  <li key={l} className="flex gap-3 leading-snug text-ivory/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="bg-ink md:p-8 md:pr-0" y={20} delay={0.16}>
            <div className="flex gap-5 py-8 md:py-0">
              <div className="relative h-36 w-28 shrink-0 overflow-hidden bg-ink-2">
                <Image
                  src={authorImg}
                  alt="Alex Carter in a studio portrait, looking down with a relaxed, confident stance."
                  fill
                  placeholder="blur"
                  sizes="112px"
                  className="object-cover object-[50%_15%]"
                />
              </div>
              <div>
                <p className="eyebrow text-lime">About the author</p>
                <p className="mt-5 leading-relaxed text-ivory/75">
                  Alex Carter is a human performance coach working across strength, nutrition, combat sports and
                  mobility. Built Different is his first book.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Chapters */}
        <div className="mt-24 md:mt-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h3 className="display text-big">
              Featured <span className="text-outline">chapters</span>
            </h3>
            <p className="eyebrow text-sage-light">Contents</p>
          </div>
          <ol className="mt-10 border-t border-line">
            {BOOK_CHAPTERS.map((c) => (
              <li key={c.n} className="group border-b border-line">
                <div className="relative grid gap-3 py-6 transition-colors duration-500 md:grid-cols-[6rem_1fr_1.1fr] md:items-center md:gap-8 md:py-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-left scale-x-0 bg-ivory/[0.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                  <span className="display relative text-[2.6rem] leading-none text-sage transition-colors duration-500 group-hover:text-lime">
                    {c.n}
                  </span>
                  <h4 className="display-wide relative text-[clamp(1.1rem,1.8vw,1.5rem)] leading-tight">{c.title}</h4>
                  <p className="relative max-w-lg text-[0.95rem] leading-relaxed text-ivory/60">{c.teaser}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.78rem] text-sage-light">
            Built Different is a fictional book created for this demo concept. Cover design is original.
          </p>
        </div>
      </div>
    </section>
  );
}
