import { ArrowRight, CheckCircle2, Lock, Sparkles, Terminal } from "lucide-react";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";

const HIGHLIGHTS = [
  {
    value: "100% Free",
    label: "No paywalls, subscriptions, or virtual economy",
    icon: Sparkles,
  },
  {
    value: "RAM-Only AI",
    label: "15m ephemeral Gemini context, zero DB chat logs",
    icon: Lock,
  },
  {
    value: "25+ Commands",
    label: "Unified Slash (/) and Prefix (!) command support",
    icon: Terminal,
  },
  {
    value: "3-Step Setup",
    label: "OAuth2 invite with automatic welcome guide",
    icon: CheckCircle2,
  },
] as const;

export function HomeSocialProof() {
  return (
    <section
      aria-label="Why Midwave"
      className="py-12 sm:py-16 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-8">
        <Reveal>
          <Card variant="elevated" radius="3xl" className="p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.value}
                    className="p-4 rounded-2xl bg-snow border border-mist/85 space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-soft-blue/25 border border-soft-blue/60 text-cobalt flex items-center justify-center">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="font-display text-lg font-bold text-midnight">
                      {item.value}
                    </div>
                    <p className="text-xs sm:text-sm text-slate leading-relaxed">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-mist flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate">
                Ready to browse every command or check required server permissions?
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="/commands" variant="secondary" size="sm">
                  <span>Browse Commands</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/getting-started" variant="primary" size="sm">
                  <span>Getting Started</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
