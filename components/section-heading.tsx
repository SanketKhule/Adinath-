import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  id: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  id,
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <header className="mb-10 sm:mb-14">
      <p
        className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] ${
          isDark ? "text-paper/70" : "text-ink/65"
        }`}
      >
        <span className={isDark ? "text-amber" : "text-forest"}>{index}</span>
        <span className="h-px flex-1 bg-current opacity-30" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2
        id={id}
        className={`mt-6 max-w-3xl text-balance font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[2.6rem] lg:text-[3.25rem] ${
          isDark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg sm:leading-8 ${
            isDark ? "text-paper/80" : "text-ink-soft"
          }`}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
