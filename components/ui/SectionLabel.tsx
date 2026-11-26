type Props = {
  index: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Small numbered section marker, e.g. "03 — Disciplines". */
export function SectionLabel({ index, label, tone = "light", className }: Props) {
  const light = tone === "light";
  return (
    <p
      className={`eyebrow flex items-center gap-3 ${light ? "text-sage-light" : "text-ink/60"} ${className ?? ""}`}
    >
      <span className={light ? "text-lime" : "text-ink"}>{index}</span>
      <span className={`h-px w-10 ${light ? "bg-ivory/25" : "bg-ink/25"}`} aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}
