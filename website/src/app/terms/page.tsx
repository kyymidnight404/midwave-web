import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for using the Midwave Discord bot and public documentation website.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-snow py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 space-y-6">
          <div>
            <ButtonLink href="/" variant="secondary" size="sm">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </ButtonLink>
          </div>

          <Card variant="elevated" radius="3xl" className="p-6 sm:p-10 lg:p-12">
            <article className="space-y-10">
              <header className="space-y-3 border-b border-mist pb-8">
                <Badge variant="soft">Legal Documentation</Badge>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-midnight">
                  Terms of Service
                </h1>
                <p className="font-mono text-xs text-slate uppercase tracking-wider">
                  Last Updated: November 2026 · Midwave Discord Bot
                </p>
              </header>

              <section className="space-y-2.5">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    01
                  </span>
                  <span>Acceptance &amp; Discord Platform</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  By inviting or interacting with the Midwave Discord bot, you
                  agree to comply with these Terms of Service as well as
                  Discord&apos;s own Terms of Service and Community Guidelines.
                  Midwave operates exclusively inside Discord through Slash
                  Commands (/) and Prefix Commands (!).
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    02
                  </span>
                  <span>Bot Functionality &amp; Zero Virtual Economy</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  Midwave provides four interactive mini-games and Game Center
                  sessions, image-generation utilities (/media brat, /media qc /
                  !qc, and dynamic !igf), multi-platform media downloads (/media
                  download), AniList anime search (/anime), Pinterest search
                  (/pin), BMKG Indonesia weather forecasts (/weather),
                  connection diagnostics (/ping), lyrics lookup, Auto Role
                  (/autorole), feedback (!feedback), and a Gemini AI assistant
                  (/ai and !ai). Game Center session and participant records may
                  be persisted in the bot&apos;s SQLite database. Midwave does
                  not provide a virtual economy or paid subscriptions.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    03
                  </span>
                  <span>Image Generation &amp; AI Usage</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  You are responsible for any text prompts you submit to /media
                  brat, /media qc, !igf, /ai, !ai, or !feedback. Do not use
                  Midwave to generate abusive, unlawful, or harassing content.
                  AI requests are forwarded to the Google Gemini API and are
                  subject to per-user cooldowns (8 seconds), character limits
                  (1,500 characters), and upstream API rate limits.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    04
                  </span>
                  <span>Service Limitations &amp; Third-Party Dependencies</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  Midwave is provided on an &ldquo;as-is&rdquo; and
                  &ldquo;as-available&rdquo; basis without uptime guarantees.
                  Availability depends on Discord&apos;s gateway and API, BMKG
                  open weather data, AniList, Pinterest, supported media
                  platforms via yt-dlp, LRCLIB, iTunes, optional Genius API, GIF
                  providers, Google Gemini, and Tavily Search. Requests sent to
                  these services are subject to their own terms and privacy
                  policies. Features may be updated, rate-limited, or
                  temporarily unavailable during maintenance.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    05
                  </span>
                  <span>Operator &amp; Support Contact</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  Midwave is maintained by{" "}
                  <span className="font-semibold text-midnight">
                    {SITE_CONFIG.ownerName}
                  </span>
                  . For support, bug reports, or questions regarding these
                  terms, contact via{" "}
                  <a
                    href={SITE_CONFIG.ownerDiscordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-cobalt underline underline-offset-4 hover:text-royal"
                  >
                    Discord ({SITE_CONFIG.ownerName})
                  </a>{" "}
                  or{" "}
                  <a
                    href={SITE_CONFIG.ownerGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-cobalt underline underline-offset-4 hover:text-royal"
                  >
                    GitHub (kyymidnight404)
                  </a>
                  .
                </p>
              </section>
            </article>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
