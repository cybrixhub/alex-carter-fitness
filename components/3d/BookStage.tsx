"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const BookCanvas = dynamic(() => import("./BookCanvas"), { ssr: false });

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static CSS rendition of the cover — shown before (or instead of) WebGL. */
function BookPoster({ hidden }: { hidden: boolean }) {
  return (
    <div
      className={`absolute inset-0 grid place-items-center transition-opacity duration-700 ${hidden ? "opacity-0" : "opacity-100"}`}
      aria-hidden="true"
    >
      <div className="relative aspect-[1.5/2.2] w-[46%] max-w-[300px] [transform:perspective(1200px)_rotateY(-22deg)]">
        <div className="absolute inset-y-0 -left-[7%] w-[8%] origin-right bg-[#0a0c0a] [transform:rotateY(-70deg)]" />
        <div className="absolute inset-0 flex flex-col justify-between bg-[#0d0f0d] p-[9%] shadow-[30px_40px_60px_-20px_rgba(0,0,0,0.9)]">
          <span className="font-mono text-[0.55rem] tracking-[0.3em] text-ivory/80">ALEX CARTER</span>
          <span className="display text-[clamp(2rem,5.4vw,4.4rem)] leading-[0.82] text-lime">
            Built
            <br />
            Different
          </span>
          <span>
            <span className="mb-3 block h-px w-full bg-lime" />
            <span className="serif block text-[0.95rem] leading-tight text-ivory/85">
              The Science of Building Your Strongest Self
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function BookStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && supportsWebGL()) setMount(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  return (
    <div ref={ref} className="relative h-full w-full">
      {/* Spotlight + floor glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_42%,rgba(243,241,233,0.10),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-[15%] bottom-[8%] h-[18%] bg-[radial-gradient(ellipse_at_center,rgba(215,255,53,0.10),transparent_70%)]"
        aria-hidden="true"
      />
      <BookPoster hidden={ready} />
      {mount && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <BookCanvas active={visible} onReady={onReady} />
        </div>
      )}
      <p
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-2 flex items-center justify-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ivory/55 transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M5 2 1 6l4 4M17 2l4 4-4 4M1 6h20" />
        </svg>
        Drag to rotate · 360°
      </p>
      <span className="sr-only">
        A matte black hardcover book titled Built Different by Alex Carter, with electric lime lettering, rotating
        gently in a spotlight.
      </span>
    </div>
  );
}
