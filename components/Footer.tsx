import { DISCIPLINES, NAV_LINKS } from "@/lib/content";
import { InstagramIcon, LinkedinIcon, TiktokIcon, YoutubeIcon } from "./ui/SocialIcons";

const SOCIALS = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "YouTube", Icon: YoutubeIcon },
  { label: "TikTok", Icon: TiktokIcon },
  { label: "LinkedIn", Icon: LinkedinIcon },
];

const CREDITS = [
  "Mehdi Pezhvak",
  "Aaron Brogden",
  "Ambitious Studio / Rick Barrett",
  "Andrii Solok",
  "Katie Smith",
  "Sonny Mauricio",
  "Monaz Hastam",
  "Leanna Myers",
  "Mohanad Karawanchy",
  "Metin Ozer",
  "Farkas Mario",
  "Logan Weaver",
  "Lisa-Marie Theck",
  "Michael Starkie",
  "Anna Rosar",
  "Sonnie Hiles",
  "Scott Broome",
  "Thierry Lemaitre",
  "Jakub Klucky",
  "Alora Griffiths",
  "Sergio Kian",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink" aria-labelledby="footer-title">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-12 lg:col-span-4">
            <h2 id="footer-title" className="display-wide text-[1.4rem] leading-none">
              Alex Carter
            </h2>
            <p className="eyebrow mt-3 text-lime">Human Performance Coach</p>
            <p className="mt-6 max-w-sm leading-relaxed text-ivory/60">
              Built Different is a complete approach to training, nutrition, combat, mobility and mindset — for people
              who want a stronger body, a sharper mind and a better life.
            </p>
            <ul className="mt-8 flex gap-2" aria-label="Social media">
              {SOCIALS.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#top"
                    aria-label={`${label} (demo link)`}
                    className="grid h-11 w-11 place-items-center border border-ivory/15 text-ivory/70 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-4 lg:col-span-2">
            <p className="eyebrow text-sage">Navigate</p>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-ivory/75 hover:text-ivory">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4 lg:col-span-3">
            <p className="eyebrow text-sage">Disciplines</p>
            <ul className="mt-5 space-y-2.5">
              {DISCIPLINES.map((d) => (
                <li key={d.id}>
                  <a href={d.href} className="link-underline text-ivory/75 hover:text-ivory">
                    {d.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <p className="eyebrow text-sage">The book</p>
            <a href="#book" className="group mt-5 block">
              <span className="display block text-[2rem] leading-[0.9] text-lime transition-colors group-hover:text-ivory">
                Built
                <br />
                Different
              </span>
              <span className="mt-2 block text-[0.85rem] text-ivory/55">Read a sample →</span>
            </a>
            <p className="eyebrow mt-10 text-sage">Contact</p>
            <a href="mailto:hello@builtdifferent.example" className="link-underline mt-4 inline-block break-words text-[0.9rem] text-ivory/75 hover:text-ivory">
              hello@builtdifferent.example
            </a>
          </div>
        </div>
      </div>

      {/* Signature wordmark */}
      <div className="mx-auto mt-20 max-w-[1600px] px-5 md:px-10" aria-hidden="true">
        <p className="display select-none text-center text-[clamp(4rem,19.5vw,19.5rem)] leading-[0.78] text-ivory/[0.06]">
          Built Different
        </p>
      </div>

      <div className="mx-auto max-w-[1600px] border-t border-line px-5 py-8 md:px-10">
        <div className="flex flex-col gap-4 text-[0.78rem] text-ivory/45 md:flex-row md:items-start md:justify-between">
          <p>© 2026 Built Different. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">
            Alex Carter, Built Different and the book are a fictional demo brand. Content is illustrative and is not
            medical, nutritional or professional advice. Photography via Unsplash: {CREDITS.join(", ")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
