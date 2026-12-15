"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SUPPORTER_SVGS } from "./BrandMarks";

export function SupportersStrip() {
  const { t } = useLanguage();

  return (
    <section className="py-12 bg-white border-t border-neutral-200">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-neutral-500 mb-8">
          {t.supporters.title}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
          {t.supporters.names.map((name, idx) => (
            <div
              key={name}
              title={name}
              aria-label={name}
              className="flex flex-col items-center gap-2 text-neutral-500 hover:text-[#232323] transition-colors"
            >
              {SUPPORTER_SVGS[idx % SUPPORTER_SVGS.length]}
              <span className="text-[11px] font-medium text-neutral-500 text-center">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
