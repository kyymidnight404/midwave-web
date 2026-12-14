"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const HASH_REDIRECT_MAP: Record<string, string> = {
  "#features": "/features",
  "#creative-tools": "/features#creative-tools",
  "#media-utilities": "/features#media-utilities",
  "#ai": "/features#ai",
  "#games": "/games",
  "#multiplayer": "/games#multiplayer",
  "#commands": "/commands",
  "#getting-started": "/getting-started",
  "#faq": "/faq",
};

/** Redirects legacy single-page hash links (e.g. /#commands) to their dedicated routes. */
export function HomeHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    const target = HASH_REDIRECT_MAP[hash];
    if (target) {
      router.replace(target);
    }
  }, [router]);

  return null;
}
