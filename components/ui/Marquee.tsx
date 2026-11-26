import type { ReactNode } from "react";

/** Pure-CSS infinite marquee. Content is duplicated for a seamless loop. */
export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative flex overflow-hidden ${className ?? ""}`}>
      <div className="flex shrink-0 animate-marquee motion-reduce:animate-none">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
