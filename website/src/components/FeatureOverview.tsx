import Link from "next/link";
import {
  ArrowRight,
  CloudSun,
  Film,
  Gamepad2,
  HeartHandshake,
  Palette,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

interface FeatureCategory {
  title: string;
  description: string;
  command: string;
  href: string;
  icon: LucideIcon;
}

const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    title: "Games",
    description:
      "Four interactive Discord mini-games with unified lobbies, secret 1v1 button choices, and zero points.",
    command: "!ttt @user",
    href: "#games",
    icon: Gamepad2,
  },
  {
    title: "Creative Tools",
    description:
      "In-memory PNG generators for Brat artwork, dynamic Instagram Post Frames, Quoted Chat screenshots, and safe echo.",
    command: "/media brat",
    href: "#creative-tools",
    icon: Palette,
  },
  {
    title: "Media Utilities",
    description:
      "Download public videos with yt-dlp, browse Pinterest pins, explore AniList anime details, and fetch song lyrics.",
    command: "/media download",
    href: "#media-utilities",
    icon: Film,
  },
  {
    title: "Weather & Utilities",
    description:
      "Live BMKG Indonesia weather forecasts, sandboxed safe math evaluation, and real-time bot connection diagnostics.",
    command: "/weather",
    href: "#media-utilities",
    icon: CloudSun,
  },
  {
    title: "Social Interactions",
    description:
      "Eleven expressive anime GIF reactions including hug, pat, slap, bonk, kick, poke, yeet, wave, laugh, and cry.",
    command: "/social",
    href: "#media-utilities",
    icon: HeartHandshake,
  },
  {
    title: "AI Assistant",
    description:
      "Google Gemini 2.5 Flash assistant with RAM-only short-term conversation memory and selective Tavily web search.",
    command: "/ai",
    href: "#ai",
    icon: Sparkles,
  },
  {
    title: "Server Management",
    description:
      "Automatic server welcome embeds, /autorole member role assignment, dynamic /help menus, and !feedback modals.",
    command: "/autorole",
    href: "#getting-started",
    icon: ShieldCheck,
  },
];

export function FeatureOverview() {
  return (
    <section
      id="features"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Features"
            title="Everything built for friendly Discord communities."
            description="Games, creativity, media utilities, weather updates, and AI assistance — organized cleanly without server clutter."
          />
        </Reveal>

        <div className="flex flex-wrap justify-center gap-5">
          {FEATURE_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Reveal
                key={category.title}
                delayMs={Math.min(idx * 40, 200)}
                className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)] flex"
              >
                <Card
                  variant="interactive"
                  className="p-6 flex flex-col justify-between gap-5 w-full h-full"
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-soft-blue/25 border border-soft-blue/60 text-cobalt flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-midnight">
                        {category.title}
                      </h3>
                      <p className="text-sm text-slate leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-mist/70 flex items-center justify-between gap-3">
                    <Badge variant="mono" className="text-[11px] px-2.5 py-1 rounded-lg">
                      {category.command}
                    </Badge>
                    <Link
                      href={category.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:text-royal transition-colors group"
                    >
                      <span>Learn more</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
