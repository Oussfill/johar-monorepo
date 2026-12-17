"use client";

import React from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  Compass,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { ModalIntent } from "./ActionModal";

interface HeroSectionProps {
  onOpenModal: (intent: ModalIntent, contextTitle?: string) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-surface-dark-hero text-white min-h-[38rem] flex items-center"
    >
      {/* Pure CSS Architectural Gradient & Grid Backdrop */}
      <div className="absolute inset-0 bg-expo-grid opacity-80" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 78% 28%, rgba(196, 151, 91, 0.28) 0%, rgba(196, 151, 91, 0.08) 35%, rgba(17, 17, 17, 0.96) 72%)",
        }}
      />

      {/* Geometric SVG Accent Rings */}
      <svg
        className="hidden lg:block absolute -end-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] text-brand-gold/20 pointer-events-none"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="200"
          cy="200"
          r="136"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <polygon
          points="200,40 340,120 340,280 200,360 60,280 60,120"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Primary Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Event Dates & Location Bar */}
            <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full border border-brand-gold/40 bg-white/5 backdrop-blur-xs px-4 py-2 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-brand-gold">
                <Calendar className="h-4 w-4" />
                {t.hero.dateText}
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span className="inline-flex items-center gap-1.5 text-ink-200">
                <MapPin className="h-4 w-4 text-brand-gold" />
                {t.hero.venueText}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.18] text-white">
              {t.hero.headlinePrefix}
              <span className="text-brand-gold">{t.hero.headlineAccent}</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-300 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Dual Hero Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal("visitor")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold border-2 border-brand-gold px-8 py-3.5 text-base font-semibold text-white hover:bg-brand-gold-dark hover:border-brand-gold-dark transition-colors cursor-pointer"
              >
                {t.hero.ctaVisitor}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal("exhibitor")}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-transparent px-8 py-3.5 text-base font-semibold text-white hover:bg-white hover:text-surface-dark-hero transition-colors cursor-pointer"
              >
                {t.hero.ctaExhibitor}
              </button>
            </div>

            {/* Trust Metadata */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-ink-300">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
                {t.hero.trustFloor}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-brand-gold" />
                {t.hero.trustVisitors}
              </span>
            </div>
          </div>

          {/* Architectural Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-md p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                    {t.hero.snapshotKicker}
                  </p>
                  <h2 className="text-lg font-bold text-white mt-1">
                    {t.hero.snapshotTitle}
                  </h2>
                </div>
                <div className="h-11 w-11 rounded-2xl bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center text-brand-gold">
                  <Compass className="h-5 w-5" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-2xl font-bold text-white">1,450+</p>
                  <p className="text-xs text-ink-300 mt-1">
                    {t.hero.snapExhibitors}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-2xl font-bold text-brand-gold">115+</p>
                  <p className="text-xs text-ink-300 mt-1">
                    {t.hero.snapNations}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-2xl font-bold text-white">30+</p>
                  <p className="text-xs text-ink-300 mt-1">
                    {t.hero.snapKeynotes}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-2xl font-bold text-brand-gold">8</p>
                  <p className="text-xs text-ink-300 mt-1">
                    {t.hero.snapSectors}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-brand-gold/10 border border-brand-gold/30 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-brand-gold shrink-0" />
                  <p className="text-xs text-ink-200 leading-snug">
                    <strong className="text-white block">
                      {t.hero.earlyBirdTitle}
                    </strong>
                    {t.hero.earlyBirdText}
                  </p>
                </div>
                <a
                  href="#editions"
                  className="shrink-0 text-xs font-semibold text-brand-gold hover:text-white underline underline-offset-4"
                >
                  {t.hero.viewDates}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
