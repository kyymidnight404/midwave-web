"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RotateCcw, Search, X } from "lucide-react";
import { COMMANDS, type CommandCategory } from "@/data/commands";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { MidwaveMascot } from "./ui/MidwaveMascot";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const CATEGORIES: ("All" | CommandCategory)[] = [
  "All",
  "Games",
  "Creative",
  "Media",
  "Social",
  "AI",
  "Utility",
];

type SyntaxMode = "slash" | "prefix";

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CommandExplorer({ showHeading = true }: { showHeading?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | CommandCategory>("All");
  const [mode, setMode] = useState<SyntaxMode>("slash");
  const [copiedInfo, setCopiedInfo] = useState<{
    id: string;
    command: string;
  } | null>(null);

  const countMatches = (targetMode: SyntaxMode) => {
    const normalized = query.trim().toLowerCase();
    return COMMANDS.filter((cmd) => {
      if (category !== "All" && cmd.category !== category) return false;
      const activeCmd =
        targetMode === "slash" ? cmd.slashCommand : cmd.prefixCommand;
      if (!activeCmd) return false;
      if (!normalized) return true;
      return (
        cmd.name.toLowerCase().includes(normalized) ||
        activeCmd.toLowerCase().includes(normalized) ||
        cmd.description.toLowerCase().includes(normalized) ||
        cmd.category.toLowerCase().includes(normalized)
      );
    });
  };

  const filteredCommands = useMemo(
    () => countMatches(mode),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, category, mode]
  );

  const slashCount = useMemo(
    () => countMatches("slash").length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, category]
  );
  const prefixCount = useMemo(
    () => countMatches("prefix").length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, category]
  );

  const otherMode: SyntaxMode = mode === "slash" ? "prefix" : "slash";
  const otherModeCount = mode === "slash" ? prefixCount : slashCount;

  const handleCopy = async (id: string, text: string) => {
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = fallbackCopy(text);
      }
    } else {
      copied = fallbackCopy(text);
    }

    if (copied) {
      setCopiedInfo({ id, command: text });
      setTimeout(() => {
        setCopiedInfo((prev) => (prev?.id === id ? null : prev));
      }, 1800);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <section
      id="commands"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-8">
        {showHeading ? (
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Command Reference"
                title="Everything starts with a command."
                description="Search and filter every supported Slash (/) and Prefix (!) command."
              />

              {/* Accessible Copy Notification Pill */}
              <div
                role="status"
                aria-live="polite"
                className="min-h-[36px] flex items-center"
              >
                {copiedInfo && (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-success/10 border border-success/35 text-success text-xs font-medium shadow-[var(--mw-shadow-soft-sm)]">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      Copied{" "}
                      <code className="font-mono font-semibold">
                        {copiedInfo.command}
                      </code>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ) : (
          copiedInfo && (
            <div role="status" aria-live="polite" className="flex justify-end">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-success/10 border border-success/35 text-success text-xs font-medium shadow-[var(--mw-shadow-soft-sm)]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Copied{" "}
                  <code className="font-mono font-semibold">
                    {copiedInfo.command}
                  </code>
                </span>
              </div>
            </div>
          )
        )}

        {/* Search, Mode Tabs & Category Filters */}
        <Card variant="elevated" className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row gap-3.5 justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-slate absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands (e.g. /weather, /anime, /pin, !ttt, !quiz, brat, !dl, ai)..."
                aria-label="Search commands"
                className="w-full rounded-xl soft-inset pl-10 pr-10 py-2.5 text-sm text-midnight placeholder:text-slate/75 focus:outline-none focus:ring-2 focus:ring-cobalt/50"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg text-slate hover:text-midnight hover:bg-mist/50 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Slash / Prefix Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Command syntax mode"
              className="inline-flex items-center p-1 rounded-xl soft-inset self-start shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "slash"}
                onClick={() => setMode("slash")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === "slash"
                    ? "bg-cobalt text-white shadow-sm"
                    : "text-slate hover:text-midnight"
                }`}
              >
                Slash (/) · {slashCount}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "prefix"}
                onClick={() => setMode("prefix")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === "prefix"
                    ? "bg-cobalt text-white shadow-sm"
                    : "text-slate hover:text-midnight"
                }`}
              >
                Prefix (!) · {prefixCount}
              </button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-mist/70">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-cobalt text-white border-royal shadow-xs"
                      : "bg-snow text-slate border-mist hover:text-midnight hover:border-sky/60"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Command Results Grid or Empty State */}
        {filteredCommands.length === 0 ? (
          <Card variant="elevated" radius="3xl" className="p-8 sm:p-12 text-center space-y-5">
            <MidwaveMascot variant="empty" />
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="font-display text-lg font-bold text-midnight">
                {otherModeCount > 0 && !query.trim()
                  ? `Commands in ${category} use ${otherMode === "prefix" ? "Prefix (!)" : "Slash (/)"} mode`
                  : "No matching commands found"}
              </h3>
              <p className="text-sm text-slate">
                {otherModeCount > 0 && !query.trim() ? (
                  <>
                    Switch to{" "}
                    <span className="font-medium text-midnight">
                      {otherMode === "prefix" ? "Prefix (!)" : "Slash (/)"}
                    </span>{" "}
                    mode to browse all {otherModeCount} {category.toLowerCase()}{" "}
                    commands.
                  </>
                ) : (
                  <>
                    No commands matched{" "}
                    {query ? (
                      <span className="font-medium text-midnight">
                        &ldquo;{query}&rdquo;
                      </span>
                    ) : (
                      "this filter"
                    )}{" "}
                    in <span className="font-medium text-midnight">{mode}</span>{" "}
                    mode.
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {otherModeCount > 0 && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setMode(otherMode)}
                >
                  Show {otherModeCount} in{" "}
                  {otherMode === "slash" ? "Slash (/)" : "Prefix (!)"} mode
                </Button>
              )}
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset filters</span>
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCommands.map((cmd) => {
              const activeTrigger =
                mode === "slash" ? cmd.slashCommand : cmd.prefixCommand;
              const activeExample =
                mode === "slash" ? cmd.slashExample : cmd.prefixExample;
              const isCopied = copiedInfo?.id === cmd.id;

              return (
                <Card
                  key={cmd.id}
                  variant="interactive"
                  className="p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="px-2.5 py-1 rounded-lg bg-soft-blue/25 border border-soft-blue/70 font-mono text-xs sm:text-sm font-semibold text-cobalt">
                          {activeTrigger}
                        </code>
                        <Badge variant="mist" className="text-[11px]">
                          {cmd.category}
                        </Badge>
                      </div>

                      {activeTrigger && (
                        <button
                          type="button"
                          onClick={() => handleCopy(cmd.id, activeTrigger)}
                          aria-label={`Copy ${activeTrigger}`}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all shrink-0 cursor-pointer active:scale-[0.97] ${
                            isCopied
                              ? "bg-success/10 border-success/40 text-success"
                              : "bg-snow border-mist text-midnight hover:border-sky/60 hover:bg-white"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-slate" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-midnight">
                        {cmd.name}
                      </h3>
                      <p className="text-sm text-slate leading-relaxed">
                        {cmd.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    {activeExample && (
                      <div className="p-3 rounded-xl soft-inset font-mono text-xs text-midnight break-words">
                        <span className="text-slate uppercase text-[10px] mr-1.5 font-semibold">
                          Usage:
                        </span>
                        {activeExample}
                      </div>
                    )}

                    {cmd.notes && (
                      <div className="text-[11px] font-medium text-slate">
                        Note: {cmd.notes}
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
