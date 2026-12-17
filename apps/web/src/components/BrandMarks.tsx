"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  const { t, locale } = useLanguage();
  const strokeColor = dark ? "var(--ink-50)" : "var(--ink-900)";
  const accentColor = "var(--brand-gold)";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="8"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <polygon
          points="20,7 31,15 31,25 20,33 9,25 9,15"
          stroke={accentColor}
          strokeWidth="2"
          fill="none"
        />
        <polygon
          points="20,13 26,20 20,27 14,20"
          fill={accentColor}
        />
      </svg>
      <div className="flex flex-col leading-tight">
        <span
          className={`text-lg font-bold tracking-wide ${
            locale === "ar" ? "" : "uppercase tracking-wider"
          } ${dark ? "text-white" : "text-ink-900"}`}
        >
          {t.brand.name}
        </span>
        <span
          className={`text-[10px] font-medium text-brand-gold ${
            locale === "ar" ? "" : "tracking-[0.18em] uppercase"
          }`}
        >
          {t.brand.subtitle}
        </span>
      </div>
    </div>
  );
}

export function OrganizerLogo() {
  const { t, locale } = useLanguage();

  return (
    <div className="inline-flex items-center gap-2.5 text-white/90">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M14 2L26 24H2L14 2Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M14 10L20 21H8L14 10Z" fill="var(--brand-gold)" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`text-xs font-semibold ${
            locale === "ar" ? "" : "tracking-widest uppercase"
          }`}
        >
          {t.brand.organizerName}
        </span>
        <span
          className={`text-[10px] text-ink-300 mt-0.5 ${
            locale === "ar" ? "" : "tracking-wider uppercase"
          }`}
        >
          {t.brand.organizerSub}
        </span>
      </div>
    </div>
  );
}

export const SUPPORTER_SVGS = [
  (
    <svg key="1" viewBox="0 0 160 44" className="h-9 w-auto" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="14" stroke="currentColor" strokeWidth="2" />
      <path d="M12 22H32M22 8V36" stroke="currentColor" strokeWidth="1.5" />
      <rect x="46" y="13" width="84" height="5" rx="2" fill="currentColor" />
      <rect x="46" y="23" width="56" height="4" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  (
    <svg key="2" viewBox="0 0 160 44" className="h-9 w-auto" fill="none" aria-hidden="true">
      <polygon points="22,7 36,15 36,29 22,37 8,29 8,15" stroke="currentColor" strokeWidth="2" />
      <rect x="17" y="17" width="10" height="10" fill="currentColor" />
      <rect x="46" y="13" width="76" height="5" rx="2" fill="currentColor" />
      <rect x="46" y="23" width="64" height="4" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  (
    <svg key="3" viewBox="0 0 160 44" className="h-9 w-auto" fill="none" aria-hidden="true">
      <rect x="8" y="10" width="28" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M13 22L20 15L27 22L20 29L13 22Z" fill="currentColor" />
      <rect x="46" y="13" width="90" height="5" rx="2" fill="currentColor" />
      <rect x="46" y="23" width="52" height="4" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  (
    <svg key="4" viewBox="0 0 160 44" className="h-9 w-auto" fill="none" aria-hidden="true">
      <path d="M8 32L18 12L26 24L32 16L38 32H8Z" stroke="currentColor" strokeWidth="2" />
      <rect x="46" y="13" width="72" height="5" rx="2" fill="currentColor" />
      <rect x="46" y="23" width="60" height="4" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  (
    <svg key="5" viewBox="0 0 160 44" className="h-9 w-auto" fill="none" aria-hidden="true">
      <rect x="10" y="10" width="12" height="12" fill="currentColor" />
      <rect x="24" y="22" width="12" height="12" stroke="currentColor" strokeWidth="2" />
      <rect x="46" y="13" width="80" height="5" rx="2" fill="currentColor" />
      <rect x="46" y="23" width="48" height="4" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  (
    <svg key="6" viewBox="0 0 160 44" className="h-9 w-auto" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="13" stroke="currentColor" strokeWidth="2" strokeDasharray="6 3" />
      <circle cx="22" cy="22" r="5" fill="currentColor" />
      <rect x="46" y="13" width="78" height="5" rx="2" fill="currentColor" />
      <rect x="46" y="23" width="58" height="4" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
];
