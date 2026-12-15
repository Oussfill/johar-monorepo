"use client";

import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  Calendar,
  MapPin,
  ArrowRight,
  Loader2,
  AlertCircle,
  Ticket,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export type ModalIntent = "visitor" | "exhibitor" | "program" | null;

interface ActionModalProps {
  intent: ModalIntent;
  contextTitle?: string;
  onClose: () => void;
}

export function ActionModal({
  intent,
  contextTitle,
  onClose,
}: ActionModalProps) {
  const { t } = useLanguage();

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [sectorIndex, setSectorIndex] = useState(0);
  const [edition, setEdition] = useState<"AUTUMN_2027" | "SPRING_2027">(
    "AUTUMN_2027"
  );
  const [boothIndex, setBoothIndex] = useState(1);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  if (!intent) return null;

  const isExhibitor = intent === "exhibitor";
  const selectedSector =
    t.categories.items[sectorIndex]?.name ?? t.categories.items[0].name;
  const selectedBoothSize =
    t.modal.boothSizes[boothIndex] ?? t.modal.boothSizes[1];

  const headingMap = {
    visitor: t.modal.visitorHeading,
    exhibitor: t.modal.exhibitorHeading,
    program: contextTitle || t.sideEvents.reserveSeat,
  };

  const subtitleMap = {
    visitor: t.modal.visitorSubtitle,
    exhibitor: t.modal.exhibitorSubtitle,
    program: t.modal.programSubtitle,
  };

  const editionLabel =
    edition === "SPRING_2027" ? t.modal.springOption : t.modal.autumnOption;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: isExhibitor ? "EXHIBITOR" : "VISITOR",
          edition,
          fullName,
          email,
          phone,
          companyName,
          country,
          sector: selectedSector,
          boothSize: isExhibitor ? selectedBoothSize : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || t.modal.networkError);
        return;
      }

      setReferenceId(data.referenceId);
    } catch {
      setErrorMsg(t.modal.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setReferenceId(null);
    setErrorMsg(null);
    setFullName("");
    setCompanyName("");
    setEmail("");
    setPhone("");
    setCountry("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-neutral-200 overflow-hidden my-auto">
        <div className="bg-[#181818] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#C4975B]">
              {t.brand.subtitle}
            </span>
            <h3 id="modal-title" className="text-xl font-bold mt-1">
              {headingMap[intent]}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {referenceId ? (
            <div className="py-5 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF6F0] text-[#C4975B]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold text-[#232323]">
                {isExhibitor
                  ? t.modal.successExhibitor
                  : t.modal.successVisitor}
              </h4>
              <p className="mt-2 text-sm text-neutral-600 max-w-md mx-auto">
                <span className="font-semibold">{fullName}</span> ({companyName})
                — <span className="font-semibold">{editionLabel}</span>
              </p>

              <div className="mt-5 mx-auto max-w-sm rounded-2xl border border-[#C4975B]/40 bg-[#FAF6F0] p-4 text-start">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#C4975B]">
                    <Ticket className="h-3.5 w-3.5" />
                    {t.modal.ticketLabel}
                  </span>
                  <span className="font-semibold text-[#232323]">
                    {isExhibitor
                      ? t.modal.roleExhibitor
                      : t.modal.roleVisitor}
                  </span>
                </div>
                <p
                  dir="ltr"
                  className="mt-1.5 font-mono text-sm font-bold text-[#232323] break-all"
                >
                  {referenceId}
                </p>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#232323] px-7 py-2.5 text-sm font-medium text-white hover:bg-[#C4975B] transition-colors cursor-pointer"
              >
                {t.modal.returnBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-neutral-600">{subtitleMap[intent]}</p>

              <div className="flex flex-wrap gap-3 text-xs text-neutral-600 bg-[#F9F9F9] rounded-xl p-3 border border-neutral-200">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#C4975B]" />
                  {editionLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C4975B]" />
                  {t.modal.venueName}
                </span>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modal.fullNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modal.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modal.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 014 8820"
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modal.companyLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Meridian Co."
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modal.countryLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="UAE / France / Germany"
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modal.sectorLabel}
                  </label>
                  <select
                    value={sectorIndex}
                    onChange={(e) => setSectorIndex(Number(e.target.value))}
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                  >
                    {t.categories.items.map((cat, idx) => (
                      <option key={cat.id} value={idx}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                className={`grid gap-3.5 ${
                  isExhibitor ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modal.editionLabel}
                  </label>
                  <select
                    value={edition}
                    onChange={(e) =>
                      setEdition(
                        e.target.value as "AUTUMN_2027" | "SPRING_2027"
                      )
                    }
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                  >
                    <option value="AUTUMN_2027">{t.modal.autumnOption}</option>
                    <option value="SPRING_2027">{t.modal.springOption}</option>
                  </select>
                </div>

                {isExhibitor && (
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      {t.modal.boothSizeLabel}
                    </label>
                    <select
                      value={boothIndex}
                      onChange={(e) => setBoothIndex(Number(e.target.value))}
                      className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-sm text-[#232323] focus:border-[#C4975B] focus:outline-none"
                    >
                      {t.modal.boothSizes.map((size, idx) => (
                        <option key={size} value={idx}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={resetAndClose}
                  className="rounded-full px-5 py-2.5 text-sm font-medium text-neutral-600 hover:bg-neutral-100 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {t.modal.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C4975B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#a67c44] transition-colors disabled:opacity-70 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t.modal.submittingBtn}
                    </>
                  ) : (
                    <>
                      {t.modal.submitBtn}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
