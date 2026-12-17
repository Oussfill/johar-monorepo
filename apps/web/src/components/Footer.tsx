"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUp,
  Briefcase,
  Globe,
  Mail,
  MessageSquare,
  Phone,
  Share2,
  Video,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { BrandLogo, OrganizerLogo } from "./BrandMarks";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="footer" className="bg-surface-dark-base text-ink-300 mt-auto">
      {/* Pre-Footer Support Bar */}
      <div className="bg-ink-800 border-t border-white/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              {t.footer.conciergeKicker}
            </p>
            <p className="text-sm text-white mt-0.5">
              {t.footer.conciergeSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
            <a
              href="tel:0657390202"
              dir="ltr"
              className="inline-flex items-center gap-2 text-ink-200 hover:text-brand-gold transition-colors"
            >
              <Phone className="h-4 w-4 text-brand-gold" />
              <span>0657390202</span>
            </a>
            <a
              href="tel:0563668631"
              dir="ltr"
              className="inline-flex items-center gap-2 text-ink-200 hover:text-brand-gold transition-colors"
            >
              <Phone className="h-4 w-4 text-brand-gold" />
              <span>0563668631</span>
            </a>
            <a
              href="mailto:zadmarketapp@gmail.com"
              dir="ltr"
              className="inline-flex items-center gap-2 text-ink-200 hover:text-brand-gold transition-colors"
            >
              <Mail className="h-4 w-4 text-brand-gold" />
              <span>zadmarketapp@gmail.com</span>
            </a>
            <a
              href="#newsletter"
              className="inline-flex items-center gap-2 text-ink-200 hover:text-brand-gold transition-colors"
            >
              <MessageSquare className="h-4 w-4 text-brand-gold" />
              <span>{t.footer.liveDesk}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Organizer Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo dark />
            <p className="text-xs sm:text-sm text-ink-300 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
            <div className="pt-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400 mb-2">
                {t.footer.organizedBy}
              </p>
              <OrganizerLogo />
            </div>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Briefcase, label: "Business Network" },
                { icon: Video, label: "Media Channel" },
                { icon: Globe, label: "Global Portal" },
                { icon: Share2, label: "Share" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#hero"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ink-300 hover:border-brand-gold hover:bg-brand-gold hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Structured Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {t.footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-ink-300 hover:text-white hover:underline underline-offset-4 transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-surface-dark-deeper">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-400">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#footer" className="hover:text-ink-300">
              {t.footer.privacy}
            </a>
            <a href="#footer" className="hover:text-ink-300">
              {t.footer.terms}
            </a>
            <a href="#footer" className="hover:text-ink-300">
              {t.footer.accessibility}
            </a>
            <a href="#footer" className="hover:text-ink-300">
              {t.footer.conduct}
            </a>
            <Link href="/admin" className="hover:text-brand-gold text-ink-300">
              {t.footer.adminPortal}
            </Link>
            <a
              href="#hero"
              aria-label={t.footer.top}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-ink-300 hover:border-brand-gold hover:text-brand-gold transition-colors"
            >
              <span>{t.footer.top}</span>
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
