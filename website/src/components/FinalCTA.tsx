import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Badge } from "./ui/Badge";
import { GitHubIcon } from "./ui/BrandIcons";
import { ButtonLink } from "./ui/Button";
import { MidwaveMascot } from "./ui/MidwaveMascot";
import { Reveal } from "./ui/Reveal";

export function FinalCTA() {
  return (
    <section
      aria-label="Invite Midwave"
      className="py-12 sm:py-16 lg:py-20 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-midnight text-white border border-white/10 shadow-[var(--mw-shadow-soft-lg)] p-8 sm:p-12 lg:p-14">
            {/* Subtle Cobalt Accent Glow */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cobalt/25 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 max-w-2xl">
                <MidwaveMascot variant="companion" decorative />

                <div className="space-y-2.5">
                  <Badge
                    variant="dark"
                    className="border-sky/35 bg-cobalt/20 text-soft-blue"
                  >
                    Deploy to Discord
                  </Badge>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                    Making Discord More Fun.
                  </h2>
                  <p className="text-mist/85 text-sm sm:text-base leading-relaxed">
                    Bring mini-games, creative PNG generators, BMKG weather,
                    media utilities, and Gemini AI to your server with one bot.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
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
                  href={SITE_CONFIG.githubUrl}
                  external
                  variant="dark"
                  size="lg"
                  className="border-white/20 hover:bg-white/10"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
