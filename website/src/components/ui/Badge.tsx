import type { ReactNode } from "react";

type BadgeVariant =
  | "cobalt"
  | "soft"
  | "mist"
  | "success"
  | "warning"
  | "error"
  | "dark"
  | "mono";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  cobalt: "bg-cobalt text-white border border-royal/30",
  soft: "bg-soft-blue/30 text-royal border border-soft-blue/70",
  mist: "bg-snow text-slate border border-mist",
  success: "bg-success/10 text-success border border-success/30",
  warning: "bg-warning/12 text-[#9a6310] border border-warning/35",
  error: "bg-error/10 text-error border border-error/30",
  dark: "bg-midnight text-white border border-white/10",
  mono: "bg-snow text-midnight border border-mist font-mono shadow-[var(--mw-shadow-neu-inset)]",
};

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

/** Compact pill badge or command token chip. */
export function Badge({
  variant = "soft",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium leading-none ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
