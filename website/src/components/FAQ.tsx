"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function FAQ({ showHeading = true }: { showHeading?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 border-t border-mist/80"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 space-y-10">
        {showHeading && (
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently asked questions."
              description="Clear answers about features, permissions, data handling, and how Midwave operates inside Discord."
              align="center"
            />
          </Reveal>
        )}

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl bg-surface border transition-all duration-200 ${
                  isOpen
                    ? "border-sky/65 shadow-[var(--mw-shadow-soft-md)]"
                    : "border-mist shadow-[var(--mw-shadow-soft-sm)] hover:border-sky/45"
                }`}
              >
                <button
                  type="button"
                  id={`faq-trigger-${item.id}`}
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full p-5 sm:px-6 flex items-center justify-between gap-4 text-left cursor-pointer rounded-2xl"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-7 h-7 rounded-lg font-mono text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-cobalt text-white"
                          : "bg-snow border border-mist text-slate"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold text-midnight">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-soft-blue/30 text-cobalt"
                        : "bg-snow text-slate"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div>
                    <div className="px-5 sm:px-6 pb-5 pt-0 pl-15 sm:pl-16 text-sm text-slate leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
