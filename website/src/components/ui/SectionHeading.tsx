import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** Consistent uppercase eyebrow, Midnight heading, and Slate supporting copy. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${alignClasses} ${className}`}>
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-blue/25 border border-soft-blue/60 text-cobalt font-semibold text-[11px] uppercase tracking-[0.12em]">
        <span className="w-1.5 h-1.5 rounded-full bg-cobalt" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight text-midnight leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="text-slate text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
