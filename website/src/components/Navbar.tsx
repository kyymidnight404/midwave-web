"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { NAV_SECTIONS, SITE_CONFIG } from "@/lib/constants";
import { GitHubIcon } from "./ui/BrandIcons";
import { ButtonLink } from "./ui/Button";
import { MidwaveMascot } from "./ui/MidwaveMascot";

const SECTION_GROUP_MAP: Record<string, string> = {
  hero: "hero",
  features: "features",
  "creative-tools": "features",
  "media-utilities": "features",
  ai: "features",
  games: "games",
  multiplayer: "games",
  commands: "commands",
  "getting-started": "commands",
  faq: "faq",
};

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observedIds = Object.keys(SECTION_GROUP_MAP);
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          const mapped = SECTION_GROUP_MAP[visible[0].target.id];
          if (mapped) setActiveSection(mapped);
        }
      },
      { rootMargin: "-22% 0px -60% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const supportHref = SITE_CONFIG.discordSupportUrl || SITE_CONFIG.ownerDiscordUrl;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        scrolled
          ? "bg-white/92 backdrop-blur-md border-mist shadow-[var(--mw-shadow-soft-sm)]"
          : "bg-snow/85 backdrop-blur-md border-mist/70"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 sm:h-[68px] flex items-center justify-between gap-4">
        {/* Brand Logo + Mascot Icon */}
        <Link
          href="/#hero"
          className="inline-flex items-center gap-2.5 group shrink-0 rounded-xl focus-visible:outline-2"
        >
          <MidwaveMascot
            variant="navbar"
            decorative
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-midnight">
            MIDWAVE
          </span>
        </Link>

        {/* Desktop Primary Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-soft-blue/30 text-cobalt font-semibold"
                    : "text-slate hover:text-midnight hover:bg-white/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions + Mobile Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate hover:text-midnight hover:bg-white transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href={supportHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate hover:text-midnight hover:bg-white transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Discord Support</span>
          </a>

          <ButtonLink
            href={SITE_CONFIG.discordInviteUrl}
            external
            variant="primary"
            size="sm"
            className="rounded-xl px-4 py-2 text-xs sm:text-sm"
          >
            <span>Invite Bot</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="midwave-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-surface border border-mist text-midnight shadow-[var(--mw-shadow-soft-sm)] hover:bg-snow transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="midwave-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-mist bg-surface/98 backdrop-blur-md shadow-[var(--mw-shadow-soft-lg)]"
        >
          <div className="max-w-6xl mx-auto px-5 py-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                      isActive
                        ? "bg-soft-blue/25 border-soft-blue text-cobalt font-semibold"
                        : "bg-snow border-mist/80 text-midnight hover:border-sky/50"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-cobalt"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-mist grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-snow border border-mist text-sm font-medium text-midnight hover:border-sky/50 transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-slate" />
                <span>GitHub</span>
              </a>
              <a
                href={supportHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-snow border border-mist text-sm font-medium text-midnight hover:border-sky/50 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-slate" aria-hidden="true" />
                <span>Discord Support</span>
              </a>
            </div>

            <ButtonLink
              href={SITE_CONFIG.discordInviteUrl}
              external
              variant="primary"
              size="md"
              onClick={() => setMenuOpen(false)}
              className="w-full justify-center rounded-xl"
            >
              <span>Invite Midwave to Discord</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
