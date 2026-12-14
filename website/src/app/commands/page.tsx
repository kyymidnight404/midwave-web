import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CommandExplorer } from "@/components/CommandExplorer";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Commands",
  description:
    "Search and filter every Midwave Discord Slash (/) and Prefix (!) command across games, creative image generators, media, weather, check-in, AFK, AI, and server utilities.",
  openGraph: {
    title: "Commands | MIDWAVE",
    description:
      "Complete searchable and filterable command reference for Midwave Discord bot.",
  },
};

export default function CommandsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-snow">
        <PageHeader
          eyebrow="Command Reference"
          title="Everything starts with a command."
          description="Search and filter every supported Slash (/) and Prefix (!) command, complete with usage examples and cooldown notes."
          actions={
            <div className="flex flex-wrap items-center gap-2.5">
              <ButtonLink href="/getting-started" variant="secondary" size="sm">
                <span>Bot Permissions</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/features" variant="primary" size="sm">
                <span>Explore Features</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </ButtonLink>
            </div>
          }
        />

        <CommandExplorer showHeading={false} />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
