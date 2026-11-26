import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import { Magnetic } from "./Magnetic";

type Variant = "lime" | "ghost" | "ink" | "ghost-dark";

const styles: Record<Variant, string> = {
  lime: "bg-lime text-ink hover:bg-ivory",
  ink: "bg-ink text-ivory hover:bg-ink-3",
  ghost: "border border-ivory/25 text-ivory hover:border-lime hover:text-lime",
  "ghost-dark": "border border-ink/25 text-ink hover:bg-ink hover:text-ivory",
};

type Props = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  magnetic?: boolean;
  icon?: boolean;
};

export function buttonClass(variant: Variant = "lime", extra = "") {
  return `group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3.5 font-mono text-[0.72rem] font-medium uppercase leading-none tracking-[0.18em] transition-colors duration-300 ${styles[variant]} ${extra}`;
}

export function ArrowSwap() {
  return (
    <span className="relative inline-flex h-4 w-4 shrink-0 overflow-hidden" aria-hidden="true">
      <ArrowUpRight className="absolute h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 group-hover:translate-x-4" />
      <ArrowUpRight className="absolute h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

/** Call-to-action link with a sliding arrow and optional magnetic pull. */
export function Button({
  variant = "lime",
  magnetic = true,
  icon = true,
  className,
  children,
  ...rest
}: Props) {
  const link = (
    <a {...rest} className={buttonClass(variant, className)}>
      <span>{children}</span>
      {icon && <ArrowSwap />}
    </a>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
