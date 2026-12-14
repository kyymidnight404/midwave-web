import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: ReactNode;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
}

/** Shared subpage hero header with a single H1, breadcrumb back link, and optional actions. */
export function PageHeader({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-14 border-b border-mist/80">
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-soft-blue/20 blur-3xl -z-10"
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate hover:text-cobalt transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-blue/25 border border-soft-blue/60 text-cobalt font-semibold text-[11px] uppercase tracking-[0.12em]">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt" aria-hidden="true" />
              {eyebrow}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-midnight leading-[1.12]">
              {title}
            </h1>
            <p className="text-slate text-sm sm:text-base lg:text-lg leading-relaxed">
              {description}
            </p>
          </div>

          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
