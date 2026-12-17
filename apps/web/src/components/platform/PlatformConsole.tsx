"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePlatformAuth } from "./PlatformAuthProvider";
import { PlatformShell } from "./PlatformShell";
import { PlatformLogin } from "./PlatformLogin";
import { DashboardPage, KpiPage } from "./pages/DashboardPage";
import { AssetsPage, InventoryPage, JoharIdPage, PassportsPage } from "./pages/AssetsPages";
import { AssayPage, LabsPage } from "./pages/LabsPages";
import { CustodyPage, LogisticsPage, WarehousesPage } from "./pages/LogisticsPages";
import { FinancePage, InvoicesPage, PaymentsPage } from "./pages/FinancePages";
import { MarketplacePage, NegotiationsPage, OffersPage } from "./pages/MarketplacePages";
import { CompliancePage, KycPage, SecurityPage, SettingsPage } from "./pages/CompliancePages";
import { AuditPage, CompaniesPage, CustomersPage, RolesPage, SuppliersPage, UsersPage } from "./pages/DirectoryPages";
import { AlertsPage, HrPage, PendingPage, SupportPage } from "./pages/OpsPages";
import { ExpoPage } from "./pages/ExpoPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";

export function PlatformConsole({ pageId }: { pageId: string }) {
  const { authed, loading } = usePlatformAuth();
  const { tp } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (authed && pageId === "index") {
      router.replace("/platform/dashboard");
    }
  }, [authed, pageId, router]);

  if (loading) {
    return (
      <div className="theme-dark flex min-h-screen items-center justify-center bg-surface-dark text-ink-50">
        <div className="flex items-center gap-2 text-sm text-ink-300">
          <Loader2 className="h-5 w-5 animate-spin text-brand-gold-accent" />
          {tp("console.loading")}
        </div>
      </div>
    );
  }

  if (!authed) {
    return <PlatformLogin />;
  }

  const page = renderPage(pageId);
  return <PlatformShell pageId={pageId === "index" ? "dashboard" : pageId}>{page}</PlatformShell>;
}

function renderPage(pageId: string): React.ReactNode {
  switch (pageId) {
    case "dashboard":
      return <DashboardPage />;
    case "kpi":
      return <KpiPage />;
    case "alerts":
      return <AlertsPage />;
    case "pending":
      return <PendingPage />;
    case "expo":
      return <ExpoPage />;
    case "customers":
      return <CustomersPage />;
    case "companies":
      return <CompaniesPage />;
    case "suppliers":
      return <SuppliersPage />;
    case "labs":
      return <LabsPage />;
    case "kyc":
      return <KycPage />;
    case "assets":
      return <AssetsPage />;
    case "johar-id":
      return <JoharIdPage />;
    case "passports":
      return <PassportsPage />;
    case "inventory":
      return <InventoryPage />;
    case "lab":
      return <LabsPage />;
    case "assay":
      return <AssayPage />;
    case "logistics":
      return <LogisticsPage />;
    case "custody":
      return <CustodyPage />;
    case "warehouses":
      return <WarehousesPage />;
    case "finance":
      return <FinancePage />;
    case "invoices":
      return <InvoicesPage />;
    case "payments":
      return <PaymentsPage />;
    case "marketplace":
      return <MarketplacePage />;
    case "offers":
      return <OffersPage />;
    case "negotiations":
      return <NegotiationsPage />;
    case "compliance":
      return <CompliancePage />;
    case "security":
      return <SecurityPage />;
    case "settings":
      return <SettingsPage />;
    case "users":
      return <UsersPage />;
    case "roles":
      return <RolesPage />;
    case "audit":
      return <AuditPage />;
    case "support":
      return <SupportPage />;
    case "hr":
      return <HrPage />;
    default:
      return <PlaceholderPage pageId={pageId} />;
  }
}
