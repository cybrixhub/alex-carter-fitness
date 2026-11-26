"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Distance (in % of the element) travelled across one viewport pass. */
  offset?: number;
};

/** Subtle scroll-linked vertical drift. Transform-only, no layout work. */
export function Parallax({ children, className, offset = 8 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-offset}%`, `${offset}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        style={{ y }}
        className="relative -top-[10%] h-[120%] w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
