"use client";

import React from "react";
import {
  Cpu,
  Globe,
  Handshake,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { PillarTranslation } from "@johar/shared";

const ICON_MAP: Record<
  PillarTranslation["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Globe,
  Handshake,
  Cpu,
  ShieldCheck,
  TrendingUp,
  Layers,
};

export function WhyAttendPillars() {
  const { t } = useLanguage();

  return (
    <section id="pillars" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              {t.pillars.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 mt-2">
              {t.pillars.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-400 max-w-md">
            {t.pillars.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.pillars.items.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <div
                key={pillar.number}
                className="group rounded-3xl border border-ink-200 bg-surface-muted hover:bg-white p-7 transition-all duration-200 hover:border-brand-gold hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-bold tracking-tight text-brand-gold">
                    {pillar.number}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-ink-200 text-ink-900 group-hover:bg-brand-gold group-hover:text-white group-hover:border-brand-gold transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-ink-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
