import { ArrowRight, ArrowUpRight, CheckCircle2, KeyRound, Shield } from "lucide-react";
import { OAUTH_SCOPES, REQUIRED_PERMISSIONS, SITE_CONFIG, type PermissionTier } from "@/lib/constants";
import { Badge } from "./ui/Badge";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";
import { MidwaveMascot } from "./ui/MidwaveMascot";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const STEPS = [
  {
    num: "01",
    title: "Invite Midwave",
    desc: "Add Midwave to your Discord server; the bot automatically sends a welcome embed with a quick-start guide to the first available channel.",
  },
  {
    num: "02",
    title: "Authorize Permissions",
    desc: "Grant bot and applications.commands scopes along with the channel permissions below (plus optional Manage Roles for /autorole).",
  },
  {
    num: "03",
    title: "Explore Commands",
    desc: "Run /help or !menu in any permitted channel to browse mini-games, creative tools, BMKG weather, media utilities, and Gemini AI.",
  },
] as const;

const TIER_VARIANT: Record<PermissionTier, "cobalt" | "soft" | "mist"> = {
  Required: "cobalt",
  Recommended: "soft",
  Optional: "mist",
};

export function GettingStarted({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section
      id="getting-started"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-10">
        {showHeading && (
          <Reveal>
            <SectionHeading
              eyebrow="Onboarding"
              title="How to get started in three steps."
              description="No dashboards or complicated setup required — authorize Midwave with Discord OAuth2 and start running commands right away."
            />
          </Reveal>
        )}

        {/* Three Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step, idx) => (
            <Reveal key={step.num} delayMs={idx * 60} className="flex">
              <Card variant="interactive" className="p-6 space-y-3 w-full">
                <div className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-cobalt text-white font-mono text-xs font-bold">
                    {step.num}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate">
                    Step {step.num}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-midnight">
                  {step.title}
                </h3>
                <p className="text-sm text-slate leading-relaxed">{step.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Mascot Welcome Callout + Primary CTA */}
        <Reveal>
          <Card
            variant="elevated"
            radius="3xl"
            className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="flex items-start sm:items-center gap-4">
              <MidwaveMascot variant="companion" />
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Automatic Welcome Guide</span>
                </div>
                <h3 className="font-display text-lg font-bold text-midnight">
                  Ready to invite Midwave to your server?
                </h3>
                <p className="text-sm text-slate">
                  Run{" "}
                  <code className="font-mono text-xs text-midnight bg-snow border border-mist px-1.5 py-0.5 rounded">
                    /help
                  </code>{" "}
                  or{" "}
                  <code className="font-mono text-xs text-midnight bg-snow border border-mist px-1.5 py-0.5 rounded">
                    !menu
                  </code>{" "}
                  anytime to inspect all dynamically loaded commands.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <ButtonLink
                href={SITE_CONFIG.discordInviteUrl}
                external
                variant="primary"
                size="md"
              >
                <span>Add to Discord</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/commands" variant="secondary" size="md">
                <span>Explore Commands</span>
                <ArrowRight className="w-4 h-4 text-slate" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Card>
        </Reveal>

        {/* OAuth2 Scopes & Permissions Spec */}
        <Reveal>
          <Card variant="elevated" radius="3xl" className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* OAuth2 Scopes */}
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-midnight">
                  <KeyRound className="w-4 h-4 text-cobalt" aria-hidden="true" />
                  <span>Discord OAuth2 Scopes</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {OAUTH_SCOPES.map((scope) => (
                    <code
                      key={scope}
                      className="px-3 py-1.5 rounded-xl soft-inset font-mono text-xs font-semibold text-cobalt"
                    >
                      {scope}
                    </code>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate leading-relaxed">
                  Both scopes are required so Midwave can register slash
                  commands and respond reliably in server channels.
                </p>
              </div>

              {/* Required Bot Permissions */}
              <div className="lg:col-span-8 space-y-4 lg:border-l lg:border-mist lg:pl-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-midnight">
                  <Shield className="w-4 h-4 text-cobalt" aria-hidden="true" />
                  <span>Bot Permissions</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {REQUIRED_PERMISSIONS.map((perm) => (
                    <div
                      key={perm.name}
                      className="p-3.5 rounded-xl bg-snow border border-mist/85 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-midnight">
                          {perm.name}
                        </span>
                        <Badge
                          variant={TIER_VARIANT[perm.tier]}
                          className="text-[10px] px-2 py-0.5"
                        >
                          {perm.tier}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate leading-relaxed">
                        {perm.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
