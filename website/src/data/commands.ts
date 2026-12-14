export type CommandCategory =
  | "Games"
  | "Creative"
  | "Media"
  | "Social"
  | "AI"
  | "Utility";

export interface CommandEntry {
  id: string;
  name: string;
  category: CommandCategory;
  slashCommand: string | null;
  prefixCommand: string | null;
  description: string;
  slashExample: string | null;
  prefixExample: string | null;
  notes?: string;
}

export const COMMANDS: CommandEntry[] = [
  // GAMES
  {
    id: "coinflip",
    name: "Coin Flip",
    category: "Games",
    slashCommand: null,
    prefixCommand: "!coinflip",
    description:
      "Open the unified Coin Flip lobby (Solo Mode or User Select opponent + Start), flip solo instantly, or challenge a friend 1v1.",
    slashExample: null,
    prefixExample: "!coinflip  •  !cf heads  •  !cf @user",
    notes: "Prefix alias: !cf • Unified lobby UI • Zero points recorded",
  },
  {
    id: "rps",
    name: "Rock Paper Scissors",
    category: "Games",
    slashCommand: null,
    prefixCommand: "!rps",
    description:
      "Open the unified Rock Paper Scissors lobby (Solo Mode or User Select opponent + Start), or play a Best-of-3 1v1 match with secret choice buttons.",
    slashExample: null,
    prefixExample: "!rps  •  !rps rock  •  !rps batu  •  !rps @user",
    notes: "Supports English & Indonesian choices • Unified lobby • Best of 3 in 1v1 • Zero points",
  },
  {
    id: "tictactoe",
    name: "Tic Tac Toe",
    category: "Games",
    slashCommand: null,
    prefixCommand: "!tictactoe",
    description:
      "Open the unified Tic Tac Toe lobby to pick a server friend via User Select Menu or challenge directly with @user on an interactive 3×3 button grid.",
    slashExample: null,
    prefixExample: "!ttt  •  !ttt @user  •  !tictactoe @user",
    notes: "Prefix alias: !ttt • Unified lobby • Friends only (no bots/AI) • Zero points",
  },
  {
    id: "quiz",
    name: "Quiz Battle (Bahasa Indonesia)",
    category: "Games",
    slashCommand: null,
    prefixCommand: "!quiz",
    description:
      "Open a per-channel Quiz Lobby with creator-only Start Quiz button, then play 10 Indonesian rounds across 90 curated questions directly in chat.",
    slashExample: null,
    prefixExample: "!quiz  •  !quiz science easy  •  (answer directly: a / b / c / d)",
    notes: "Creator clicks Start Quiz • ❌ keeps question open for retry, ✅ advances • Zero bonus points",
  },

  // CREATIVE
  {
    id: "brat",
    name: "Brat Generator",
    category: "Creative",
    slashCommand: "/media brat",
    prefixCommand: "!brat",
    description:
      "Render a 1024×1024 white-background PNG with lowercase black typography, inline emojis, auto-wrapping, and subtle lo-fi blur.",
    slashExample: "/media action:brat text:midwave in discord",
    prefixExample: "!brat midwave in discord",
    notes: "Max 1,000 characters • Inline emoji support",
  },
  {
    id: "qc",
    name: "Quoted Chat (QC)",
    category: "Creative",
    slashCommand: "/media qc",
    prefixCommand: "!qc",
    description:
      "Generate a WhatsApp-style Quoted Chat screenshot PNG (1080px wide) from text input or by replying to any Discord message.",
    slashExample: "/media action:qc text:hello from midwave",
    prefixExample: "!qc hello from midwave  •  (reply to any message with !qc)",
    notes: "Max 2,000 chars • Local iOS-style emoji reactions & Asia/Jakarta time",
  },
  {
    id: "igf",
    name: "Instagram Post Frame",
    category: "Creative",
    slashCommand: null,
    prefixCommand: "!igf",
    description:
      "Generate a dynamically sized minimalist Instagram Post Frame PNG fitted to your photo's original aspect ratio (portrait 4:5, square 1:1, or landscape 16:9).",
    slashExample: null,
    prefixExample: "!igf  •  !igf late night coding  •  (reply to image with !igf)",
    notes: "Prefix-only (!igf) • Dynamic aspect ratio • Omits caption when empty • Max 10 MB",
  },
  {
    id: "say",
    name: "Safe Echo",
    category: "Creative",
    slashCommand: null,
    prefixCommand: "!say",
    description:
      "Repeat validated user text verbatim as a plain message with all @mentions safely disabled.",
    slashExample: null,
    prefixExample: "!say welcome to the server!",
    notes: "Prefix-only command (!say) • Max 2,000 chars • 3s cooldown",
  },
  {
    id: "twibbon",
    name: "Twibbon Composer",
    category: "Creative",
    slashCommand: "/twibbon",
    prefixCommand: "!twb",
    description:
      "Apply a local Midwave PNG frame (/twibbon) or any Twibbonize / direct PNG frame URL (!twb) onto your uploaded photo in memory.",
    slashExample: "/twibbon frame:mixue-crown foto:<image>",
    prefixExample: "!twb https://twibbonize.com/...  (attach photo)",
    notes: "Prefix aliases: !twb, !twibbon • Local canvas & sharp composition • 5s cooldown",
  },

  // MEDIA
  {
    id: "download",
    name: "Media Downloader",
    category: "Media",
    slashCommand: "/media download",
    prefixCommand: "!download",
    description:
      "Download public videos and media from YouTube, TikTok, Instagram, X (Twitter), Facebook, Reddit, and more via yt-dlp with ultra-compact output.",
    slashExample: "/media action:download url:https://www.tiktok.com/...",
    prefixExample: "!dl https://www.instagram.com/reel/...",
    notes: "Prefix alias: !dl • Powered by yt-dlp + FFmpeg • Optional chat auto-downloader",
  },
  {
    id: "pin",
    name: "Pinterest Search",
    category: "Media",
    slashCommand: "/pin",
    prefixCommand: "!pin",
    description:
      "Search Pinterest images and videos with clean single-result embeds and interactive Prev / Link / Next pagination buttons.",
    slashExample: "/pin query:minimalist setup",
    prefixExample: "!pin minimalist setup",
    notes: "Interactive pagination • 5-minute per-user session",
  },
  {
    id: "anime",
    name: "Anime Search (AniList)",
    category: "Media",
    slashCommand: "/anime",
    prefixCommand: "!anime",
    description:
      "Look up anime details from AniList including titles, synopsis, rating, format, episodes, studios, genres, title selector menu, and trailer links.",
    slashExample: "/anime query:Sousou no Frieren",
    prefixExample: "!anime Sousou no Frieren",
    notes: "Powered by AniList GraphQL • Ambiguous title select menu • 5s cooldown",
  },
  {
    id: "lyrics",
    name: "Lyrics Finder",
    category: "Media",
    slashCommand: "/media lyrics",
    prefixCommand: "!lyrics",
    description:
      "Search song lyrics with cover art and metadata via LRCLIB, iTunes, and Genius with interactive Previous/Next pagination.",
    slashExample: "/media action:lyrics query:Love artist:wave to earth",
    prefixExample: "!lyrics Love | wave to earth",
    notes: "Prefix aliases: !lyric, !lirik • 5s cooldown",
  },

  // SOCIAL
  {
    id: "social",
    name: "Social GIF Interactions",
    category: "Social",
    slashCommand: "/social",
    prefixCommand: "!hug",
    description:
      "Send expressive anime GIF interactions powered by OtakuGIFs & nekos.best: hug, pat, slap, bonk, kick, poke, yeet, highfive, wave, laugh, and cry.",
    slashExample: "/social action:hug user:@friend  •  /social action:laugh",
    prefixExample: "!hug @friend  •  !kick @friend  •  !laugh  •  !cry",
    notes: "11 actions (!hug, !pat, !slap, !bonk, !kick, !poke, !yeet, !highfive, !wave, !laugh, !cry) • 3s cooldown",
  },

  // AI
  {
    id: "ai",
    name: "Midwave AI",
    category: "AI",
    slashCommand: "/ai",
    prefixCommand: "!ai",
    description:
      "Ask Midwave AI (Google Gemini 2.5 Flash) with short-term RAM conversation memory, Global Bot Knowledge, and selective Tavily Web Search.",
    slashExample: "/ai question:Explain async/await in TypeScript",
    prefixExample: "!ai Apa kabar berita teknologi hari ini?  •  !ai reset chat",
    notes: "15m RAM memory TTL (max 10 msgs) • !ai reset chat to clear • 8s cooldown • 1,500 chars max",
  },

  // UTILITY
  {
    id: "weather",
    name: "BMKG Indonesia Weather",
    category: "Utility",
    slashCommand: "/weather",
    prefixCommand: "!weather",
    description:
      "Check live official BMKG weather forecasts for Indonesian cities, districts, villages, or ADM4 codes with 3-hour outlook.",
    slashExample: "/weather location:Kemayoran, Jakarta",
    prefixExample: "!weather Jakarta  •  !cuaca Bandung  •  !weather 31.71.03.1001",
    notes: "Prefix alias: !cuaca • Data resmi BMKG Indonesia • 5s cooldown",
  },
  {
    id: "math",
    name: "Safe Math Evaluator",
    category: "Utility",
    slashCommand: "/math",
    prefixCommand: "!math",
    description:
      "Evaluate arithmetic, trigonometry (sin/cos/tan & degree variants sind/cosd/tand), sqrt, constants (pi, e), and factorials safely.",
    slashExample: "/math expression:sqrt(144) + sind(30) * 10",
    prefixExample: "!math (12 + 8) * 3 / 4",
    notes: "Max 250 characters • Custom sandboxed parser (no eval)",
  },
  {
    id: "ping",
    name: "Ping & Connection Diagnostics",
    category: "Utility",
    slashCommand: "/ping",
    prefixCommand: "!ping",
    description:
      "Inspect live WebSocket latency, Message latency, Discord REST API health, Prisma Database status, Gateway state, and Uptime with an interactive Refresh button.",
    slashExample: "/ping",
    prefixExample: "!ping",
    notes: "Owner-locked Refresh button • 3s cooldown",
  },
  {
    id: "about",
    name: "About Midwave",
    category: "Utility",
    slashCommand: null,
    prefixCommand: "!about",
    description:
      "Display the minimalist Midwave bot identity card and overview (listed under Information in !menu / /help).",
    slashExample: null,
    prefixExample: "!about",
    notes: "Prefix-only (!about)",
  },
  {
    id: "autorole",
    name: "Auto Role",
    category: "Utility",
    slashCommand: "/autorole",
    prefixCommand: null,
    description:
      "Configure automatic roles assigned by Midwave when new members join your Discord server (Administrator only).",
    slashExample: "/autorole action:add role:@Member  •  /autorole action:list",
    prefixExample: null,
    notes: "Slash-only • Requires Administrator (member) & Manage Roles (bot)",
  },
  {
    id: "help",
    name: "Command Guide",
    category: "Utility",
    slashCommand: "/help",
    prefixCommand: "!menu",
    description:
      "Display the Midwave Command Guide with dynamically discovered categories and commands.",
    slashExample: "/help",
    prefixExample: "!menu",
    notes: "Prefix command uses !menu",
  },
  {
    id: "feedback",
    name: "Feedback & Bug Reports",
    category: "Utility",
    slashCommand: null,
    prefixCommand: "!feedback",
    description:
      "Submit bug reports, feature suggestions, or issues via an interactive Discord modal directly to the Midwave staff channel.",
    slashExample: null,
    prefixExample: "!feedback",
    notes: "Prefix-only • Supports category selection & optional screenshot attachment",
  },
  {
    id: "donate",
    name: "Support Midwave",
    category: "Utility",
    slashCommand: "/donate",
    prefixCommand: "!donate",
    description:
      "Support Midwave development cleanly via Saweria or Ko-fi link buttons.",
    slashExample: "/donate",
    prefixExample: "!donate",
  },
  {
    id: "knowledge",
    name: "Bot Knowledge Manager",
    category: "Utility",
    slashCommand: null,
    prefixCommand: "!knowledge",
    description:
      "Search, list, add, update, or remove entries in Midwave's Global Bot Knowledge base.",
    slashExample: null,
    prefixExample: "!knowledge categories  •  !knowledge search games",
    notes: "Prefix-only • Restricted to authorized bot owners / administrators",
  },
  {
    id: "absen",
    name: "Daily Check-in Streak",
    category: "Utility",
    slashCommand: "/absen",
    prefixCommand: "!absen",
    description:
      "Record your daily check-in in WIB (Asia/Jakarta) to build and maintain your streak with a dynamically rendered 3D streak banner.",
    slashExample: "/absen",
    prefixExample: "!absen",
    notes: "Resets daily at 00:00 WIB • Persists streak in SQLite • 5s cooldown",
  },
  {
    id: "afk",
    name: "AFK Status",
    category: "Utility",
    slashCommand: "/afk",
    prefixCommand: "!afk",
    description:
      "Set a persistent AFK status with an optional reason. Automatically clears when you send a message and notifies members who mention you.",
    slashExample: "/afk alasan:Brb makan siang",
    prefixExample: "!afk lagi belajar",
    notes: "Persisted in SQLite • Auto-clears on return",
  },
  {
    id: "clear",
    name: "Bulk Message Clear",
    category: "Utility",
    slashCommand: null,
    prefixCommand: "!clear",
    description:
      "Bulk-delete 1 to 100 recent messages (under 14 days old) in the current channel.",
    slashExample: null,
    prefixExample: "!clear 20",
    notes: "Prefix-only • Requires Administrator (member) & Manage Messages (bot) • 3s cooldown",
  },
  {
    id: "member",
    name: "RestArea Member Directory",
    category: "Utility",
    slashCommand: "/member",
    prefixCommand: null,
    description:
      "Add, update, or remove Discord & Roblox member profiles on the RestArea web directory with role selection and Roblox avatar preview.",
    slashExample: "/member add user:@friend roblox:username role:warga_ra",
    prefixExample: null,
    notes: "Slash-only • Restricted to Administrator or RestArea Admin role",
  },
  {
    id: "servers",
    name: "Bot Server List",
    category: "Utility",
    slashCommand: null,
    prefixCommand: "!servers",
    description:
      "Inspect a paginated list of Discord servers where Midwave is currently active.",
    slashExample: null,
    prefixExample: "!servers",
    notes: "Prefix alias: !guilds • Restricted to authorized bot owners via ephemeral/DM",
  },
];
