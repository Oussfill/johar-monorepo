"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Globe,
  Info,
  Menu,
  X,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Locale } from "@johar/shared";
import { LanguageSwitcher, type LanguageOption } from "@johar/ui";
import { BrandLogo } from "./BrandMarks";
import { ModalIntent } from "./ActionModal";

interface NavbarProps {
  onOpenModal: (intent: ModalIntent, contextTitle?: string) => void;
}

const LANGUAGES: LanguageOption<Locale>[] = [
  { code: "ar", label: "AR" },
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const [infoOpen, setInfoOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Utility Ribbon */}
      <div className="bg-surface-dark-deep text-white text-xs">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-ink-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              {t.nav.organizedBy}{" "}
              <strong className="text-white font-medium">
                {t.brand.organizerName}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setInfoOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-brand-gold hover:text-white transition-colors font-medium cursor-pointer"
              aria-expanded={infoOpen}
            >
              <Info className="h-3.5 w-3.5" />
              <span>{t.nav.showInfoBtn}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  infoOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#footer"
              className="hidden md:inline text-ink-300 hover:text-white transition-colors"
            >
              {t.nav.exhibitorSupport}
            </a>
            <div className="flex items-center gap-1.5 border-s border-white/15 ps-4">
              <Globe className="h-3.5 w-3.5 text-brand-gold" />
              <LanguageSwitcher
                locale={locale}
                options={LANGUAGES}
                onChange={setLocale}
                ariaLabel="Language Switcher"
              />
            </div>
          </div>
        </div>

        {/* Expandable Show Info Drawer */}
        {infoOpen && (
          <div className="border-t border-white/10 bg-surface-dark-top">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <Calendar className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {t.nav.upcomingDatesLabel}
                  </p>
                  <p className="text-ink-300">
                    {t.nav.upcomingDatesValue}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {t.nav.openingHoursLabel}
                  </p>
                  <p className="text-ink-300">
                    {t.nav.openingHoursValue}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {t.nav.venueLabel}
                  </p>
                  <p className="text-ink-300">{t.nav.venueValue}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Sticky Navigation */}
      <div className="border-b border-ink-200 bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#hero" className="shrink-0">
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-1"
            aria-label="Primary Navigation"
            onMouseLeave={() => setActiveDropdown(null)}
          >
            {t.nav.items.map((item) => {
              const isOpen = activeDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.id)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDropdown(isOpen ? null : item.id)
                    }
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors cursor-pointer ${
                      isOpen
                        ? "text-brand-gold bg-brand-tint"
                        : "text-ink-900 hover:text-brand-gold"
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute start-0 top-full pt-2 z-50">
                      <div
                        className={`rounded-2xl bg-white border border-ink-200 shadow-xl p-6 grid gap-6 ${
                          item.columns.length > 1
                            ? "w-[540px] grid-cols-2"
                            : "w-[300px] grid-cols-1"
                        }`}
                      >
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-3 pb-2 border-b border-ink-100">
                              {col.heading}
                            </p>
                            <ul className="space-y-2.5">
                              {col.links.map((link) => (
                                <li key={link.label}>
                                  <a
                                    href={link.href}
                                    onClick={() => setActiveDropdown(null)}
                                    className="group block rounded-lg p-2 -mx-2 hover:bg-brand-tint transition-colors"
                                  >
                                    <div className="flex items-center justify-between text-sm font-semibold text-ink-900 group-hover:text-brand-gold">
                                      <span>{link.label}</span>
                                      <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180" />
                                    </div>
                                    {link.description && (
                                      <p className="text-xs text-ink-400 mt-0.5 leading-snug">
                                        {link.description}
                                      </p>
                                    )}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Dual Header CTAs */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal("exhibitor")}
              className="rounded-full border-2 border-ink-900 px-5 py-2 text-sm font-semibold text-ink-900 hover:bg-ink-900 hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.bookStand}
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("visitor")}
              className="rounded-full border-2 border-brand-gold bg-brand-gold px-5 py-2 text-sm font-semibold text-white hover:bg-brand-gold-dark hover:border-brand-gold-dark transition-colors cursor-pointer"
            >
              {t.nav.registerVisit}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden rounded-lg p-2 text-ink-900 hover:bg-ink-100"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-b border-ink-200 bg-white max-h-[80vh] overflow-y-auto">
          <div className="mx-auto max-w-[1320px] px-4 py-4 space-y-2">
            {t.nav.items.map((item) => {
              const expanded = mobileExpanded === item.id;
              return (
                <div key={item.id} className="border-b border-ink-100 pb-2">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(expanded ? null : item.id)
                    }
                    className="w-full flex items-center justify-between py-2.5 text-start text-base font-semibold text-ink-900"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-brand-gold transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="ps-3 pb-2 space-y-3">
                      {item.columns.map((col) => (
                        <div key={col.heading}>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-1">
                            {col.heading}
                          </p>
                          <ul className="space-y-1.5">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <a
                                  href={link.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-1 text-sm text-ink-600 hover:text-brand-gold"
                                >
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("exhibitor");
                }}
                className="w-full rounded-full border-2 border-ink-900 px-5 py-2.5 text-sm font-semibold text-ink-900"
              >
                {t.nav.bookStand}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("visitor");
                }}
                className="w-full rounded-full bg-brand-gold px-5 py-2.5 text-sm font-semibold text-white"
              >
                {t.nav.registerVisit}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
