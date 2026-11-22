import Link from "next/link";
import { NAV_SECTIONS, SITE_CONFIG } from "@/lib/constants";
import { MidwaveMascot } from "./ui/MidwaveMascot";

export function Footer() {
  const supportHref = SITE_CONFIG.discordSupportUrl || SITE_CONFIG.ownerDiscordUrl;

  return (
    <footer className="border-t border-mist bg-surface mt-auto">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-mist">
          {/* Brand Column */}
          <div className="space-y-3.5">
            <Link href="/#hero" className="inline-flex items-center gap-2.5">
              <MidwaveMascot variant="navbar" decorative />
              <span className="font-display text-lg font-extrabold tracking-tight text-midnight">
                MIDWAVE
              </span>
            </Link>
            <p className="text-xs font-semibold text-cobalt">
              Making Discord More Fun.
            </p>
            <p className="text-xs text-slate leading-relaxed max-w-xs">
              Games, creative tools, media utilities, BMKG weather updates, and
              contextual Gemini AI — built into one clean Discord bot.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-midnight">
              Navigation
            </div>
            <ul className="space-y-2 text-sm text-slate">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    className="hover:text-cobalt transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Source */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-midnight">
              Resources
            </div>
            <ul className="space-y-2 text-sm text-slate">
              <li>
                <a
                  href={SITE_CONFIG.discordInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cobalt transition-colors"
                >
                  Invite Bot
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cobalt transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={supportHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cobalt transition-colors"
                >
                  Discord Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-midnight">
              Legal
            </div>
            <ul className="space-y-2 text-sm text-slate">
              <li>
                <Link
                  href="/terms"
                  className="hover:text-cobalt transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-cobalt transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate">
          <span>© 2026 MIDWAVE. All rights reserved.</span>
          <span>
            Maintained by{" "}
            <a
              href={SITE_CONFIG.ownerGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-midnight hover:text-cobalt transition-colors"
            >
              {SITE_CONFIG.ownerName}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
