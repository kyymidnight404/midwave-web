import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gamepad2 } from "lucide-react";
import { AIShowcase } from "@/components/AIShowcase";
import { CreativeTools } from "@/components/CreativeTools";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { MediaUtilities } from "@/components/MediaUtilities";
import { Navbar } from "@/components/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Midwave's features: four creative PNG generators (Brat, Instagram Post Frame, Quoted Chat, Twibbon), media downloader, BMKG weather, daily check-in (/absen), AFK status, social GIFs, server tools, and Gemini 2.5 Flash AI.",
  openGraph: {
    title: "Features | MIDWAVE",
    description:
      "Creative PNG generators, yt-dlp media downloader, BMKG weather, daily check-in streaks, AFK status, server management, and Gemini AI.",
  },
};

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-snow">
        <PageHeader
          eyebrow="Features"
          title="Everything built for friendly Discord communities."
          description="Creative PNG generators, media utilities, BMKG weather forecasts, daily check-in streaks, AFK status, server moderation, and contextual Gemini AI."
          actions={
            <div className="flex flex-wrap items-center gap-2.5">
              <ButtonLink href="/commands" variant="secondary" size="sm">
                <span>View All Commands</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/games" variant="primary" size="sm">
                <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Explore Mini-Games</span>
              </ButtonLink>
            </div>
          }
        />

        {/* Quick Section Jump Bar */}
        <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-8">
          <Card variant="inset" className="p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate">
              Jump to section
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <a
                href="#creative-tools"
                className="px-3 py-1.5 rounded-lg bg-surface border border-mist text-midnight hover:border-sky/60 hover:text-cobalt transition-colors"
              >
                Creative Tools
              </a>
              <a
                href="#media-utilities"
                className="px-3 py-1.5 rounded-lg bg-surface border border-mist text-midnight hover:border-sky/60 hover:text-cobalt transition-colors"
              >
                Media, Check-in &amp; Utilities
              </a>
              <a
                href="#ai"
                className="px-3 py-1.5 rounded-lg bg-surface border border-mist text-midnight hover:border-sky/60 hover:text-cobalt transition-colors"
              >
                Midwave AI
              </a>
              <Link
                href="/games"
                className="px-3 py-1.5 rounded-lg bg-soft-blue/25 border border-soft-blue/70 text-cobalt hover:bg-soft-blue/35 transition-colors"
              >
                Mini-Games →
              </Link>
            </div>
          </Card>
        </div>

        <CreativeTools />
        <MediaUtilities />
        <AIShowcase />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
