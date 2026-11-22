import Image from "next/image";

type MascotVariant = "navbar" | "hero" | "companion" | "avatar" | "empty";

interface VariantConfig {
  frameClass: string;
  paddingClass: string;
  sizes: string;
  width: number;
  height: number;
}

const VARIANT_MAP: Record<MascotVariant, VariantConfig> = {
  navbar: {
    frameClass:
      "w-9 h-9 rounded-xl bg-black border border-sky/45 shadow-[var(--mw-shadow-soft-sm)]",
    paddingClass: "pt-1 px-1 pb-0",
    sizes: "36px",
    width: 36,
    height: 36,
  },
  hero: {
    frameClass:
      "w-56 h-56 sm:w-68 sm:h-68 lg:w-76 lg:h-76 rounded-[28px] bg-black border-2 border-soft-blue/70 shadow-[0_24px_50px_-14px_rgba(23,105,232,0.34)] mascot-float",
    paddingClass: "pt-4 px-4 pb-0",
    sizes: "(max-width: 640px) 224px, (max-width: 1024px) 272px, 304px",
    width: 320,
    height: 320,
  },
  companion: {
    frameClass:
      "w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-black border border-sky/50 shadow-[var(--mw-shadow-soft-md)] shrink-0",
    paddingClass: "pt-1.5 px-1.5 pb-0",
    sizes: "80px",
    width: 96,
    height: 96,
  },
  avatar: {
    frameClass:
      "w-9 h-9 rounded-full bg-black border border-sky/55 shrink-0",
    paddingClass: "pt-1 px-1 pb-0",
    sizes: "36px",
    width: 40,
    height: 40,
  },
  empty: {
    frameClass:
      "w-20 h-20 rounded-2xl bg-black border border-soft-blue/70 shadow-[var(--mw-shadow-soft-md)] mx-auto",
    paddingClass: "pt-2 px-2 pb-0",
    sizes: "80px",
    width: 96,
    height: 96,
  },
};

interface MidwaveMascotProps {
  variant: MascotVariant;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}

/**
 * Renders the authentic Midwave 3D white cat mascot with blue scarf inside
 * a tailored black-studio frame so dark whiskers and fur silhouette stay intact.
 */
export function MidwaveMascot({
  variant,
  priority = false,
  decorative = false,
  className = "",
}: MidwaveMascotProps) {
  const config = VARIANT_MAP[variant];

  return (
    <div
      className={`relative overflow-hidden flex items-end justify-center select-none ${config.frameClass} ${config.paddingClass} ${className}`}
      aria-hidden={decorative || undefined}
    >
      <Image
        src="/midwave-mascot.png"
        alt={decorative ? "" : "Midwave 3D white cat mascot wearing a blue scarf"}
        width={config.width}
        height={config.height}
        sizes={config.sizes}
        priority={priority}
        className="w-full h-full object-contain object-bottom"
      />
    </div>
  );
}
