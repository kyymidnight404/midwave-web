export const SITE_CONFIG = {
  name: "MIDWAVE",
  title: "MIDWAVE — Games, Creative Tools, Media, Weather & AI for Discord",
  description:
    "Midwave is a multifunctional Discord entertainment bot featuring four interactive mini-games, three creative image generators, multi-platform yt-dlp downloader, AniList & Pinterest search, BMKG Indonesia weather forecasts, lyrics finder, safe math, 11 social GIFs, diagnostics, and contextual Google Gemini AI with web search.",
  discordInviteUrl:
    process.env.NEXT_PUBLIC_DISCORD_INVITE_URL?.trim() ||
    "https://discord.com/oauth2/authorize?client_id=1570491526675431424",
  discordSupportUrl: process.env.NEXT_PUBLIC_DISCORD_SUPPORT_URL?.trim() || "",
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ||
    "https://github.com/kyymidnight404/midwave-bot",
  ownerName: "kyymidnight",
  ownerDiscordUrl: "https://discord.com/users/1271411215997997175",
  ownerGithubUrl: "https://github.com/kyymidnight404",
} as const;

export const NAV_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "features", label: "Features" },
  { id: "games", label: "Games" },
  { id: "commands", label: "Commands" },
  { id: "faq", label: "FAQ" },
] as const;

export const OAUTH_SCOPES = ["bot", "applications.commands"] as const;

export type PermissionTier = "Required" | "Recommended" | "Optional";

export interface PermissionItem {
  name: string;
  note: string;
  tier: PermissionTier;
}

export const REQUIRED_PERMISSIONS: readonly PermissionItem[] = [
  {
    name: "View Channels",
    note: "Required to read command triggers",
    tier: "Required",
  },
  {
    name: "Send Messages",
    note: "Required to post game boards, weather, and AI replies",
    tier: "Required",
  },
  {
    name: "Embed Links",
    note: "Required for structured Discord embeds & welcome message",
    tier: "Required",
  },
  {
    name: "Attach Files",
    note: "Required for /brat, !igf, /qc PNGs, media & feature icons",
    tier: "Required",
  },
  {
    name: "Read Message History",
    note: "Required for reply-mode !qc / !igf and active game boards",
    tier: "Required",
  },
  {
    name: "Add Reactions",
    note: "Required for automatic ❌ / ✅ reactions on Quiz chat answers",
    tier: "Required",
  },
  {
    name: "Use External Emojis",
    note: "Recommended — renders Midwave custom application emojis cleanly",
    tier: "Recommended",
  },
  {
    name: "Manage Roles",
    note: "Optional — required for /autorole automatic member roles",
    tier: "Optional",
  },
  {
    name: "Manage Messages",
    note: "Optional — manages secret prefix choices cleanly",
    tier: "Optional",
  },
];
