"use client";

import React from "react";
import { ArrowRight, Calendar, Check, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { ModalIntent } from "./ActionModal";

interface UpcomingEditionsProps {
  onOpenModal: (intent: ModalIntent, contextTitle?: string) => void;
}

export function UpcomingEditions({ onOpenModal }: UpcomingEditionsProps) {
  const { t } = useLanguage();

  return (
    <section id="editions" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C4975B]">
            {t.editions.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#232323] mt-2">
            {t.editions.title}
          </h2>
          <p className="mt-3 text-neutral-600 text-base">
            {t.editions.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {t.editions.items.map((edition) => {
            const isGold = edition.accentStyle === "gold";
            return (
              <article
                key={edition.id}
                className="group flex flex-col rounded-3xl border border-neutral-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-shadow duration-300"
              >
                {/* CSS Gradient + Geometric Placeholder Banner */}
                <div
                  className={`relative h-52 p-7 flex flex-col justify-between overflow-hidden ${
                    isGold
                      ? "bg-gradient-to-br from-[#232323] via-[#3a2f22] to-[#C4975B]"
                      : "bg-gradient-to-br from-[#0f0f0f] via-[#232323] to-[#4d4d4d]"
                  }`}
                >
                  <div className="absolute inset-0 bg-expo-grid opacity-60" />
                  <svg
                    className="absolute -end-8 -bottom-8 w-48 h-48 text-white/10 pointer-events-none"
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="15"
                      y="15"
                      width="90"
                      height="90"
                      rx="16"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="28"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]">
                      {edition.season}
                    </span>
                    <span className="rounded-full bg-white/15 backdrop-blur-xs border border-white/25 px-3 py-1 text-[11px] font-semibold text-white">
                      {edition.badge}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white">
                      {edition.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-200">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#C4975B]" />
                        {edition.dates}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#C4975B]" />
                        {edition.venue}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {edition.description}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {edition.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 rounded-xl bg-[#F9F9F9] px-3 py-2 text-xs font-medium text-[#232323]"
                        >
                          <Check className="h-3.5 w-3.5 text-[#C4975B] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal(
                          isGold ? "visitor" : "exhibitor",
                          edition.title
                        )
                      }
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                        isGold
                          ? "bg-[#C4975B] text-white hover:bg-[#a67c44]"
                          : "bg-[#232323] text-white hover:bg-[#C4975B]"
                      }`}
                    >
                      {edition.ctaLabel}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </button>
                    <a
                      href="#categories"
                      className="text-xs font-semibold text-neutral-500 hover:text-[#C4975B] transition-colors"
                    >
                      {t.editions.viewHallAllocation}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
