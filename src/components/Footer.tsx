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
    <footer id="footer" className="bg-[#0e0e0e] text-neutral-300 mt-auto">
      {/* Pre-Footer Support Bar */}
      <div className="bg-[#181818] border-t border-white/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C4975B]">
              {t.footer.conciergeKicker}
            </p>
            <p className="text-sm text-white mt-0.5">
              {t.footer.conciergeSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
            <a
              href="tel:+15550192834"
              dir="ltr"
              className="inline-flex items-center gap-2 text-neutral-200 hover:text-[#C4975B] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#C4975B]" />
              <span>+1 (555) 019-2834</span>
            </a>
            <a
              href="mailto:desk@jawharexpo.example"
              dir="ltr"
              className="inline-flex items-center gap-2 text-neutral-200 hover:text-[#C4975B] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#C4975B]" />
              <span>desk@jawharexpo.example</span>
            </a>
            <a
              href="#newsletter"
              className="inline-flex items-center gap-2 text-neutral-200 hover:text-[#C4975B] transition-colors"
            >
              <MessageSquare className="h-4 w-4 text-[#C4975B]" />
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
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
            <div className="pt-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 mb-2">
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-300 hover:border-[#C4975B] hover:bg-[#C4975B] hover:text-white transition-colors"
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
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#C4975B] mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-neutral-300 hover:text-white hover:underline underline-offset-4 transition-colors"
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
      <div className="border-t border-white/10 bg-[#080808]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#footer" className="hover:text-neutral-300">
              {t.footer.privacy}
            </a>
            <a href="#footer" className="hover:text-neutral-300">
              {t.footer.terms}
            </a>
            <a href="#footer" className="hover:text-neutral-300">
              {t.footer.accessibility}
            </a>
            <a href="#footer" className="hover:text-neutral-300">
              {t.footer.conduct}
            </a>
            <Link href="/admin" className="hover:text-[#C4975B] text-neutral-400">
              {t.footer.adminPortal}
            </Link>
            <a
              href="#hero"
              aria-label={t.footer.top}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-neutral-300 hover:border-[#C4975B] hover:text-[#C4975B] transition-colors"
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
