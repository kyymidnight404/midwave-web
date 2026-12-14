import { Bookmark, Frame, Heart, MessageCircle, MoreHorizontal, Send, ShieldCheck } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function CreativeTools() {
  return (
    <section
      id="creative-tools"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Creative Tools"
            title="Generate crisp visuals right inside Discord."
            description="Four in-memory PNG generators built with clean typography, dynamic aspect ratios, twibbon framing, and zero disk storage for uploads."
          />
        </Reveal>

        <div className="space-y-8">
          {/* 1. Brat Generator */}
          <Reveal>
            <Card variant="elevated" radius="3xl" className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <div className="rounded-2xl soft-inset p-4 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate">
                      <span>1024 × 1024 PNG</span>
                      <span>midwave-brat.png</span>
                    </div>

                    <div className="aspect-square max-w-[300px] mx-auto rounded-xl bg-white border border-mist shadow-[var(--mw-shadow-soft-md)] p-6 sm:p-7 flex items-start justify-start select-none">
                      <p className="font-sans text-2xl sm:text-[26px] font-normal lowercase leading-snug tracking-tight text-black blur-[0.6px]">
                        making discord more fun with midwave
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <Badge variant="soft">Generator 01 · Image Synthesis</Badge>
                    <h3 className="font-display text-2xl font-bold text-midnight">
                      Brat Generator
                    </h3>
                    <p className="text-sm sm:text-base text-slate leading-relaxed">
                      Create minimalist text-based images with the Brat-inspired
                      visual aesthetic.
                    </p>
                  </div>

                  <ul className="space-y-2 text-sm text-slate border-t border-mist pt-4">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Solid white (#FFFFFF) canvas with crisp lowercase black typography</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Top-left aligned text with automatic sizing, wrapping, and inline emoji support</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Subtle lo-fi blur rendered in memory via resvg-js (max 1,000 chars)</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      /media brat
                    </Badge>
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      !brat
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* 2. Instagram Post Frame */}
          <Reveal>
            <Card variant="elevated" radius="3xl" className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 lg:order-2">
                  <div className="rounded-2xl soft-inset p-4 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate">
                      <span>DYNAMIC ASPECT RATIO PNG</span>
                      <span>midwave-igf.png</span>
                    </div>

                    <div className="aspect-square max-w-[300px] mx-auto rounded-2xl transparency-grid-light border border-mist p-3.5 flex flex-col justify-between">
                      <div className="rounded-xl bg-white border border-mist shadow-[var(--mw-shadow-soft-sm)] overflow-hidden flex flex-col h-full justify-between">
                        {/* Post Header */}
                        <div className="px-3 py-2.5 flex items-center justify-between border-b border-mist/60">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-cobalt text-white flex items-center justify-center font-display text-xs font-bold">
                              M
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-midnight leading-tight">
                                Midwave User
                              </div>
                              <div className="text-[10px] text-slate leading-tight">
                                Discord Identity
                              </div>
                            </div>
                          </div>
                          <MoreHorizontal className="w-4 h-4 text-slate" aria-hidden="true" />
                        </div>

                        {/* Photo Area */}
                        <div className="m-2.5 flex-1 rounded-lg bg-snow border border-dashed border-soft-blue flex flex-col items-center justify-center text-center p-3">
                          <span className="font-mono text-[11px] font-semibold text-cobalt uppercase">
                            Dynamic Photo Fit
                          </span>
                          <span className="font-mono text-[10px] text-slate mt-0.5">
                            4:5 · 1:1 · 16:9 No Crop
                          </span>
                        </div>

                        {/* Action Bar */}
                        <div className="px-3 py-2.5 border-t border-mist/60 flex items-center justify-between text-midnight">
                          <div className="flex items-center gap-3">
                            <Heart className="w-4 h-4" aria-hidden="true" />
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            <Send className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <Bookmark className="w-4 h-4 text-slate" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 lg:order-1 space-y-5">
                  <div className="space-y-2">
                    <Badge variant="soft">Generator 02 · Dynamic Post Frame</Badge>
                    <h3 className="font-display text-2xl font-bold text-midnight">
                      Instagram Post Frame
                    </h3>
                    <p className="text-sm sm:text-base text-slate leading-relaxed">
                      Frame any attached or replied image inside a minimalist
                      Instagram post card that adapts cleanly to your photo&apos;s
                      original aspect ratio.
                    </p>
                  </div>

                  <ul className="space-y-2 text-sm text-slate border-t border-mist pt-4">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Dynamic sizing for portrait (4:5), square (1:1), and landscape (16:9) without cropping</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Pulls caller&apos;s Discord avatar and display name automatically</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Optional caption (omits caption block cleanly when empty); PNG, JPG, WebP, GIF up to 10 MB</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      !igf
                    </Badge>
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      !igf [caption]
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* 3. Quoted Chat (QC) */}
          <Reveal>
            <Card variant="elevated" radius="3xl" className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <div className="rounded-2xl soft-inset p-4 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate">
                      <span>1080 × 1080–4096 PNG</span>
                      <span>midwave-qc.png</span>
                    </div>

                    <div className="max-w-[320px] mx-auto rounded-2xl bg-midnight text-white p-5 space-y-4 border border-white/10 shadow-[var(--mw-shadow-soft-md)]">
                      <div className="flex items-center justify-between font-mono text-[10px] text-soft-blue uppercase">
                        <span>WhatsApp Quoted Chat</span>
                        <span>WIB · Asia/Jakarta</span>
                      </div>

                      <div className="rounded-2xl rounded-tl-sm bg-charcoal border border-white/10 p-4 space-y-2">
                        <p className="text-sm text-white leading-relaxed">
                          reply any message with !qc or run /media qc text:...
                        </p>
                        <div className="flex items-center justify-end gap-1.5 font-mono text-[10px] text-mist/70">
                          <span>21:30</span>
                          <span className="text-sky font-bold">✓✓</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-white/10 font-mono text-[10px] text-mist/75 text-center">
                        <span className="py-1.5 rounded-lg bg-white/5 border border-white/10">
                          Reply
                        </span>
                        <span className="py-1.5 rounded-lg bg-white/5 border border-white/10">
                          Copy
                        </span>
                        <span className="py-1.5 rounded-lg bg-white/5 border border-white/10">
                          Pin
                        </span>
                        <span className="py-1.5 rounded-lg bg-white/5 border border-white/10">
                          Forward
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <Badge variant="soft">Generator 03 · Quoted Chat</Badge>
                    <h3 className="font-display text-2xl font-bold text-midnight">
                      Quoted Chat (QC)
                    </h3>
                    <p className="text-sm sm:text-base text-slate leading-relaxed">
                      Turn any text or replied Discord message into a crisp
                      WhatsApp-style Quoted Chat screenshot PNG.
                    </p>
                  </div>

                  <ul className="space-y-2 text-sm text-slate border-t border-mist pt-4">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Dynamic 1080px-wide canvas (1080–4096px tall)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Works via text input or by replying directly to any Discord message with !qc</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Local 3D iOS-style emoji reactions, Asia/Jakarta timestamps, up to 2,000 chars</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      /media qc
                    </Badge>
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      !qc
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* 4. Twibbon Composer */}
          <Reveal>
            <Card variant="elevated" radius="3xl" className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 lg:order-2">
                  <div className="rounded-2xl soft-inset p-4 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate">
                      <span>1080 × 1080 PNG</span>
                      <span>twibbon-frame.png</span>
                    </div>

                    <div className="aspect-square max-w-[300px] mx-auto rounded-2xl transparency-grid-light border border-mist p-4 flex items-center justify-center">
                      <div className="relative w-full h-full rounded-2xl bg-white border-4 border-cobalt shadow-[var(--mw-shadow-soft-md)] flex flex-col items-center justify-center p-4 text-center">
                        <div className="w-24 h-24 rounded-full bg-soft-blue/30 border-2 border-dashed border-cobalt flex items-center justify-center text-cobalt mb-3">
                          <Frame className="w-8 h-8" aria-hidden="true" />
                        </div>
                        <span className="font-display text-xs font-bold text-midnight">
                          Photo Center-Cropped
                        </span>
                        <span className="font-mono text-[10px] text-slate mt-1">
                          Local Frame or Twibbonize URL
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 lg:order-1 space-y-5">
                  <div className="space-y-2">
                    <Badge variant="soft">Generator 04 · Twibbon Composer</Badge>
                    <h3 className="font-display text-2xl font-bold text-midnight">
                      Twibbon Frame Composer
                    </h3>
                    <p className="text-sm sm:text-base text-slate leading-relaxed">
                      Composite your Discord photo into Midwave&apos;s local PNG
                      frames or any public Twibbonize / direct PNG frame URL.
                    </p>
                  </div>

                  <ul className="space-y-2 text-sm text-slate border-t border-mist pt-4">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Use built-in local frames (like Mixue King Maskot) via /twibbon with @napi-rs/canvas</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>Or paste any Twibbonize / direct PNG frame URL with !twb and attach your photo</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" aria-hidden="true" />
                      <span>SSRF-validated URLs, in-memory sharp/canvas rendering, 5s cooldown</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      /twibbon
                    </Badge>
                    <Badge variant="mono" className="px-3 py-1.5 rounded-xl text-xs">
                      !twb &lt;url&gt;
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>

        {/* Compact Safe Echo callout */}
        <Reveal>
          <Card variant="inset" className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-soft-blue/30 text-cobalt flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </span>
              <p className="text-sm text-slate">
                <span className="font-semibold text-midnight">Safe Echo:</span>{" "}
                Repeat validated text verbatim with all @mentions safely
                disabled (max 2,000 chars, 3s cooldown).
              </p>
            </div>
            <Badge variant="mono" className="self-start sm:self-center shrink-0">
              !say &lt;text&gt;
            </Badge>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
