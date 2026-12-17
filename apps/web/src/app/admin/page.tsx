"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Download,
  Loader2,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  Shield,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandMarks";
import { useLanguage } from "@/i18n/LanguageContext";
import { LanguageSwitcher, type LanguageOption } from "@johar/ui";
import type { Locale } from "@johar/shared";

const ADMIN_LANGUAGES: LanguageOption<Locale>[] = [
  { code: "ar", label: "AR" },
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

interface RegistrationRecord {
  id: string;
  type: "VISITOR" | "EXHIBITOR";
  edition: "SPRING_2027" | "AUTUMN_2027";
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  country: string;
  sector: string;
  boothSize: string | null;
  status: string;
  createdAt: string;
}

interface AdminStatsResponse {
  counts: {
    totalVisitors: number;
    totalExhibitors: number;
    totalSubscribers: number;
    totalRegistrations: number;
  };
  registrations: RegistrationRecord[];
}

const SESSION_STORAGE_KEY = "gte_admin_secret";

function escapeCsvCell(value: string | null | undefined): string {
  const str = value ?? "";
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function AdminDashboardPage() {
  const { locale, setLocale } = useLanguage();
  const [secretInput, setSecretInput] = useState("");
  const [activeSecret, setActiveSecret] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);

  const [typeFilter, setTypeFilter] = useState<"ALL" | "VISITOR" | "EXHIBITOR">(
    "ALL"
  );
  const [editionFilter, setEditionFilter] = useState<
    "ALL" | "SPRING_2027" | "AUTUMN_2027"
  >("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchDashboardData = useCallback(async (secret: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const response = await fetch("/api/admin/stats?limit=100", {
        headers: {
          "x-admin-secret": secret,
        },
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          sessionStorage.removeItem(SESSION_STORAGE_KEY);
          setActiveSecret(null);
          setStats(null);
        }
        setAuthError(data.error || "Invalid admin secret.");
        return false;
      }

      sessionStorage.setItem(SESSION_STORAGE_KEY, secret);
      setActiveSecret(secret);
      setStats(data as AdminStatsResponse);
      return true;
    } catch {
      setAuthError("Unable to reach the admin API.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!saved) return;

    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/admin/stats?limit=100", {
          headers: { "x-admin-secret": saved },
          cache: "no-store",
        });
        if (cancelled) return;
        const data = await response.json();
        if (!response.ok) {
          sessionStorage.removeItem(SESSION_STORAGE_KEY);
          return;
        }
        setActiveSecret(saved);
        setStats(data as AdminStatsResponse);
      } catch {
        // Ignore silent restore failure; user can re-authenticate manually
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!secretInput.trim()) return;
    await fetchDashboardData(secretInput.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    setActiveSecret(null);
    setStats(null);
    setSecretInput("");
    setAuthError(null);
  };

  const filteredRegistrations = useMemo(() => {
    if (!stats) return [];
    const q = searchQuery.trim().toLowerCase();
    return stats.registrations.filter((row) => {
      if (typeFilter !== "ALL" && row.type !== typeFilter) return false;
      if (editionFilter !== "ALL" && row.edition !== editionFilter) return false;
      if (!q) return true;
      return (
        row.fullName.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.companyName.toLowerCase().includes(q) ||
        row.country.toLowerCase().includes(q) ||
        row.sector.toLowerCase().includes(q)
      );
    });
  }, [stats, typeFilter, editionFilter, searchQuery]);

  const handleExportCsv = () => {
    const headers = [
      "Reference ID",
      "Type",
      "Edition",
      "Full Name",
      "Email",
      "Phone",
      "Company",
      "Country",
      "Sector",
      "Booth Size",
      "Status",
      "Created At",
    ];
    const rows = filteredRegistrations.map((r) => [
      r.id,
      r.type,
      r.edition,
      r.fullName,
      r.email,
      r.phone,
      r.companyName,
      r.country,
      r.sector,
      r.boothSize ?? "",
      r.status,
      new Date(r.createdAt).toISOString(),
    ]);

    const csvContent = [headers, ...rows]
      .map((line) => line.map(escapeCsvCell).join(","))
      .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `global-trade-expo-registrations-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted text-ink-900">
      {/* Top Admin Header */}
      <header className="bg-ink-800 text-white border-b border-white/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:opacity-90 transition-opacity">
              <BrandLogo dark />
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-gold">
              <Shield className="h-3 w-3" />
              Internal Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 border-e border-white/15 pe-3">
              <LanguageSwitcher
                locale={locale}
                options={ADMIN_LANGUAGES}
                onChange={setLocale}
                ariaLabel="Language Switcher"
              />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-ink-200 hover:border-brand-gold hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              {locale === "ar"
                ? "العودة للموقع"
                : locale === "fr"
                ? "Retour au site"
                : "Back to Expo Site"}
            </Link>
            {activeSecret && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-danger-strong transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Lock
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-[1320px] w-full px-4 sm:px-6 lg:px-8 py-10">
        {!activeSecret || !stats ? (
          /* Password Gate */
          <div className="max-w-md mx-auto mt-10 rounded-3xl bg-white border border-ink-200 shadow-lg overflow-hidden">
            <div className="bg-ink-900 px-7 py-6 text-white">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gold/20 text-brand-gold mb-3">
                <Lock className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold">Exhibition Admin Console</h1>
              <p className="text-xs text-ink-300 mt-1">
                Enter your configured ADMIN_SECRET to view registration KPIs and
                export delegate rosters.
              </p>
            </div>

            <form onSubmit={handleLogin} className="p-7 space-y-4">
              {authError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-danger-border bg-danger-soft px-3.5 py-2.5 text-xs text-danger-ink"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-secret-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-400 mb-1.5"
                >
                  Admin Access Secret
                </label>
                <input
                  id="admin-secret-input"
                  type="password"
                  required
                  value={secretInput}
                  onChange={(e) => setSecretInput(e.target.value)}
                  placeholder="Enter ADMIN_SECRET"
                  className="w-full rounded-xl border border-ink-300 px-4 py-2.5 text-sm text-ink-900 focus:border-brand-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-white hover:bg-brand-gold-dark transition-colors disabled:opacity-70 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Unlock Dashboard"
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                  Live Operations Overview
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 mt-1">
                  Registrations &amp; Exhibitor Pipeline
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => fetchDashboardData(activeSecret)}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-300 bg-white px-4 py-2 text-xs font-semibold text-ink-900 hover:border-brand-gold transition-colors cursor-pointer"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredRegistrations.length === 0}
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-gold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV ({filteredRegistrations.length})
                </button>
              </div>
            </div>

            {/* KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-white border border-ink-200 p-6 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-400">
                    Total Visitors
                  </p>
                  <p className="text-3xl font-bold text-ink-900 mt-2">
                    {stats.counts.totalVisitors.toLocaleString("en-US")}
                  </p>
                  <p className="text-xs text-ink-400 mt-1">
                    Accredited buyer registrations
                  </p>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-brand-tint text-brand-gold flex items-center justify-center">
                  <Users className="h-6 w-6" />
                </div>
              </div>

              <div className="rounded-3xl bg-ink-900 text-white border border-ink-700 p-6 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                    Stand Bookings
                  </p>
                  <p className="text-3xl font-bold text-white mt-2">
                    {stats.counts.totalExhibitors.toLocaleString("en-US")}
                  </p>
                  <p className="text-xs text-ink-300 mt-1">
                    Exhibitor booth reservations
                  </p>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-white/10 text-brand-gold flex items-center justify-center">
                  <Building2 className="h-6 w-6" />
                </div>
              </div>

              <div className="rounded-3xl bg-white border border-ink-200 p-6 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-400">
                    Newsletter Subscribers
                  </p>
                  <p className="text-3xl font-bold text-ink-900 mt-2">
                    {stats.counts.totalSubscribers.toLocaleString("en-US")}
                  </p>
                  <p className="text-xs text-ink-400 mt-1">
                    Trade intelligence dispatch list
                  </p>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-brand-tint text-brand-gold flex items-center justify-center">
                  <Mail className="h-6 w-6" />
                </div>
              </div>
            </div>

            {/* Filter Bar & Table */}
            <div className="rounded-3xl bg-white border border-ink-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-ink-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(["ALL", "VISITOR", "EXHIBITOR"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTypeFilter(t)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        typeFilter === t
                          ? "bg-brand-gold text-white"
                          : "bg-surface-muted text-ink-900 hover:bg-ink-200"
                      }`}
                    >
                      {t === "ALL"
                        ? "All Types"
                        : t === "VISITOR"
                        ? "Visitors"
                        : "Exhibitors"}
                    </button>
                  ))}

                  <select
                    aria-label="Filter by Edition"
                    value={editionFilter}
                    onChange={(e) =>
                      setEditionFilter(
                        e.target.value as "ALL" | "SPRING_2027" | "AUTUMN_2027"
                      )
                    }
                    className="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-semibold text-ink-900 focus:border-brand-gold focus:outline-none"
                  >
                    <option value="ALL">All Editions</option>
                    <option value="SPRING_2027">Spring 2027</option>
                    <option value="AUTUMN_2027">Autumn 2027</option>
                  </select>
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="h-4 w-4 text-ink-300 absolute start-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, company, country..."
                    className="w-full rounded-full border border-ink-200 ps-10 pe-4 py-2 text-xs text-ink-900 focus:border-brand-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse">
                  <thead>
                    <tr className="bg-surface-muted border-b border-ink-200 text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      <th className="py-3.5 px-5">Participant</th>
                      <th className="py-3.5 px-4">Type</th>
                      <th className="py-3.5 px-4">Edition</th>
                      <th className="py-3.5 px-4">Company &amp; Country</th>
                      <th className="py-3.5 px-4">Sector / Booth</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-5">Registered</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100 text-sm">
                    {filteredRegistrations.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-12 text-center text-sm text-ink-400"
                        >
                          No registrations match the current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredRegistrations.map((reg) => (
                        <tr
                          key={reg.id}
                          className="hover:bg-brand-tint/50 transition-colors"
                        >
                          <td className="py-4 px-5">
                            <p className="font-semibold text-ink-900">
                              {reg.fullName}
                            </p>
                            <p className="text-xs text-ink-400">
                              {reg.email}
                            </p>
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                reg.type === "EXHIBITOR"
                                  ? "bg-ink-900 text-white"
                                  : "bg-brand-tint text-brand-gold border border-brand-gold/30"
                              }`}
                            >
                              {reg.type}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-xs font-medium text-ink-600 whitespace-nowrap">
                            {reg.edition === "SPRING_2027"
                              ? "Spring 2027"
                              : "Autumn 2027"}
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-medium text-ink-900">
                              {reg.companyName}
                            </p>
                            <p className="text-xs text-ink-400">
                              {reg.country} · {reg.phone}
                            </p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="text-xs font-medium text-ink-900">
                              {reg.sector}
                            </p>
                            {reg.boothSize && (
                              <p className="text-[11px] font-semibold text-brand-gold">
                                {reg.boothSize}
                              </p>
                            )}
                          </td>
                          <td className="py-4 px-4">
                            <span className="inline-flex rounded-full bg-ink-100 px-2.5 py-0.5 text-[11px] font-semibold text-ink-600">
                              {reg.status}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-xs text-ink-400 whitespace-nowrap">
                            {new Date(reg.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
