"use client";

import React, { useState } from "react";
import { ArrowUpRight, Layers, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TechCardTranslation } from "@johar/shared";

export function CategoriesAndTech() {
  const { t } = useLanguage();
  const [selectedHallKey, setSelectedHallKey] = useState<string>("ALL");
  const [activeTech, setActiveTech] = useState<TechCardTranslation | null>(null);

  const filteredCategories =
    selectedHallKey === "ALL"
      ? t.categories.items
      : t.categories.items.filter((cat) => cat.hallKey === selectedHallKey);

  return (
    <section id="categories" className="py-16 lg:py-24 bg-surface-muted">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Product Categories List */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                {t.categories.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 mt-2">
                {t.categories.title}
              </h2>
            </div>

            {/* Interactive Hall Filter Pills */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by Hall">
              {t.categories.hallFilters.map((hall) => (
                <button
                  key={hall.key}
                  type="button"
                  onClick={() => setSelectedHallKey(hall.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedHallKey === hall.key
                      ? "bg-brand-gold text-white"
                      : "bg-white text-ink-900 border border-ink-200 hover:border-brand-gold"
                  }`}
                >
                  {hall.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCategories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl bg-white border border-ink-200 p-6 flex flex-col justify-between hover:border-brand-gold hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="rounded-full bg-brand-tint px-3 py-1 text-brand-gold">
                      {cat.hallLabel}
                    </span>
                    <span className="text-ink-400">
                      {cat.exhibitorsCount} {t.categories.exhibitorsSuffix}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-ink-900 mt-4 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-brand-gold shrink-0" />
                    <span>{cat.name}</span>
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-ink-400 leading-relaxed">
                    {cat.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Showcase Grid (4 Cards) */}
        <div id="tech-showcase">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                {t.categories.techKicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 mt-2">
                {t.categories.techTitle}
              </h2>
            </div>
            <p className="text-sm text-ink-400 max-w-md">
              {t.categories.techSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.categories.techItems.map((card) => (
              <article
                key={card.id}
                className="group rounded-3xl bg-white border border-ink-200 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <div>
                  {/* CSS Gradient Artwork Block */}
                  <div
                    className={`relative h-44 bg-gradient-to-br ${card.gradientClass} p-5 flex flex-col justify-between overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-expo-grid opacity-55" />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-white/15 backdrop-blur-xs px-3 py-1 text-[11px] font-semibold text-white">
                        {card.category}
                      </span>
                      <Sparkles className="h-4 w-4 text-brand-gold" />
                    </div>
                    <p className="relative z-10 text-xs font-medium text-ink-200">
                      {card.hallTag}
                    </p>
                  </div>

                  <div className="p-6">
                    <h3 className="text-base font-bold text-ink-900 group-hover:text-brand-gold transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-ink-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTech(card)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-900 hover:text-brand-gold transition-colors cursor-pointer"
                  >
                    {t.categories.viewSpecs}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Spec Preview Modal */}
      {activeTech && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl border border-ink-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                  {activeTech.category} · {activeTech.hallTag}
                </span>
                <h3 className="text-xl font-bold text-ink-900 mt-1">
                  {activeTech.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTech(null)}
                aria-label="Close specs"
                className="rounded-full p-1.5 text-ink-400 hover:bg-ink-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm text-ink-400 leading-relaxed">
              {activeTech.description}
            </p>
            <div className="mt-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-400">
                {t.categories.keyParams}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeTech.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-full bg-brand-tint border border-brand-gold/30 px-3.5 py-1 text-xs font-semibold text-ink-900"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTech(null)}
                className="rounded-full bg-ink-900 px-6 py-2 text-xs font-semibold text-white hover:bg-brand-gold transition-colors cursor-pointer"
              >
                {t.categories.closePreview}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
