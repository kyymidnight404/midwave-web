import { Check, X as XIcon } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";

const STEPS = [
  {
    num: "01",
    title: "Lobby & Select",
    desc: "Run !ttt, !rps, or !coinflip to open a unified lobby with User Select & Start (or Solo Mode), or open a channel lobby with !quiz.",
  },
  {
    num: "02",
    title: "Confirm",
    desc: "Click Start inside the unified lobby, accept or reject a direct @user invite within 60 seconds, or click Start Quiz as host.",
  },
  {
    num: "03",
    title: "Play",
    desc: "Play in-place on interactive buttons or answer a, b, c, or d in Quiz Battle chat (❌ stays open to retry, ✅ advances).",
  },
] as const;

export function Multiplayer() {
  return (
    <section
      id="multiplayer"
      aria-label="How Multiplayer Works"
      className="scroll-mt-20 pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-8">
        <Reveal>
          <Card variant="elevated" radius="3xl" className="p-6 sm:p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-mist pb-6">
              <div className="space-y-2">
                <Badge variant="soft">1v1 &amp; Channel Multiplayer</Badge>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-midnight">
                  Play together with button lobbies.
                </h3>
                <p className="text-sm text-slate max-w-2xl">
                  Challenge a friend with button invites, pick moves
                  interactively, and view clean match results without points or
                  leaderboards.
                </p>
              </div>
            </div>

            {/* 3-Step Flow */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="p-5 rounded-2xl bg-snow border border-mist/80 space-y-2"
                >
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cobalt">
                    <span className="px-2 py-0.5 rounded-md bg-soft-blue/30">
                      {step.num}
                    </span>
                    <span className="uppercase tracking-wider">{step.title}</span>
                  </div>
                  <p className="text-sm text-slate leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Discord-style Mini Previews */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Preview 1: Invitation */}
              <div className="rounded-2xl bg-midnight text-white p-5 space-y-4 border border-white/10">
                <div className="flex items-center justify-between text-[11px] font-mono text-soft-blue">
                  <span>BUTTON INVITATION</span>
                  <span>TTL: 60s</span>
                </div>
                <div className="border-l-2 border-sky pl-3.5 space-y-3">
                  <div className="text-xs font-bold tracking-wide uppercase">
                    Coin Flip
                  </div>
                  <p className="text-xs text-mist/85 leading-relaxed">
                    <span className="font-semibold text-white">
                      Menunggu Konfirmasi
                    </span>{" "}
                    — <span className="text-sky">@player_one</span> menantang{" "}
                    <span className="text-sky">@player_two</span>.
                  </p>
                  <div className="flex items-center gap-2 pt-1 text-xs font-medium">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-success text-white">
                      <Check className="w-3 h-3" aria-hidden="true" /> Accept
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 text-mist">
                      <XIcon className="w-3 h-3" aria-hidden="true" /> Reject
                    </span>
                  </div>
                </div>
              </div>

              {/* Preview 2: Active Board */}
              <div className="rounded-2xl bg-midnight text-white p-5 space-y-4 border border-white/10">
                <div className="flex items-center justify-between text-[11px] font-mono text-soft-blue">
                  <span>INTERACTIVE 3×3 BOARD</span>
                  <span>TURN: X</span>
                </div>
                <div className="border-l-2 border-cobalt pl-3.5 space-y-3">
                  <div className="text-xs font-bold tracking-wide uppercase">
                    Tic Tac Toe (Friends Only)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 max-w-[144px] font-mono text-xs">
                    {["X", "O", "", "", "X", "", "O", "", ""].map(
                      (cell, idx) => (
                        <div
                          key={idx}
                          className={`h-9 rounded-lg border flex items-center justify-center font-bold ${
                            cell === "X"
                              ? "bg-cobalt border-sky text-white"
                              : cell === "O"
                                ? "bg-white/12 border-white/25 text-soft-blue"
                                : "bg-white/5 border-white/10 text-white/30"
                          }`}
                        >
                          {cell || "·"}
                        </div>
                      )
                    )}
                  </div>
                  <div className="font-mono text-[11px] text-mist/70">
                    CMD: !ttt @friend
                  </div>
                </div>
              </div>

              {/* Preview 3: Result Embed */}
              <div className="rounded-2xl bg-midnight text-white p-5 space-y-4 border border-white/10">
                <div className="flex items-center justify-between text-[11px] font-mono text-soft-blue">
                  <span>RESULT EMBED</span>
                  <span>ZERO POINTS</span>
                </div>
                <div className="border-l-2 border-success pl-3.5 space-y-3">
                  <div className="text-xs font-bold tracking-wide uppercase">
                    Hasil Akhir
                  </div>
                  <p className="text-xs text-mist/90 leading-relaxed">
                    Pemenang:{" "}
                    <span className="font-semibold text-white">
                      @player_one
                    </span>{" "}
                    (❌)!
                  </p>
                  <div className="pt-2 border-t border-white/10 font-mono text-[11px] text-mist/70">
                    No points awarded · No global profile saved
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
