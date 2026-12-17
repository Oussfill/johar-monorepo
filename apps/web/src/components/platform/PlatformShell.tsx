"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ExternalLink,
  Gem,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import type { Locale } from "@johar/shared";
import { LanguageSwitcher, type LanguageOption } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePlatformAuth } from "./PlatformAuthProvider";
import { PLATFORM_NAV, findPlatformNavEntry } from "./nav";
import { humanizeEnum } from "./ui";
import { cn } from "@johar/ui";

const LANGUAGES: LanguageOption<Locale>[] = [
  { code: "ar", label: "AR" },
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

export function PlatformShell({
  pageId,
  children,
}: {
  pageId: string;
  children: React.ReactNode;
}) {
  const { tp, locale, setLocale, dir } = useLanguage();
  const { user, signOut } = usePlatformAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const activeEntry = findPlatformNavEntry(pageId);
  const pageTitle = activeEntry
    ? tp(activeEntry.labelKey, activeEntry.id)
    : tp("console.notFound");

  const displayName = useMemo(() => {
    if (!user) return "";
    const full = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    return full || user.email;
  }, [user]);

  const initials = useMemo(() => {
    if (!user) return "J";
    const source = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || user.email;
    return source.slice(0, 2).toUpperCase();
  }, [user]);

  const primaryRole = user?.roles?.[0]
    ? humanizeEnum(user.roles[0])
    : tp("console.unknown");

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="theme-dark flex h-screen overflow-hidden bg-surface-dark text-ink-50">
      {mobileOpen && (
        <button
          type="button"
          aria-label={tp("close")}
          onClick={closeMobile}
          className="fixed inset-0 z-40 cursor-default bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex shrink-0 flex-col border-e border-white/8 bg-surface-dark-deep/95 backdrop-blur transition-all duration-300 lg:static lg:translate-x-0",
          collapsed ? "w-16" : "w-64",
          mobileOpen
            ? "translate-x-0"
            : dir === "rtl"
              ? "translate-x-full"
              : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between gap-2 border-b border-white/8 px-4">
          <Link
            href="/platform/dashboard"
            onClick={closeMobile}
            className="flex min-w-0 items-center gap-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-gold-accent/30 bg-brand-gold-accent/15 text-brand-gold-accent">
              <Gem className="h-5 w-5" />
            </span>
            {!collapsed && (
              <span className="min-w-0">
                <span className="block text-sm font-bold tracking-[0.22em] text-brand-gold-accent">
                  JOHAR
                </span>
                <span className="block truncate text-[10px] text-ink-400">
                  {tp("console.shellConsole")}
                </span>
              </span>
            )}
          </Link>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={tp("close")}
              className="rounded-lg p-1.5 text-ink-300 hover:bg-white/5 hover:text-white lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((value) => !value)}
              aria-label={tp("console.shellCollapse")}
              className="hidden rounded-lg p-1.5 text-ink-300 hover:bg-white/5 hover:text-white lg:inline-flex"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-5 w-5" />
              ) : (
                <PanelLeftClose className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <nav className="custom-scrollbar flex-1 overflow-y-auto px-2 py-3">
          {PLATFORM_NAV.map((section, sectionIndex) => {
            const hasActive = section.items.some((item) => item.id === pageId);
            const isOpen =
              collapsed || hasActive || Boolean(expanded[section.id]);

            return (
              <div key={section.id} className="mb-1.5">
                {!collapsed && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({
                        ...prev,
                        [section.id]: !isOpen,
                      }))
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-[11px] font-semibold text-ink-400 transition-colors hover:bg-white/5 hover:text-ink-100"
                  >
                    <span className="truncate text-start">
                      {String(sectionIndex + 1).padStart(2, "0")} —{" "}
                      {tp(section.labelKey, section.id)}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 shrink-0 transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                )}
                {collapsed && <div className="my-2 border-t border-white/5" />}
                {isOpen && (
                  <ul className="space-y-0.5">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const active = item.id === pageId;
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/platform/${item.id}`}
                            onClick={closeMobile}
                            title={collapsed ? tp(item.labelKey, item.id) : undefined}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex items-center gap-2.5 rounded-lg border-s-2 px-2.5 py-2 text-sm transition-colors",
                              collapsed && "justify-center px-2",
                              active
                                ? "border-brand-gold-accent bg-brand-gold-accent/10 font-semibold text-brand-gold-accent"
                                : "border-transparent text-ink-300 hover:bg-white/5 hover:text-white"
                            )}
                          >
                            <Icon className="h-[18px] w-[18px] shrink-0" />
                            {!collapsed && (
                              <span className="truncate">
                                {tp(item.labelKey, item.id)}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {!collapsed && (
          <div className="border-t border-white/8 p-3">
            <Link
              href="/"
              className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-ink-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              <span>{tp("console.shellPublicSite")}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-white/8 bg-surface-dark/85 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-4 md:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={tp("console.shellMenu")}
                className="rounded-lg p-2 text-ink-300 hover:bg-white/5 hover:text-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold-accent sm:block">
                  {tp("console.shellConsole")}
                </p>
                <h2 className="truncate text-sm font-semibold text-white md:text-base">
                  {pageTitle}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <LanguageSwitcher
                locale={locale}
                options={LANGUAGES}
                onChange={setLocale}
                tone="dark"
                className="hidden sm:inline-flex"
              />
              <Link
                href="/"
                className="hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-ink-300 transition-colors hover:border-brand-gold-accent/40 hover:text-white xl:inline-flex"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {tp("console.shellPublicSite")}
              </Link>
              <div className="flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] py-1 pe-3 ps-1">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-brand-gold-accent to-brand-highlight text-xs font-bold text-ink-950">
                  {initials}
                </span>
                <span className="hidden min-w-0 md:block">
                  <span className="block max-w-36 truncate text-xs font-semibold text-white">
                    {displayName}
                  </span>
                  <span className="block text-[10px] text-ink-400" dir="ltr">
                    {primaryRole}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-ink-200 transition-colors hover:border-danger/40 hover:bg-danger/10 hover:text-danger-light"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">{tp("logout")}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1600px] p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
