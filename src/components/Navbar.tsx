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
import { Locale } from "@/i18n/translations";
import { BrandLogo } from "./BrandMarks";
import { ModalIntent } from "./ActionModal";

interface NavbarProps {
  onOpenModal: (intent: ModalIntent, contextTitle?: string) => void;
}

const LANGUAGES: { code: Locale; label: string }[] = [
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
      <div className="bg-[#0d0d0d] text-white text-xs">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C4975B]" />
              {t.nav.organizedBy}{" "}
              <strong className="text-white font-medium">
                {t.brand.organizerName}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setInfoOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-[#C4975B] hover:text-white transition-colors font-medium cursor-pointer"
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
              className="hidden md:inline text-neutral-300 hover:text-white transition-colors"
            >
              {t.nav.exhibitorSupport}
            </a>
            <div className="flex items-center gap-1.5 border-s border-white/15 ps-4">
              <Globe className="h-3.5 w-3.5 text-[#C4975B]" />
              <div className="flex items-center gap-1" role="group" aria-label="Language Switcher">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLocale(lang.code)}
                    className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                      locale === lang.code
                        ? "bg-[#C4975B] text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Show Info Drawer */}
        {infoOpen && (
          <div className="border-t border-white/10 bg-[#161616]">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <Calendar className="h-4 w-4 text-[#C4975B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {t.nav.upcomingDatesLabel}
                  </p>
                  <p className="text-neutral-400">
                    {t.nav.upcomingDatesValue}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#C4975B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {t.nav.openingHoursLabel}
                  </p>
                  <p className="text-neutral-400">
                    {t.nav.openingHoursValue}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C4975B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {t.nav.venueLabel}
                  </p>
                  <p className="text-neutral-400">{t.nav.venueValue}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Sticky Navigation */}
      <div className="border-b border-neutral-200 bg-white">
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
                        ? "text-[#C4975B] bg-[#FAF6F0]"
                        : "text-[#232323] hover:text-[#C4975B]"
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
                        className={`rounded-2xl bg-white border border-neutral-200 shadow-xl p-6 grid gap-6 ${
                          item.columns.length > 1
                            ? "w-[540px] grid-cols-2"
                            : "w-[300px] grid-cols-1"
                        }`}
                      >
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C4975B] mb-3 pb-2 border-b border-neutral-100">
                              {col.heading}
                            </p>
                            <ul className="space-y-2.5">
                              {col.links.map((link) => (
                                <li key={link.label}>
                                  <a
                                    href={link.href}
                                    onClick={() => setActiveDropdown(null)}
                                    className="group block rounded-lg p-2 -mx-2 hover:bg-[#FAF6F0] transition-colors"
                                  >
                                    <div className="flex items-center justify-between text-sm font-semibold text-[#232323] group-hover:text-[#C4975B]">
                                      <span>{link.label}</span>
                                      <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180" />
                                    </div>
                                    {link.description && (
                                      <p className="text-xs text-neutral-500 mt-0.5 leading-snug">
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
              className="rounded-full border-2 border-[#232323] px-5 py-2 text-sm font-semibold text-[#232323] hover:bg-[#232323] hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.bookStand}
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("visitor")}
              className="rounded-full border-2 border-[#C4975B] bg-[#C4975B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#a67c44] hover:border-[#a67c44] transition-colors cursor-pointer"
            >
              {t.nav.registerVisit}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden rounded-lg p-2 text-[#232323] hover:bg-neutral-100"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-b border-neutral-200 bg-white max-h-[80vh] overflow-y-auto">
          <div className="mx-auto max-w-[1320px] px-4 py-4 space-y-2">
            {t.nav.items.map((item) => {
              const expanded = mobileExpanded === item.id;
              return (
                <div key={item.id} className="border-b border-neutral-100 pb-2">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(expanded ? null : item.id)
                    }
                    className="w-full flex items-center justify-between py-2.5 text-start text-base font-semibold text-[#232323]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#C4975B] transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="ps-3 pb-2 space-y-3">
                      {item.columns.map((col) => (
                        <div key={col.heading}>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#C4975B] mb-1">
                            {col.heading}
                          </p>
                          <ul className="space-y-1.5">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <a
                                  href={link.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-1 text-sm text-neutral-700 hover:text-[#C4975B]"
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
                className="w-full rounded-full border-2 border-[#232323] px-5 py-2.5 text-sm font-semibold text-[#232323]"
              >
                {t.nav.bookStand}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("visitor");
                }}
                className="w-full rounded-full bg-[#C4975B] px-5 py-2.5 text-sm font-semibold text-white"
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
