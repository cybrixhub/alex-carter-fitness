import Image from "next/image";
import heroImg from "@/public/images/coach-hero.jpg";
import { Button } from "./ui/Button";
import { HeroHeadline, HeroMedia } from "./ui/HeroMotion";

const delay = (s: number) => ({ animationDelay: `${s}s` });

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="grain relative min-h-[100svh] overflow-hidden bg-ink"
    >
      {/* Column hairlines */}
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      {/* Coach photograph */}
      <HeroMedia className="absolute inset-0 md:left-auto md:w-[60%] lg:w-[56%]">
        <div className="relative h-full w-full overflow-hidden">
          <div className="settle absolute inset-0">
            <Image
              src={heroImg}
              alt="Alex Carter, a bearded, tattooed athlete, standing shirtless against a dark studio backdrop with both hands resting on his head."
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 56vw, (min-width: 768px) 60vw, 100vw"
              className="object-cover object-[50%_18%] md:object-[50%_22%]"
            />
          </div>
          {/* Atmosphere */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" aria-hidden="true" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/20 to-transparent md:block" aria-hidden="true" />
          <div className="absolute inset-y-0 right-0 hidden w-1/4 bg-gradient-to-l from-ink/70 to-transparent md:block" aria-hidden="true" />
          {/* Entrance curtain */}
          <div className="curtain absolute inset-0 bg-ink" aria-hidden="true" />
        </div>
      </HeroMedia>

      {/* Rotating seal */}
      <a
        href="#about"
        aria-label="Scroll to meet Alex"
        className="fade-up group absolute right-5 top-[calc(var(--nav-h)+1.5rem)] z-20 hidden h-32 w-32 md:right-10 md:block lg:top-[38%]"
        style={delay(1.4)}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow motion-reduce:animate-none" aria-hidden="true">
          <defs>
            <path id="seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text className="fill-ivory font-mono text-[13.2px] uppercase tracking-[0.32em]">
            <textPath href="#seal-path">Train your body · Master your mind · Transform ·</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:scale-110">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 4v16M5 13l7 7 7-7" />
          </svg>
        </span>
      </a>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-7 pt-[calc(var(--nav-h)+1.5rem)] md:px-10 md:pb-8">
        {/* Intro block — sits top-left on desktop, under the headline on mobile */}
        <div className="order-2 mt-6 max-w-md md:order-1 md:mb-auto md:mt-[5svh] md:pb-10">
          <p className="fade-up eyebrow flex items-center gap-3 text-sage-light" style={delay(0.9)}>
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
            Human Performance Coach
          </p>
          <p
            className="fade-up serif mt-5 text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.02] text-ivory"
            style={delay(1.05)}
          >
            Stronger Body.
            <br />
            Sharper Mind. <span className="text-lime">Better Life.</span>
          </p>
          <p className="fade-up mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ivory/70" style={delay(1.2)}>
            Transform the way you move, train, eat, and live with a performance-driven approach to fitness.
          </p>
          <div className="fade-up mt-8 flex flex-wrap gap-3" style={delay(1.35)}>
            <Button href="#programs">Explore Programs</Button>
            <Button href="#contact" variant="ghost">
              Work With Alex
            </Button>
          </div>
        </div>

        {/* Headline */}
        <HeroHeadline className="order-1 md:order-2">
          <h1 id="hero-title" className="display text-[clamp(4.6rem,min(17.5vw,24svh),17.5rem)] leading-[0.8] max-md:text-[clamp(3.25rem,19.5vw,9rem)]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="rise block" style={delay(0.35)}>
                Built
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="rise block text-lime" style={delay(0.5)}>
                Different.
              </span>
            </span>
            <span className="sr-only"> — Alex Carter, Human Performance Coach</span>
          </h1>
        </HeroHeadline>

        {/* Bottom rail */}
        <div
          className="fade-up order-3 mt-6 hidden items-end justify-between gap-8 border-t border-line pt-5 md:flex"
          style={delay(1.5)}
        >
          <ul className="flex gap-10 eyebrow text-ivory/70">
            <li><span className="mr-2 text-lime">01</span>Train your body</li>
            <li><span className="mr-2 text-lime">02</span>Master your mind</li>
            <li><span className="mr-2 text-lime">03</span>Transform your life</li>
          </ul>
          <a href="#about" className="flex items-center gap-4 eyebrow text-ivory/70 transition-colors hover:text-lime">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-ivory/15" aria-hidden="true">
              <span className="scroll-line absolute inset-0 bg-lime" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
