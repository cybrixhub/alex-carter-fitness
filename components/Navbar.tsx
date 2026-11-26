"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/content";
import { Magnetic } from "./ui/Magnetic";
import { ArrowSwap, buttonClass } from "./ui/Button";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Background + hide-on-scroll-down, throttled to animation frames.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4 || y < 400) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, Escape to close, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && menuRef.current) {
        const nodes = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>("a, button"),
        ).concat(toggleRef.current ? [toggleRef.current] : []);
        const idx = nodes.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          nodes[nodes.length - 1]?.focus();
        } else if (!e.shiftKey && idx === nodes.length - 1) {
          e.preventDefault();
          nodes[0]?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] bg-lime px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled && !open
            ? "border-b border-line bg-ink/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[var(--nav-h)] max-w-[1600px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-5 md:px-10"
        >
          <a
            href="#top"
            className="group relative z-[60] flex min-w-0 items-center gap-2.5 sm:gap-3"
            aria-label="Alex Carter — home"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center bg-lime font-[family-name:var(--font-archivo)] text-[0.95rem] font-black text-ink [font-stretch:80%]">
              AC
            </span>
            <span className="display-wide min-w-0 whitespace-nowrap text-[0.82rem] leading-none tracking-[0.04em] sm:text-[0.9rem]">
              Alex Carter
              <span className="mt-1 block font-mono text-[0.55rem] font-normal tracking-[0.14em] text-sage-light sm:text-[0.58rem] sm:tracking-[0.22em]">
                Built Different
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-6 xl:flex 2xl:gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? "location" : undefined}
                  className={`link-underline eyebrow whitespace-nowrap !text-[0.66rem] pb-1 transition-colors ${
                    active === l.href ? "text-lime" : "text-ivory/75 hover:text-ivory"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Magnetic>
                <a href="#contact" className={buttonClass("lime", "!min-h-11 whitespace-nowrap !px-5")}>
                  <span>Let&apos;s Talk</span>
                  <ArrowSwap />
                </a>
              </Magnetic>
            </span>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-[60] grid h-11 w-11 shrink-0 place-items-center border border-ivory/20 xl:hidden"
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-px w-5 bg-ivory transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-5 bg-ivory transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="grain fixed inset-0 z-40 flex flex-col bg-ink-2 px-5 pb-8 pt-[calc(var(--nav-h)+2rem)] xl:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <ul className="relative z-10 flex flex-1 flex-col justify-center gap-1">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-1"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <span className="eyebrow text-lime">0{i + 1}</span>
                    <span className="display text-[clamp(2.6rem,12vw,4.5rem)] text-ivory transition-colors group-hover:text-lime">
                      {l.label}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="relative z-10 flex flex-col gap-5 border-t border-line pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a href="#contact" onClick={() => setOpen(false)} className={buttonClass("lime", "w-full")}>
                <span>Let&apos;s Talk</span>
                <ArrowSwap />
              </a>
              <p className="eyebrow text-sage-light">Train your body · Master your mind · Transform your life</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
