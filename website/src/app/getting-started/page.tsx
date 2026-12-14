import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { GettingStarted } from "@/components/GettingStarted";
import { Navbar } from "@/components/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Getting Started",
  description:
    "Invite Midwave to your Discord server in three steps. Review required OAuth2 scopes (bot, applications.commands), channel permissions, and optional intents.",
  openGraph: {
    title: "Getting Started | MIDWAVE",
    description:
      "3-step Discord onboarding and complete Bot Permissions reference for Midwave.",
  },
};

export default function GettingStartedPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-snow">
        <PageHeader
          eyebrow="Onboarding"
          title="How to get started in three steps."
          description="No dashboards or complicated setup required — authorize Midwave with Discord OAuth2, verify channel permissions, and start running commands."
          actions={
            <ButtonLink href="/faq" variant="secondary" size="sm">
              <span>Troubleshooting &amp; FAQ</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate" aria-hidden="true" />
            </ButtonLink>
          }
        />

        <GettingStarted showHeading={false} />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
