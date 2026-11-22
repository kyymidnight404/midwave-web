"use client";

import { useState } from "react";
import { BookOpen, Code2, Globe, Lock, Sparkles } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { MidwaveMascot } from "./ui/MidwaveMascot";
import { Reveal } from "./ui/Reveal";

type ChatTopicId = "coding" | "search" | "education";

interface ChatSample {
  id: ChatTopicId;
  label: string;
  trigger: string;
  prompt: string;
  answer: string;
  codeBlock?: string;
  metaTag: string;
}

const CHAT_SAMPLES: ChatSample[] = [
  {
    id: "coding",
    label: "Programming",
    trigger: "/ai question",
    prompt: "Jelaskan perbedaan let dan const di JavaScript secara singkat.",
    answer:
      "let digunakan untuk variabel yang nilainya dapat diubah kembali (reassigned), sedangkan const digunakan untuk referensi konstan yang tidak bisa di-assign ulang setelah deklarasi.",
    codeBlock: `let score = 10;
score = 20; // valid

const maxAttempts = 8;
// maxAttempts = 10; // TypeError`,
    metaTag: "Gemini 2.5 Flash · Coding",
  },
  {
    id: "search",
    label: "Web Search",
    trigger: "!ai",
    prompt: "!ai Apa kabar berita teknologi hari ini?",
    answer:
      "Midwave selectively triggers Tavily Web Search when a prompt asks for current news or live facts — sending only a normalized search query without your Discord ID or chat history.",
    metaTag: "Gemini 2.5 Flash + Tavily Search",
  },
  {
    id: "education",
    label: "Everyday & Study",
    trigger: "/ai question",
    prompt: "Explain how HTTP status 429 rate limiting works in simple terms.",
    answer:
      "HTTP 429 (Too Many Requests) means a client sent more requests than allowed within a short window. APIs often return a Retry-After header so your app knows when to try again safely.",
    metaTag: "Gemini 2.5 Flash · Education",
  },
];

export function AIShowcase() {
  const [activeTopic, setActiveTopic] = useState<ChatTopicId>("coding");
  const current =
    CHAT_SAMPLES.find((sample) => sample.id === activeTopic) ?? CHAT_SAMPLES[0];

  return (
    <section
      id="ai"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Mascot + Capabilities + RAM-Only Privacy */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="flex items-start gap-4">
              <MidwaveMascot variant="companion" />
              <div className="space-y-2">
                <Badge variant="soft">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  Midwave AI
                </Badge>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-midnight leading-tight">
                  Helpful intelligence, right inside chat.
                </h2>
              </div>
            </div>

            <p className="text-slate text-sm sm:text-base leading-relaxed">
              Powered by Google Gemini 2.5 Flash to assist with programming,
              technology, education, and everyday questions — grounded with
              Global Bot Knowledge and selective Tavily web search.
            </p>

            {/* Capability Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 text-xs sm:text-sm">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-mist shadow-[var(--mw-shadow-soft-sm)]">
                <span className="w-8 h-8 rounded-lg bg-soft-blue/25 text-cobalt flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-medium text-midnight">
                  Programming &amp; technology help
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-mist shadow-[var(--mw-shadow-soft-sm)]">
                <span className="w-8 h-8 rounded-lg bg-soft-blue/25 text-cobalt flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-medium text-midnight">
                  Education &amp; everyday explanations
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-mist shadow-[var(--mw-shadow-soft-sm)]">
                <span className="w-8 h-8 rounded-lg bg-soft-blue/25 text-cobalt flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-medium text-midnight">
                  Selective Tavily web search &amp; reply context
                </span>
              </div>
            </div>

            {/* RAM-Only Privacy Guarantee Card */}
            <Card variant="inset" className="p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cobalt">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ephemeral RAM-Only Memory</span>
              </div>
              <p className="text-xs sm:text-sm text-slate leading-relaxed">
                Conversations are kept temporarily in RAM per user and channel
                (up to 10 messages with a 15-minute idle TTL) and are{" "}
                <span className="font-semibold text-midnight">
                  never saved to a database
                </span>
                . Clear anytime with{" "}
                <code className="font-mono text-xs text-cobalt">
                  !ai reset chat
                </code>
                .
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="mist" className="font-mono text-[11px]">
                  /ai
                </Badge>
                <Badge variant="mist" className="font-mono text-[11px]">
                  !ai
                </Badge>
                <Badge variant="mist" className="font-mono text-[11px]">
                  8s cooldown · 1,500 chars max
                </Badge>
              </div>
            </Card>
          </Reveal>

          {/* Right Column: Rounded Midnight AI Chat Preview */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="rounded-3xl bg-midnight text-white border border-white/10 shadow-[var(--mw-shadow-soft-lg)] overflow-hidden">
              {/* Top Chat Header & Topic Tabs */}
              <div className="px-5 py-4 bg-charcoal/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-white">
                    #general · Midwave AI
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="AI preview example topics"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-midnight/80 border border-white/10"
                >
                  {CHAT_SAMPLES.map((sample) => {
                    const selected = activeTopic === sample.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTopic(sample.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? "bg-cobalt text-white shadow-sm"
                            : "text-mist/75 hover:text-white"
                        }`}
                      >
                        {sample.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conversation Body */}
              <div className="p-5 sm:p-7 space-y-5">
                {/* User Message Bubble */}
                <div className="flex flex-col items-end gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-soft-blue">
                    User · {current.trigger}
                  </span>
                  <div className="max-w-[90%] sm:max-w-[82%] rounded-2xl rounded-tr-sm bg-cobalt text-white px-4 py-3 text-sm leading-relaxed shadow-sm">
                    {current.prompt}
                  </div>
                </div>

                {/* Midwave AI Response Bubble */}
                <div className="flex items-start gap-3">
                  <MidwaveMascot variant="avatar" decorative className="mt-1" />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-white">
                        MIDWAVE
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-cobalt/25 border border-sky/35 text-soft-blue font-mono text-[10px] uppercase">
                        BOT
                      </span>
                      <span className="font-mono text-[10px] text-mist/65">
                        {current.metaTag}
                      </span>
                    </div>

                    <div className="rounded-2xl rounded-tl-sm bg-charcoal border border-white/10 p-4 space-y-3 text-sm text-mist/95 leading-relaxed">
                      <p>{current.answer}</p>

                      {current.codeBlock && (
                        <pre className="p-3.5 rounded-xl bg-midnight border border-white/10 font-mono text-xs text-soft-blue overflow-x-auto">
                          <code>{current.codeBlock}</code>
                        </pre>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subtle Typing Indicator + Footer */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-mist/70">
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky ai-dot" />
                      <span className="w-1.5 h-1.5 rounded-full bg-sky ai-dot" />
                      <span className="w-1.5 h-1.5 rounded-full bg-sky ai-dot" />
                    </span>
                    <span className="font-mono text-[11px]">
                      Ready for follow-up in 15m RAM context
                    </span>
                  </div>

                  <span className="font-mono text-[11px] text-soft-blue">
                    10 msgs max · 0 DB storage
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
