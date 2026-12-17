"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

type NewsletterRole = "BUYER" | "EXHIBITOR" | "MEDIA";

export function NewsletterBanner() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<NewsletterRole>("BUYER");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationMsg, setConfirmationMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || t.newsletter.networkError);
        return;
      }

      setConfirmationMsg(data.message || `${email} (${role})`);
    } catch {
      setErrorMsg(t.newsletter.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="newsletter"
      className="relative bg-ink-900 text-white py-14 lg:py-20 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          background:
            "radial-gradient(circle at 15% 50%, rgba(196, 151, 91, 0.38) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xs p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
              <Mail className="h-4 w-4" />
              <span>{t.newsletter.kicker}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {t.newsletter.title}
            </h2>
            <p className="text-sm text-ink-300 leading-relaxed max-w-xl">
              {t.newsletter.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6">
            {confirmationMsg ? (
              <div className="rounded-2xl bg-brand-gold/15 border border-brand-gold/40 p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-8 w-8 text-brand-gold shrink-0" />
                  <div>
                    <p className="font-bold text-white">
                      {t.newsletter.confirmedTitle}
                    </p>
                    <p className="text-xs text-ink-200 mt-1">
                      {confirmationMsg}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmationMsg(null);
                    setEmail("");
                  }}
                  className="text-xs font-semibold text-brand-gold hover:text-white underline cursor-pointer shrink-0"
                >
                  {t.newsletter.updateBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-ink-300 me-1">
                    {t.newsletter.rolePrompt}
                  </span>
                  {t.newsletter.roles.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setRole(option.value)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        role === option.value
                          ? "bg-brand-gold text-white"
                          : "bg-white/10 text-ink-300 hover:bg-white/20"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl bg-danger-deep/60 border border-danger-light/40 px-4 py-2 text-xs text-danger-border"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.newsletter.placeholder}
                    aria-label={t.newsletter.placeholder}
                    className="flex-1 rounded-full bg-white px-5 py-3.5 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-7 py-3.5 text-sm font-semibold text-white hover:bg-brand-gold-dark transition-colors shrink-0 disabled:opacity-70 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {t.newsletter.savingBtn}
                      </>
                    ) : (
                      <>
                        {t.newsletter.submitBtn}
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                      </>
                    )}
                  </button>
                </div>
                <p className="text-[11px] text-ink-300">
                  {t.newsletter.privacyNote}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
