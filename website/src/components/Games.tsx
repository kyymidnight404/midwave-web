"use client";

import { useEffect, useState } from "react";
import {
  Coins,
  Grid3X3,
  Hand,
  HelpCircle,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { GAMES, type GameEntry } from "@/data/games";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

function GamePreviewMotif({ id }: { id: string }) {
  if (id === "coinflip") {
    return (
      <div className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-full bg-soft-blue/30 border border-soft-blue text-cobalt flex items-center justify-center">
          <Coins className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="flex items-center gap-1.5 font-mono text-[11px]">
          <span className="px-2 py-1 rounded-lg bg-cobalt text-white font-semibold">
            Heads
          </span>
          <span className="px-2 py-1 rounded-lg bg-snow border border-mist text-slate">
            Tails
          </span>
        </div>
      </div>
    );
  }

  if (id === "rps") {
    return (
      <div className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-full bg-soft-blue/30 border border-soft-blue text-cobalt flex items-center justify-center">
          <Hand className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="flex items-center gap-1 text-[11px] font-medium">
          <span className="px-2 py-1 rounded-lg bg-snow border border-mist text-midnight">
            Rock
          </span>
          <span className="px-2 py-1 rounded-lg bg-soft-blue/25 border border-soft-blue text-cobalt">
            Paper
          </span>
          <span className="px-2 py-1 rounded-lg bg-snow border border-mist text-midnight">
            Scissors
          </span>
        </div>
      </div>
    );
  }

  if (id === "tictactoe") {
    const cells = ["X", "O", "", "", "X", "", "O", "", "X"];
    return (
      <div className="flex items-center gap-2.5">
        <span className="w-9 h-9 rounded-full bg-soft-blue/30 border border-soft-blue text-cobalt flex items-center justify-center">
          <Grid3X3 className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="grid grid-cols-3 gap-1" aria-hidden="true">
          {cells.map((cell, i) => (
            <span
              key={i}
              className={`w-5 h-5 rounded text-[10px] font-mono font-bold flex items-center justify-center border ${
                cell === "X"
                  ? "bg-cobalt text-white border-royal"
                  : cell === "O"
                    ? "bg-soft-blue/30 text-cobalt border-soft-blue"
                    : "bg-snow border-mist text-transparent"
              }`}
            >
              {cell || "."}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="w-9 h-9 rounded-full bg-soft-blue/30 border border-soft-blue text-cobalt flex items-center justify-center">
        <HelpCircle className="w-4 h-4" aria-hidden="true" />
      </span>
      <div className="flex items-center gap-1 font-mono text-[11px]" aria-hidden="true">
        {["A", "B", "C", "D"].map((opt) => (
          <span
            key={opt}
            className={`w-6 h-6 rounded-lg flex items-center justify-center border font-semibold ${
              opt === "B"
                ? "bg-success/15 border-success/40 text-success"
                : "bg-snow border-mist text-slate"
            }`}
          >
            {opt}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Games({ showHeading = true }: { showHeading?: boolean }) {
  const [modalGame, setModalGame] = useState<GameEntry | null>(null);

  useEffect(() => {
    if (!modalGame) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalGame(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalGame]);

  return (
    <section
      id="games"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-10">
        {showHeading && (
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Mini-Games"
                title="Play solo or challenge server friends."
                description="Four interactive games inside Discord using unified button lobbies and zero points, profiles, or leaderboards."
              />

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-mist shadow-[var(--mw-shadow-soft-sm)] text-xs font-medium text-slate self-start lg:self-auto">
                <Sparkles className="w-3.5 h-3.5 text-cobalt" aria-hidden="true" />
                <span>Purely for fun · Zero points recorded</span>
              </div>
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GAMES.map((game, idx) => (
            <Reveal key={game.id} delayMs={idx * 50} className="flex">
              <Card
                variant="interactive"
                className="p-6 flex flex-col justify-between gap-5 w-full"
              >
                <div className="space-y-4">
                  {/* Top visual strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <GamePreviewMotif id={game.id} />
                    <span className="font-mono text-xs font-semibold text-slate bg-snow border border-mist px-2.5 py-1 rounded-full">
                      {game.number}
                    </span>
                  </div>

                  {/* Title & Mode Labels */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-midnight">
                        {game.title}
                      </h3>
                      {game.modes.map((mode) => (
                        <Badge
                          key={mode}
                          variant={mode === "Solo" ? "mist" : "soft"}
                          className="text-[11px]"
                        >
                          {mode !== "Solo" && (
                            <Users className="w-3 h-3" aria-hidden="true" />
                          )}
                          {mode}
                        </Badge>
                      ))}
                    </div>

                    <p className="text-sm text-slate leading-relaxed">
                      {game.shortDescription}
                    </p>
                  </div>

                  <div className="text-xs font-medium text-slate">
                    Mode details:{" "}
                    <span className="text-midnight">
                      {game.difficulties.join(" · ")}
                    </span>
                  </div>
                </div>

                {/* Bottom Command + Rules Trigger */}
                <div className="pt-4 border-t border-mist/80 flex flex-wrap items-center justify-between gap-3">
                  <code className="px-3 py-1.5 rounded-lg soft-inset font-mono text-xs font-medium text-midnight">
                    {game.command}
                  </code>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setModalGame(game)}
                  >
                    Rules &amp; Syntax
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Game Details Modal */}
      {modalGame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="game-modal-title"
          className="fixed inset-0 z-50 bg-midnight/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalGame(null)}
        >
          <Card
            variant="elevated"
            radius="3xl"
            className="w-full max-w-xl p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-mist pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="soft">Game {modalGame.number}</Badge>
                  <code className="font-mono text-xs text-slate">
                    {modalGame.command}
                  </code>
                </div>
                <h3
                  id="game-modal-title"
                  className="font-display text-2xl font-bold text-midnight"
                >
                  {modalGame.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setModalGame(null)}
                aria-label="Close game details"
                className="w-9 h-9 rounded-xl bg-snow border border-mist text-slate hover:text-midnight hover:border-sky/60 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-slate leading-relaxed">
              {modalGame.fullDescription}
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="p-3.5 rounded-xl soft-inset space-y-1">
                <div className="font-semibold uppercase tracking-wider text-slate text-[11px]">
                  Solo Mode
                </div>
                <code className="font-mono text-midnight block break-words">
                  {modalGame.soloSyntax}
                </code>
              </div>

              <div className="p-3.5 rounded-xl soft-inset space-y-1">
                <div className="font-semibold uppercase tracking-wider text-slate text-[11px]">
                  Multiplayer Challenge
                </div>
                <code className="font-mono text-midnight block break-words">
                  {modalGame.multiplayerSyntax}
                </code>
              </div>

              <div className="p-3.5 rounded-xl soft-inset space-y-1">
                <div className="font-semibold uppercase tracking-wider text-slate text-[11px]">
                  Controls
                </div>
                <code className="font-mono text-midnight block break-words">
                  {modalGame.moveSyntax}
                </code>
              </div>
            </div>

            <div className="pt-3 border-t border-mist space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-midnight">
                Rules
              </div>
              <ul className="space-y-1.5 text-sm text-slate">
                {modalGame.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      )}
    </section>
  );
}
