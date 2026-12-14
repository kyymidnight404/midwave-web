import { ArrowRight, ArrowUpRight, CloudSun, Gamepad2, Image as ImageIcon, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Badge } from "./ui/Badge";
import { ButtonLink } from "./ui/Button";
import { MidwaveMascot } from "./ui/MidwaveMascot";

const HERO_SUMMARY = [
  { label: "4 Mini-Games", icon: Gamepad2 },
  { label: "4 Creative Generators", icon: ImageIcon },
  { label: "BMKG & Check-in", icon: CloudSun },
  { label: "Gemini AI", icon: Sparkles },
] as const;

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden scroll-mt-20 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle calm sky-blue radial wash */}
      <div
        className="pointer-events-none absolute -top-28 right-0 w-[560px] h-[560px] rounded-full bg-soft-blue/25 blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand Value Prop */}
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="soft" className="px-3 py-1.5 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-cobalt" aria-hidden="true" />
              Discord Entertainment Bot
            </Badge>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-midnight leading-[1.08]">
              Making Discord{" "}
              <span className="text-cobalt">More Fun.</span>
            </h1>

            <p className="text-slate text-base sm:text-lg leading-relaxed max-w-xl">
              Everything your Discord community needs. Play games, create
              content, explore utilities, and chat with AI — all powered by
              Midwave.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <ButtonLink
                href={SITE_CONFIG.discordInviteUrl}
                external
                variant="primary"
                size="lg"
              >
                <span>Add to Discord</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="/features"
                variant="secondary"
                size="lg"
              >
                <span>Explore Features</span>
                <ArrowRight className="w-4 h-4 text-slate" aria-hidden="true" />
              </ButtonLink>
            </div>

            {/* Compact Feature Summary */}
            <div className="pt-5 border-t border-mist/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {HERO_SUMMARY.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 rounded-xl bg-surface/85 border border-mist px-3 py-2.5 shadow-[var(--mw-shadow-soft-sm)]"
                  >
                    <span className="w-7 h-7 rounded-lg bg-soft-blue/30 text-cobalt flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-midnight leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Midwave Mascot Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Soft outer neumorphic pedestal */}
              <div className="relative soft-card rounded-[32px] p-6 sm:p-8 flex flex-col items-center">
                {/* Subtle decorative blue accents */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-[24px] border border-dashed border-soft-blue/70"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute top-5 right-5 w-16 h-16 rounded-full bg-soft-blue/25"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute bottom-6 left-5 w-10 h-10 rounded-2xl bg-sky/15 border border-soft-blue/40"
                  aria-hidden="true"
                />

                {/* Authentic 3D Cat Mascot */}
                <div className="relative z-10 py-2">
                  <MidwaveMascot variant="hero" priority />
                </div>

                {/* Restrained Interactive Command Pills */}
                <div className="relative z-10 mt-5 w-full flex flex-wrap items-center justify-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-snow border border-mist font-mono text-xs font-medium text-midnight shadow-[var(--mw-shadow-soft-sm)]">
                    /ai
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-soft-blue/25 border border-soft-blue/70 font-mono text-xs font-medium text-cobalt">
                    /media brat
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-snow border border-mist font-mono text-xs font-medium text-midnight shadow-[var(--mw-shadow-soft-sm)]">
                    !quiz
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
