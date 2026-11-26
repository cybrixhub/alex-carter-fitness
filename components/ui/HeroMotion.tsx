"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";

/** Moves the hero media slower than the page and dims it on the way out. */
export function HeroMedia({ children, className }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 180]);
  const opacity = useTransform(scrollY, [0, 900], [1, 0.35]);
  return (
    <motion.div style={{ y, opacity }} className={`will-change-transform ${className ?? ""}`}>
      {children}
    </motion.div>
  );
}

/** Headline drifts up and apart slightly as the visitor scrolls away. */
export function HeroHeadline({ children, className }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, -90]);
  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
