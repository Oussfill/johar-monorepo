"use client";

import React from "react";
import { ArrowRight, CalendarClock, CheckCircle2, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { ModalIntent } from "./ActionModal";

interface SideEventsProps {
  onOpenModal: (intent: ModalIntent, contextTitle?: string) => void;
}

export function SideEvents({ onOpenModal }: SideEventsProps) {
  const { t } = useLanguage();

  return (
    <section id="side-events" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            {t.sideEvents.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 mt-2">
            {t.sideEvents.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-400">
            {t.sideEvents.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {t.sideEvents.items.map((ev, idx) => (
            <article
              key={ev.id}
              className="rounded-3xl border border-ink-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-lg transition-shadow"
            >
              <div>
                {/* Geometric Header Band */}
                <div className="relative h-32 bg-ink-900 p-6 flex flex-col justify-between overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{
                      background:
                        idx === 0
                          ? "linear-gradient(135deg, var(--ink-900) 0%, var(--grad-warm-end) 100%)"
                          : idx === 1
                          ? "linear-gradient(135deg, var(--grad-steel-start) 0%, var(--grad-steel-end) 100%)"
                          : "linear-gradient(135deg, var(--grad-bronze-start) 0%, var(--brand-gold) 130%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full bg-brand-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {ev.tag}
                    </span>
                    <span className="text-xs font-mono text-white/60">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="relative z-10 flex items-center gap-2 text-xs text-ink-200">
                    <CalendarClock className="h-3.5 w-3.5 text-brand-gold" />
                    <span>{ev.schedule}</span>
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-ink-900">
                    {ev.title}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-ink-400">
                    <MapPin className="h-3.5 w-3.5 text-brand-gold" />
                    {ev.location}
                  </p>
                  <p className="mt-4 text-sm text-ink-400 leading-relaxed">
                    {ev.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-ink-100 pt-4">
                    {ev.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-ink-900"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-7">
                <button
                  type="button"
                  onClick={() => onOpenModal("program", ev.title)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink-900 px-5 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-900 hover:text-white transition-colors cursor-pointer"
                >
                  {t.sideEvents.reserveSeat}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
