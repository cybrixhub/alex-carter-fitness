import Image from "next/image";
import studioImg from "@/public/images/yoga-studio.jpg";
import mindfulImg from "@/public/images/mindful.jpg";
import porchImg from "@/public/images/stretch-porch.jpg";
import { YOGA_PRACTICES } from "@/lib/content";
import { BreathPacer } from "./ui/BreathPacer";
import { Parallax } from "./ui/Parallax";
import { ImageReveal, Reveal, RevealLines } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function Yoga() {
  return (
    <section id="yoga" aria-labelledby="yoga-title" className="relative bg-[#e4e5dc] text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="flex flex-col items-center text-center">
          <SectionLabel index="07" label="Yoga, Mobility & Recovery" tone="dark" />
          <RevealLines
            className="mt-10"
            lines={[
              <span key="1" id="yoga-title" className="display text-huge">Strength is also</span>,
              <span key="2" className="serif text-[clamp(2.6rem,7vw,7rem)] leading-[0.95] text-sage">
                knowing when to slow down.
              </span>,
            ]}
          />
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-xl leading-relaxed text-ink/70">
              Progress happens between sessions. Yoga, mobility and breath work restore range, calm the nervous system
              and keep you training — and living — for the long run.
            </p>
          </Reveal>
        </div>

        <ImageReveal className="relative mt-16 aspect-[16/10] w-full md:mt-24 md:aspect-[21/9]">
          <Parallax className="absolute inset-0" offset={6}>
            <Image
              src={studioImg}
              alt="A calm, minimal yoga studio with soft daylight, a wooden bench and a person stretching on a mat."
              fill
              placeholder="blur"
              sizes="100vw"
              className="object-cover object-[50%_60%]"
            />
          </Parallax>
        </ImageReveal>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
          {/* Practices */}
          <div className="md:col-span-12 lg:col-span-7">
            <p className="eyebrow text-ink/55">The practice</p>
            <ul className="mt-6 grid border-t border-line-dark sm:grid-cols-2 sm:gap-x-10">
              {YOGA_PRACTICES.map((p, i) => (
                <li key={p.title} className="border-b border-line-dark">
                  <Reveal delay={(i % 2) * 0.08} y={12} className="flex items-baseline gap-5 py-5">
                    <span className="font-mono text-[0.7rem] text-sage">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="serif text-[1.9rem] leading-none">{p.title}</h3>
                      <p className="mt-2 text-[0.92rem] leading-relaxed text-ink/60">{p.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
              <li className="hidden items-center border-b border-line-dark py-5 sm:flex">
                <a href="#contact" className="link-underline eyebrow pb-1 text-ink">
                  Book a mobility session →
                </a>
              </li>
            </ul>

            <div className="mt-12 grid grid-cols-5 gap-4">
              <ImageReveal className="relative col-span-3 aspect-[4/3]" from="left">
                <Image
                  src={porchImg}
                  alt="Man in a grey T-shirt sitting on a sunny wooden porch, reaching forward into a hamstring stretch."
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 30vw, 60vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div className="col-span-2 flex flex-col justify-end">
                <p className="serif text-[1.5rem] leading-tight text-ink/80">
                  “Recovery isn&apos;t the absence of training. It&apos;s part of it.”
                </p>
                <p className="eyebrow mt-4 text-ink/50">— Alex Carter</p>
              </div>
            </div>
          </div>

          {/* Breathing + portrait */}
          <div className="grid gap-4 sm:grid-cols-2 md:col-span-12 lg:col-span-5 lg:grid-cols-1">
            <ImageReveal className="relative aspect-[4/5] sm:aspect-auto lg:aspect-[16/11]" from="right">
              <Image
                src={mindfulImg}
                alt="A person sitting quietly on a grassy ridge, looking out over sunlit mountains."
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-[50%_70%]"
              />
            </ImageReveal>
            <BreathPacer />
          </div>
        </div>
      </div>
    </section>
  );
}
