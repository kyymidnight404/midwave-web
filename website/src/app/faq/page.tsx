import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ & Support",
  description:
    "Frequently asked questions about Midwave Discord bot: features, multiplayer lobbies, daily check-in, AFK status, RAM-only AI privacy, BMKG weather, and troubleshooting.",
  openGraph: {
    title: "FAQ & Support | MIDWAVE",
    description:
      "Clear answers about Midwave features, permissions, data handling, and support channels.",
  },
};

export default function FAQPage() {
  const supportHref = SITE_CONFIG.discordSupportUrl || SITE_CONFIG.ownerDiscordUrl;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-snow">
        <PageHeader
          eyebrow="FAQ & Support"
          title="Frequently asked questions."
          description="Clear answers about features, permissions, data handling, and how Midwave operates inside Discord."
        />

        <FAQ showHeading={false} />

        {/* Support & Legal Links Card */}
        <section aria-label="Support resources" className="pb-16 sm:pb-20">
          <div className="max-w-4xl mx-auto px-5 sm:px-6">
            <Card variant="elevated" radius="3xl" className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-lg">
                <h2 className="font-display text-xl font-bold text-midnight">
                  Still need help or want to report a bug?
                </h2>
                <p className="text-sm text-slate leading-relaxed">
                  Use{" "}
                  <code className="font-mono text-xs text-cobalt bg-snow border border-mist px-1.5 py-0.5 rounded">
                    !feedback
                  </code>{" "}
                  inside Discord, check{" "}
                  <Link href="/getting-started" className="text-cobalt font-medium hover:underline">
                    Getting Started
                  </Link>{" "}
                  for permission requirements, or reach out directly.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <ButtonLink href={supportHref} external variant="primary" size="sm">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Discord Support</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={SITE_CONFIG.githubUrl} external variant="secondary" size="sm">
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </ButtonLink>
              </div>
            </Card>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
