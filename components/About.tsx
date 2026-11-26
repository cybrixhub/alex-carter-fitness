import Image from "next/image";
import portraitImg from "@/public/images/coach-portrait.jpg";
import rackImg from "@/public/images/rack.jpg";
import { Marquee } from "./ui/Marquee";
import { ImageReveal, Reveal, RevealLines } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { Parallax } from "./ui/Parallax";

const PILLARS = [
  {
    n: "01",
    title: "Philosophy",
    body: "Fitness is not a punishment or a phase. It is the practice of becoming more capable — physically, mentally and in everyday life.",
  },
  {
    n: "02",
    title: "Approach",
    body: "Strength, conditioning, combat, mobility and nutrition, combined into one coherent plan instead of a dozen disconnected trends.",
  },
  {
    n: "03",
    title: "Discipline",
    body: "Show up. Do the work well. Recover properly. Repeat. Alex trains the same way he coaches — consistently, and without shortcuts.",
  },
];

const BAND = ["Strength", "Nutrition", "Boxing", "Kickboxing", "Yoga", "Mobility", "Endurance", "Mindset"];

export function About() {
  return (
    <>
      {/* Discipline band — the bridge from dark to light */}
      <div className="relative z-10 border-y border-ink bg-lime py-4 text-ink" aria-hidden="true">
        <Marquee>
          {BAND.map((w) => (
            <span key={w} className="flex items-center">
              <span className="display px-6 text-[clamp(1.6rem,3vw,2.6rem)] leading-none">{w}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
                <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
              </svg>
            </span>
          ))}
        </Marquee>
      </div>

      <section
        id="about"
        aria-labelledby="about-title"
        className="relative overflow-hidden bg-ivory text-ink"
      >
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-8">
            <div className="md:col-span-12">
              <SectionLabel index="02" label="Introducing Alex Carter" tone="dark" />
            </div>

            <RevealLines
              as="h2"
              className="md:col-span-11 lg:col-span-10"
              lines={[
                <span key="a" id="about-title" className="display text-huge">
                  More than a trainer.
                </span>,
                <span key="b" className="serif text-[clamp(2.6rem,6.6vw,6.5rem)] leading-[0.95] text-sage">
                  A better way to live.
                </span>,
              ]}
            />
          </div>

          <div className="mt-16 grid gap-y-16 md:mt-24 md:grid-cols-12 md:gap-x-8">
            {/* Imagery */}
            <div className="relative md:col-span-6 lg:col-span-5">
              <ImageReveal className="relative aspect-[4/5] w-full bg-ink">
                <Image
                  src={portraitImg}
                  alt="Portrait of Alex Carter looking into the camera, one hand on his hip, against a deep blue studio wall."
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-[50%_18%]"
                />
              </ImageReveal>

              <div className="absolute -bottom-10 right-0 w-[44%] translate-x-[6%] border-[6px] border-ivory md:-bottom-16 md:-right-[6%] md:translate-x-0 lg:-right-[24%]">
                <Parallax className="relative aspect-[3/4] w-full bg-ink" offset={6}>
                  <Image
                    src={rackImg}
                    alt="A hand reaching for a dumbbell on a gym rack."
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 22vw, 44vw"
                    className="object-cover"
                  />
                </Parallax>
              </div>

              <p className="eyebrow absolute left-0 top-0 bg-lime px-3 py-2 text-ink">Coach · Author · Athlete</p>
            </div>

            {/* Copy */}
            <div className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7 md:pt-8">
              <Reveal>
                <p className="text-[clamp(1.35rem,2.1vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.01em]">
                  Alex Carter is a human performance coach who blends{" "}
                  <span className="serif text-[1.12em]">strength training, nutrition, martial arts and yoga</span>{" "}
                  into one complete system — built for people who want to look better, move better and live with
                  more intent.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl leading-relaxed text-ink/70">
                  Equal parts coach, training partner and teacher, Alex works with beginners and seasoned athletes
                  alike. Sessions are honest, structured and never generic — because no two bodies, lives or goals are
                  the same.
                </p>
              </Reveal>

              <ol className="mt-12 border-t border-line-dark">
                {PILLARS.map((p, i) => (
                  <li key={p.n} className="border-b border-line-dark">
                    <Reveal delay={i * 0.08} y={16} className="grid grid-cols-[3rem_1fr] gap-4 py-6 md:grid-cols-[3.5rem_10rem_1fr]">
                      <span className="eyebrow pt-1 text-sage">{p.n}</span>
                      <h3 className="display-wide text-[1.05rem] leading-tight">{p.title}</h3>
                      <p className="col-start-2 text-[0.95rem] leading-relaxed text-ink/70 md:col-start-3">{p.body}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>

              <Reveal delay={0.1} className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow text-sage">Author of</p>
                  <a href="#book" className="group mt-2 inline-flex items-baseline gap-3">
                    <span className="display text-[2.4rem] leading-none transition-colors group-hover:text-sage">
                      Built Different
                    </span>
                    <span className="eyebrow text-ink/60 transition-transform duration-500 group-hover:translate-x-1">
                      → The book
                    </span>
                  </a>
                </div>
                <p className="serif text-[2.6rem] leading-none text-ink/80" aria-label="Signed, Alex Carter">
                  Alex Carter
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
