import type { HTMLAttributes, ReactNode } from "react";

type CardVariant = "elevated" | "interactive" | "inset" | "dark";
type CardRadius = "2xl" | "3xl";

const VARIANT_CLASSES: Record<CardVariant, string> = {
  elevated: "soft-card",
  interactive: "soft-card soft-card-hover",
  inset: "soft-inset",
  dark: "bg-midnight text-white border border-white/10 shadow-[var(--mw-shadow-soft-lg)]",
};

const RADIUS_CLASSES: Record<CardRadius, string> = {
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
};

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  radius?: CardRadius;
  children: ReactNode;
}

/** Reusable Soft UI card container across elevated, inset, and Midnight surfaces. */
export function Card({
  variant = "elevated",
  radius = "2xl",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`${VARIANT_CLASSES[variant]} ${RADIUS_CLASSES[radius]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
