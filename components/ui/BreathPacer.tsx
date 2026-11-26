"use client";

import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const PHASES = [
  { label: "Breathe in", secs: 4, scale: 1 },
  { label: "Hold", secs: 2, scale: 1 },
  { label: "Breathe out", secs: 6, scale: 0.55 },
] as const;

/** A simple guided breathing pacer: 4s in, 2s hold, 6s out. */
export function BreathPacer() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [left, setLeft] = useState<number>(PHASES[0].secs);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      if (left > 1) {
        setLeft(left - 1);
        return;
      }
      const next = (phase + 1) % PHASES.length;
      if (next === 0) setCycles((c) => c + 1);
      setPhase(next);
      setLeft(PHASES[next].secs);
    }, 1000);
    return () => window.clearTimeout(t);
  }, [running, left, phase]);

  const toggle = () => {
    if (running) {
      setRunning(false);
      setPhase(0);
      setLeft(PHASES[0].secs);
      return;
    }
    setCycles(0);
    setRunning(true);
  };

  const current = PHASES[phase];

  return (
    <div className="flex flex-col items-center border border-line-dark bg-ivory/60 p-8 text-center">
      <p className="eyebrow text-ink/55">Try it now — 60 seconds</p>
      <div className="relative my-8 grid aspect-square w-full max-w-[260px] place-items-center">
        <span className="absolute inset-0 rounded-full border border-ink/15" aria-hidden="true" />
        <span className="absolute inset-[14%] rounded-full border border-dashed border-ink/15" aria-hidden="true" />
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-sage/25"
          animate={{ scale: running ? current.scale : 0.55 }}
          transition={{ duration: running ? current.secs : 0.8, ease: "easeInOut" }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute inset-[22%] rounded-full bg-ink"
          animate={{ scale: running ? current.scale : 0.7 }}
          transition={{ duration: running ? current.secs : 0.8, ease: "easeInOut" }}
        />
        <span className="relative z-10 text-ivory" aria-live="polite">
          <span className="serif block text-[1.6rem] leading-none">{running ? current.label : "Ready"}</span>
          <span className="mt-2 block font-mono text-[0.75rem] tracking-[0.2em] text-lime">
            {running ? `${left}s` : "4 · 2 · 6"}
          </span>
        </span>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={running}
        className="inline-flex min-h-12 items-center gap-3 border border-ink/25 px-6 font-mono text-[0.72rem] uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-ivory"
      >
        {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        {running ? "Stop" : "Start breathing"}
      </button>
      <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink/45">
        {cycles > 0 ? `${cycles} ${cycles === 1 ? "cycle" : "cycles"} complete` : "In 4 · Hold 2 · Out 6"}
      </p>
    </div>
  );
}
