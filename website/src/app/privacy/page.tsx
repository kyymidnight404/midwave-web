import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy explaining Midwave's Game Center records, temporary AI context, and third-party service processing.",
};

export default function PrivacyPage() {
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
                  Privacy Policy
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
                  <span>Website Accounts &amp; Bot Data</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  The public website does not require user accounts or
                  authentication. The Discord bot does not archive general
                  Discord messages, but it does persist Game Center session and
                  participant records in its SQLite database. These records are
                  described below.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    02
                  </span>
                  <span>Active Sessions &amp; Server Config</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  Game Center stores session IDs, guild/channel/message IDs,
                  game type and status, host/turn/winner IDs, serialized game
                  state, and timestamps in SQLite. Participant rows can include
                  Discord user IDs, usernames, roles, scores, outcomes, and join
                  timestamps. Session timers can mark a session expired or
                  finished; expiration does not itself delete the database rows.
                  No automatic database purge period is currently configured in
                  the session service. /autorole stores the server (guild) ID
                  and configured role IDs.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    03
                  </span>
                  <span>Creative Image Generation &amp; BMKG Weather</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  Text submitted to /media brat, /media qc, !qc, or image inputs
                  for !igf are rendered into PNG buffers in memory and returned
                  immediately without saving user uploads to disk. Searches via
                  /weather, /anime, /pin, and /media download pass only your
                  query or public URL to BMKG, AniList, Pinterest, or yt-dlp
                  pipelines without storing personal search histories.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    04
                  </span>
                  <span>Google Gemini AI Processing (/ai &amp; !ai)</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  Midwave AI keeps short-term conversation context in RAM (up to
                  10 messages with a 15-minute idle TTL); this context is not
                  stored by the AI context store in the bot&apos;s SQLite
                  database. Prompts and relevant context are sent to Google
                  Gemini to generate responses. When web search is used, a
                  normalized search query is sent to Tavily; conversation
                  history and Discord user IDs are not sent to Tavily. Do not
                  include passwords, tokens, or sensitive personal data in
                  prompts.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    05
                  </span>
                  <span>Media, Lyrics &amp; Other Third-Party Services</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  Public media links submitted to the downloader are fetched
                  using yt-dlp across supported platforms to retrieve
                  attachments within Discord limits. Anime and Pinterest queries
                  are sent to AniList GraphQL and Pinterest search respectively.
                  Lyrics searches may send the requested song title and artist to
                  LRCLIB and, where applicable, iTunes or the optional Genius API
                  for lyrics or metadata. Weather lookups send the selected
                  Indonesian location code to BMKG. These providers process
                  requests under their own policies. Do not submit private URLs
                  or sensitive information.
                </p>
              </section>

              <section className="space-y-2.5 border-t border-mist pt-8">
                <h2 className="font-display text-lg font-bold text-midnight flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-soft-blue/30 text-cobalt">
                    06
                  </span>
                  <span>Contact &amp; Data Questions</span>
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  For privacy questions or inquiries about how Midwave processes
                  commands, contact the maintainer{" "}
                  <span className="font-semibold text-midnight">
                    {SITE_CONFIG.ownerName}
                  </span>{" "}
                  via{" "}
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
