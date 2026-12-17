"use client";

import React from "react";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building,
  Compass,
  Globe2,
  LineChart,
  SearchCheck,
  Users2,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { ModalIntent } from "./ActionModal";

interface AudienceSplitProps {
  onOpenModal: (intent: ModalIntent, contextTitle?: string) => void;
}

const VISITOR_ICONS = [SearchCheck, Compass, Briefcase, Globe2];
const EXHIBITOR_ICONS = [Users2, Building, LineChart, BadgeCheck];

export function AudienceSplit({ onOpenModal }: AudienceSplitProps) {
  const { t } = useLanguage();

  return (
    <section id="audience" className="py-16 lg:py-24 bg-surface-muted">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            {t.audience.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 mt-2">
            {t.audience.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Visitors Panel */}
          <div className="rounded-3xl bg-white border border-ink-200 p-8 sm:p-10 flex flex-col justify-between shadow-xs">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold">
                {t.audience.visitorsBadge}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-ink-900 mt-4">
                {t.audience.visitorsTitle}
              </h3>
              <p className="mt-3 text-ink-400 text-sm sm:text-base leading-relaxed">
                {t.audience.visitorsDesc}
              </p>

              <ul className="mt-7 space-y-4">
                {t.audience.visitorsBenefits.map((text, idx) => {
                  const Icon = VISITOR_ICONS[idx % VISITOR_ICONS.length];
                  return (
                    <li key={text} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-gold">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm text-ink-900 font-medium leading-snug pt-1">
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-9 pt-6 border-t border-ink-100 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal("visitor")}
                className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-7 py-3 text-sm font-semibold text-white hover:bg-brand-gold-dark transition-colors cursor-pointer"
              >
                {t.audience.visitorsCta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
              <a
                href="#pillars"
                className="text-sm font-semibold text-ink-900 hover:text-brand-gold transition-colors"
              >
                {t.audience.visitorsLink}
              </a>
            </div>
          </div>

          {/* Exhibitors Panel */}
          <div className="rounded-3xl bg-surface-dark-elevated text-white border border-ink-700 p-8 sm:p-10 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                background:
                  "radial-gradient(circle at 90% 10%, rgba(196, 151, 91, 0.45) 0%, transparent 55%)",
              }}
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold">
                {t.audience.exhibitorsBadge}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-4">
                {t.audience.exhibitorsTitle}
              </h3>
              <p className="mt-3 text-ink-300 text-sm sm:text-base leading-relaxed">
                {t.audience.exhibitorsDesc}
              </p>

              <ul className="mt-7 space-y-4">
                {t.audience.exhibitorsBenefits.map((text, idx) => {
                  const Icon = EXHIBITOR_ICONS[idx % EXHIBITOR_ICONS.length];
                  return (
                    <li key={text} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-gold">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm text-ink-200 font-medium leading-snug pt-1">
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative z-10 mt-9 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal("exhibitor")}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-surface-dark-elevated hover:bg-brand-gold hover:text-white transition-colors cursor-pointer"
              >
                {t.audience.exhibitorsCta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
              <a
                href="#stats"
                className="text-sm font-semibold text-ink-300 hover:text-brand-gold transition-colors"
              >
                {t.audience.exhibitorsLink}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
