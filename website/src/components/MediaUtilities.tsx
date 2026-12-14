import {
  Activity,
  Bookmark,
  Calculator,
  Clock,
  CloudSun,
  Download,
  Flame,
  Heart,
  Music,
  ShieldCheck,
  Trash2,
  Tv,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

interface UtilityCardItem {
  title: string;
  description: string;
  commands: string[];
  icon: LucideIcon;
}

const UTILITIES: UtilityCardItem[] = [
  {
    title: "Media Downloader",
    description:
      "Download public videos and media from Instagram, TikTok, YouTube, X, Facebook, and Reddit via yt-dlp + FFmpeg with optional auto-link detection.",
    commands: ["/media download", "!dl"],
    icon: Download,
  },
  {
    title: "Lyrics Finder",
    description:
      "Fetch song lyrics with cover art and metadata via LRCLIB, iTunes, and Genius with interactive Previous/Next pagination.",
    commands: ["/media lyrics", "!lyrics"],
    icon: Music,
  },
  {
    title: "BMKG Weather",
    description:
      "Check official BMKG Indonesia forecasts for cities, districts, villages, or ADM4 codes with 3-hour outlook.",
    commands: ["/weather", "!weather", "!cuaca"],
    icon: CloudSun,
  },
  {
    title: "Daily Check-in Streak",
    description:
      "Record daily WIB check-ins to build your streak and generate a custom 3D streak banner with your avatar and mw_fire badge.",
    commands: ["/absen", "!absen"],
    icon: Flame,
  },
  {
    title: "AFK Status",
    description:
      "Set a persistent AFK status with an optional reason. Automatically clears when you chat and notifies members who mention you.",
    commands: ["/afk", "!afk"],
    icon: Clock,
  },
  {
    title: "Safe Math Evaluator",
    description:
      "Evaluate arithmetic, trigonometry (rad & deg), square roots, factorials, and constants safely via a sandboxed parser.",
    commands: ["/math", "!math"],
    icon: Calculator,
  },
  {
    title: "Social GIF Interactions",
    description:
      "Send 11 expressive anime GIF reactions powered by OtakuGIFs & nekos.best: hug, pat, slap, bonk, kick, poke, yeet, wave, laugh, and cry.",
    commands: ["/social", "!hug"],
    icon: Heart,
  },
  {
    title: "Auto Role & Onboarding",
    description:
      "Automatically assign member roles when newcomers join with /autorole, plus welcome embeds and !feedback bug modals.",
    commands: ["/autorole", "!feedback"],
    icon: ShieldCheck,
  },
  {
    title: "Bulk Message Clear",
    description:
      "Clean up channels quickly by bulk-deleting 1 to 100 recent messages (under 14 days old) for server Administrators.",
    commands: ["!clear <1-100>"],
    icon: Trash2,
  },
  {
    title: "RestArea Member Sync",
    description:
      "Register, update, or remove Discord & Roblox member profiles in the RestArea web directory with Roblox avatar previews.",
    commands: ["/member"],
    icon: Users,
  },
  {
    title: "Pinterest Search",
    description:
      "Search Pinterest images and videos with clean single-result embeds and interactive Prev / Link / Next pagination.",
    commands: ["/pin", "!pin"],
    icon: Bookmark,
  },
  {
    title: "Anime Search (AniList)",
    description:
      "Look up anime synopsis, ratings, episode counts, studios, genres, and trailers from AniList GraphQL.",
    commands: ["/anime", "!anime"],
    icon: Tv,
  },
  {
    title: "Diagnostics & Info",
    description:
      "Inspect live WebSocket, REST API, Prisma database status, and bot uptime with /ping or view bot info with !about.",
    commands: ["/ping", "!about"],
    icon: Activity,
  },
];

export function MediaUtilities() {
  return (
    <section
      id="media-utilities"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Media & Utilities"
            title="Everyday tools built directly into chat."
            description="Download public media, look up lyrics or official BMKG forecasts, compute math safely, and personalize member onboarding."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {UTILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={Math.min(idx * 35, 220)} className="flex">
                <Card
                  variant="interactive"
                  className="p-5 sm:p-6 flex flex-col justify-between gap-4 w-full"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-soft-blue/25 border border-soft-blue/60 text-cobalt flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-midnight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-mist/70">
                    {item.commands.map((cmd) => (
                      <Badge key={cmd} variant="mono" className="text-[11px] rounded-lg">
                        {cmd}
                      </Badge>
                    ))}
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
