import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Games } from "@/components/Games";
import { Multiplayer } from "@/components/Multiplayer";
import { Navbar } from "@/components/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Mini-Games",
  description:
    "Play Coin Flip, Rock Paper Scissors, Tic Tac Toe (Friends Only), and Quiz Battle (Bahasa Indonesia) inside Discord with unified button lobbies and zero points.",
  openGraph: {
    title: "Mini-Games | MIDWAVE",
    description:
      "Four interactive Discord mini-games with unified lobbies, secret 1v1 choices, and zero leaderboards.",
  },
};

export default function GamesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-snow">
        <PageHeader
          eyebrow="Mini-Games"
          title="Play solo or challenge server friends."
          description="Four interactive games inside Discord using unified button lobbies, secret 1v1 choices, and zero points, profiles, or leaderboards."
          actions={
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-mist shadow-[var(--mw-shadow-soft-sm)] text-xs font-medium text-slate">
                <Sparkles className="w-3.5 h-3.5 text-cobalt" aria-hidden="true" />
                <span>Purely for fun · Zero points recorded</span>
              </div>
              <ButtonLink href="/commands" variant="secondary" size="sm">
                <span>Game Commands</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate" aria-hidden="true" />
              </ButtonLink>
            </div>
          }
        />

        <Games showHeading={false} />
        <Multiplayer />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
