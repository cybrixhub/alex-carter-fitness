import { Mail, MapPin } from "lucide-react";
import Image from "next/image";
import flexImg from "@/public/images/coach-flex.jpg";
import { Button } from "./ui/Button";
import { ContactForm } from "./ui/ContactForm";
import { Parallax } from "./ui/Parallax";
import { Reveal, RevealLines } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function CTA() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="grain relative overflow-hidden bg-ink">
      {/* Cinematic background */}
      <Parallax className="absolute inset-0" offset={8}>
        <Image
          src={flexImg}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[62%_30%] opacity-55"
        />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <SectionLabel index="13" label="Start Here" />

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <RevealLines
              lines={[
                <span key="1" id="cta-title" className="display text-giant">Your next</span>,
                <span key="2" className="display text-giant">version</span>,
                <span key="3" className="display text-giant text-lime">starts here.</span>,
              ]}
            />
            <Reveal delay={0.15}>
              <p className="serif mt-8 max-w-md text-[clamp(1.5rem,2.3vw,2rem)] leading-tight text-ivory/90">
                Stop waiting for the perfect moment. Start building a stronger version of yourself.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="#enquiry">Start Your Journey</Button>
                <Button href="#book" variant="ghost">
                  Explore the Book
                </Button>
              </div>
              <ul className="mt-12 space-y-3 text-[0.95rem] text-ivory/70">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
                  <a href="mailto:hello@builtdifferent.example" className="link-underline hover:text-ivory">
                    hello@builtdifferent.example
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-lime" aria-hidden="true" />
                  In-person studio sessions · Online worldwide
                </li>
              </ul>
            </Reveal>
          </div>

          <div id="enquiry" className="scroll-mt-28 lg:col-span-6 lg:pt-4">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
