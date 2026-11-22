export interface GameEntry {
  number: string;
  id: string;
  title: string;
  command: string;
  prefixCommand: string;
  shortDescription: string;
  fullDescription: string;
  modes: ("Solo" | "1v1 Multiplayer" | "Drop-in Multiplayer")[];
  difficulties: string[];
  soloSyntax: string;
  multiplayerSyntax: string;
  moveSyntax: string;
  rules: string[];
}

export const GAMES: GameEntry[] = [
  {
    number: "01",
    id: "coinflip",
    title: "COIN FLIP",
    command: "!coinflip (!cf)",
    prefixCommand: "!coinflip (!cf)",
    shortDescription:
      "Open the unified Coin Flip lobby (pick a friend via User Select or choose Solo Mode + Start), or jump straight into solo/1v1 flips.",
    fullDescription:
      "Run !coinflip to open the unified interactive lobby with a server User Select Menu, Solo Mode toggle, and creator-locked Start button—or challenge directly with !coinflip @user using Accept/Reject and secret Heads/Tails buttons with zero points recorded.",
    modes: ["Solo", "1v1 Multiplayer"],
    difficulties: ["Standard (Unified Lobby)"],
    soloSyntax: "!coinflip (Lobby -> Solo Mode -> Start)  •  !cf heads",
    multiplayerSyntax: "!coinflip (User Select + Start)  •  !cf @user",
    moveSyntax: "Click Heads or Tails buttons (zero typing)",
    rules: [
      "Unified lobby lets you pick an opponent via User Select or switch to Solo Mode",
      "Start and Accept/Reject buttons validate opponents (blocks self & bots)",
      "Multiplayer choices stay secret until both pick; matching sides result in a Draw with zero points",
    ],
  },
  {
    number: "02",
    id: "rps",
    title: "ROCK PAPER SCISSORS",
    command: "!rps",
    prefixCommand: "!rps",
    shortDescription:
      "Unified lobby supporting Solo Mode or Best-of-3 1v1 challenges via User Select and secret choice buttons.",
    fullDescription:
      "Launch !rps to pick Solo Mode or select a server member via the User Select Menu and press Start, play instantly via !rps <choice>, or challenge directly with !rps @user for a Best-of-3 match using hidden Rock/Paper/Scissors buttons.",
    modes: ["Solo", "1v1 Multiplayer"],
    difficulties: ["Standard (Best of 3 in 1v1)"],
    soloSyntax: "!rps (Lobby -> Solo Mode -> Start)  •  !rps batu",
    multiplayerSyntax: "!rps (User Select + Start)  •  !rps @user",
    moveSyntax: "Click Rock / Paper / Scissors buttons in Best of 3",
    rules: [
      "Unified lobby prevents duplicate starts and transitions in-place into the game board",
      "1v1 matches play Best of 3 (first to 2 round wins) with hidden selections until both pick",
      "Played purely for fun with zero points or persistent stats",
    ],
  },
  {
    number: "03",
    id: "tictactoe",
    title: "TIC TAC TOE",
    command: "!ttt",
    prefixCommand: "!tictactoe (!ttt)",
    shortDescription:
      "Interactive 3×3 button grid with unified friend-selector lobby exclusively for 1v1 server matches (friends only).",
    fullDescription:
      "Run !ttt or !tictactoe to open the unified lobby and select a real Discord friend via the User Select Menu before clicking Start, or challenge directly with !ttt @user. Solo/AI mode and challenging bots are disabled.",
    modes: ["1v1 Multiplayer"],
    difficulties: ["Friends Only (No Bot / AI)"],
    soloSyntax: "Disabled — Tic Tac Toe is Friends Only",
    multiplayerSyntax: "!ttt (User Select + Start)  •  !ttt @user",
    moveSyntax: "Click 3×3 grid buttons directly in Discord",
    rules: [
      "Running !ttt without @user opens the unified lobby with Discord User Select Menu",
      "Friends only — Start stays disabled until a valid non-bot friend is selected",
      "Turn-based interactive 3×3 buttons with Menyerah option and zero points",
    ],
  },
  {
    number: "04",
    id: "quiz",
    title: "QUIZ BATTLE",
    command: "!quiz",
    prefixCommand: "!quiz [category] [difficulty]",
    shortDescription:
      "Per-channel Quiz Lobby with creator-only Start Quiz and 10 Indonesian rounds — answer a, b, c, or d directly in chat.",
    fullDescription:
      "Run !quiz to open a clean per-channel Quiz Lobby (preventing overlapping sessions in the same channel). Once the lobby creator clicks Start Quiz, anyone in the channel answers a, b, c, or d directly in chat across 90 Indonesian questions with embedded question images and instant ❌/✅ feedback.",
    modes: ["Solo", "Drop-in Multiplayer"],
    difficulties: ["Easy", "Normal", "Hard (6 Categories)"],
    soloSyntax: "!quiz  •  !quiz science easy  (Click Start Quiz)",
    multiplayerSyntax: "Anyone in the channel replies a, b, c, or d in chat",
    moveSyntax: "Type a, b, c, or d in chat (no prefix or slash)",
    rules: [
      "Creator-only Start Quiz button in the channel Quiz Lobby (isolated per channel)",
      "Wrong answers receive a ❌ reaction while keeping the active question open for retries",
      "Correct answers receive ✅ with race-safe single scoring and inline question images",
    ],
  },
];
