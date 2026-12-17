"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import type { Locale } from "@johar/shared";
import { Button, Input, LanguageSwitcher, type LanguageOption } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePlatformAuth } from "./PlatformAuthProvider";

const LANGUAGES: LanguageOption<Locale>[] = [
  { code: "ar", label: "AR" },
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

export function PlatformLogin() {
  const { tp, locale, setLocale } = useLanguage();
  const { signIn } = usePlatformAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError(tp("console.requiredFields"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await signIn(email, password);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (/invalid credentials/i.test(message)) {
        setError(tp("console.loginInvalid"));
      } else {
        setError(message || tp("console.loginInvalid"));
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="theme-dark relative flex min-h-screen items-center justify-center overflow-hidden bg-surface-dark px-4 py-10 text-ink-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--brand-gold-accent),transparent_55%)] opacity-[0.08]"
      />
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/8 bg-surface-dark-card shadow-2xl lg:grid-cols-2">
        <aside className="relative hidden flex-col justify-between border-e border-white/8 bg-surface-dark-deep p-10 lg:flex">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpeg"
                alt="JOHAR"
                width={44}
                height={44}
                priority
                className="h-11 w-11 shrink-0 rounded-2xl object-cover"
              />
              <div>
                <p className="text-lg font-bold tracking-[0.28em] text-brand-gold-accent">
                  JOHAR
                </p>
                <p className="text-[11px] text-ink-400">
                  {tp("console.loginKicker")}
                </p>
              </div>
            </div>
            <h1 className="mt-12 text-3xl font-bold leading-snug text-white">
              {tp("console.loginWelcomeTitle")}
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">
              {tp("console.loginWelcomeDesc")}
            </p>
          </div>
          <div className="space-y-2 text-xs text-ink-400">
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-accent" />
              {tp("console.loginSecureNote")}
            </p>
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-accent" />
              {tp("console.settingsSessionNote")}
            </p>
          </div>
        </aside>

        <div className="p-6 sm:p-10">
          <div className="mb-8 flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-ink-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              {tp("console.loginBackToSite", "Back to site")}
            </Link>
            <LanguageSwitcher
              locale={locale}
              options={LANGUAGES}
              onChange={setLocale}
              tone="dark"
            />
          </div>

          <div className="mb-7 lg:hidden">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpeg"
                alt="JOHAR"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-xl object-cover"
              />
              <span className="text-lg font-bold tracking-[0.25em] text-brand-gold-accent">
                JOHAR
              </span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-white">{tp("login.title")}</h1>
          <p className="mt-1.5 text-sm text-ink-300">
            {tp("login.subtitle")}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <label
                htmlFor="platform-email"
                className="mb-1.5 block text-xs font-semibold text-ink-200"
              >
                {tp("login.email")}
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <Input
                  id="platform-email"
                  type="email"
                  tone="dark"
                  dir="ltr"
                  autoComplete="email"
                  placeholder={tp("console.loginEmailPlaceholder")}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="ps-10"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="platform-password"
                className="mb-1.5 block text-xs font-semibold text-ink-200"
              >
                {tp("login.password")}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <Input
                  id="platform-password"
                  type={showPassword ? "text" : "password"}
                  tone="dark"
                  dir="ltr"
                  autoComplete="current-password"
                  placeholder={tp("console.loginPasswordPlaceholder")}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="px-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={
                    showPassword
                      ? tp("login.hidePassword")
                      : tp("login.showPassword")
                  }
                  className="absolute end-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-ink-400 transition-colors hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger-light"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="accent"
              size="md"
              disabled={busy}
              className="w-full"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {tp("console.loginSigningIn")}
                </>
              ) : (
                tp("login.submit")
              )}
            </Button>
          </form>

          <p className="mt-5 text-center text-[11px] text-ink-400">
            {tp("console.loginSecureNote")}
          </p>
        </div>
      </div>
    </div>
  );
}
