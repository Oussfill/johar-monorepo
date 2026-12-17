"use client";

import React from "react";
import { Leaf, Recycle, Smartphone } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { SustainabilityTranslation } from "@johar/shared";

const ICON_MAP: Record<
  SustainabilityTranslation["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Recycle,
  Leaf,
  Smartphone,
};

export function SustainabilitySection() {
  const { t } = useLanguage();

  return (
    <section id="sustainability" className="py-16 lg:py-24 bg-brand-tint">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            {t.sustainability.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 mt-2">
            {t.sustainability.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-400">
            {t.sustainability.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.sustainability.items.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <div
                key={pillar.title}
                className="rounded-3xl bg-white border border-ink-200/80 p-8 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-brand-tint border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-ink-900 px-3.5 py-1 text-[11px] font-semibold text-white">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-ink-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-ink-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
