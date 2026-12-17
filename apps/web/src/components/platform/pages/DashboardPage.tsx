"use client";

import React from "react";
import {
  AlertTriangle,
  BarChart3,
  Box,
  DollarSign,
  FileCheck,
  Gem,
  Layers,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  apiGet,
  type AuditLog,
  type MarketplaceTransaction,
} from "../client";
import {
  DataTable,
  ErrorBanner,
  formatDate,
  humanizeEnum,
  LoadingState,
  PageHeader,
  Panel,
  shortId,
  StatusPill,
  useApiData,
  type DataTableColumn,
} from "../ui";

interface ControlSummary {
  assets: number;
  listings: number;
  transactions: number;
  users: number;
  auditEvents: number;
  totalWeightGrams: number;
}

interface RiskMonitor {
  byAction: Array<{ action: string; count: number }>;
  recentSuspicious: AuditLog[];
}

interface TradeOverview {
  listingsByStatus: Array<{ status: string; count: number }>;
  completedRevenue: number;
}

interface BlockchainEvent {
  id: string;
  eventType: string;
  assetId?: string | null;
  transactionHash?: string | null;
  createdAt: string;
}

interface DashboardPayload {
  summary: ControlSummary;
  transactions: MarketplaceTransaction[];
  overview: TradeOverview;
  risk: RiskMonitor;
  events: BlockchainEvent[];
}

const loadDashboard = async (): Promise<DashboardPayload> => {
  const [summary, transactions, overview, risk, events] = await Promise.all([
    apiGet<ControlSummary>("/control-center/summary"),
    apiGet<MarketplaceTransaction[]>("/control-center/live-transactions?limit=8"),
    apiGet<TradeOverview>("/control-center/trade-overview"),
    apiGet<RiskMonitor>("/control-center/risk-monitor"),
    apiGet<BlockchainEvent[]>("/control-center/blockchain-events?limit=8"),
  ]);
  return { summary, transactions, overview, risk, events };
};

const txColumns: DataTableColumn<MarketplaceTransaction>[] = [
  { key: "id", header: "ID", render: (row) => <span className="font-mono text-xs">{shortId(row.id)}</span> },
  { key: "amount", header: "Amount", render: (row) => <span dir="ltr">{row.amount.toLocaleString()} {row.currency}</span> },
  { key: "status", header: "Status", render: (row) => <StatusPill status={row.status} /> },
  { key: "createdAt", header: "Date", render: (row) => formatDate(row.createdAt) },
];

const eventColumns: DataTableColumn<BlockchainEvent>[] = [
  { key: "eventType", header: "Event", render: (row) => humanizeEnum(row.eventType) },
  { key: "assetId", header: "Asset", render: (row) => (row.assetId ? <span className="font-mono text-xs">{shortId(row.assetId)}</span> : "—") },
  { key: "hash", header: "Hash", render: (row) => (row.transactionHash ? <span className="font-mono text-xs" dir="ltr">{shortId(row.transactionHash, 14)}</span> : "—") },
  { key: "createdAt", header: "Date", render: (row) => formatDate(row.createdAt) },
];

export function DashboardPage() {
  const { tp } = useLanguage();
  const { data, loading, error, reload } = useApiData(loadDashboard, []);

  if (loading) return <LoadingState />;
  if (error) return <ErrorBanner message={error} onRetry={reload} />;
  if (!data) return null;

  const { summary, transactions, overview, risk, events } = data;

  return (
    <div>
      <PageHeader title={tp("console.dashSummary")} description={tp("console.dashSummaryDesc")} />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatTile icon={<Gem className="h-5 w-5" />} label={tp("assets")} value={summary.assets} />
        <StatTile icon={<ShoppingCart className="h-5 w-5" />} label={tp("marketplace")} value={summary.listings} />
        <StatTile icon={<Layers className="h-5 w-5" />} label={tp("console.transactions")} value={summary.transactions} />
        <StatTile icon={<Users className="h-5 w-5" />} label={tp("users")} value={summary.users} />
        <StatTile icon={<ShieldCheck className="h-5 w-5" />} label={tp("console.dashAuditEvents")} value={summary.auditEvents} />
        <StatTile icon={<BarChart3 className="h-5 w-5" />} label={tp("console.dashTotalWeight")} value={summary.totalWeightGrams.toLocaleString()} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.dashLiveTransactions")}>
          {transactions.length ? (
            <DataTable columns={txColumns} rows={transactions} rowKey={(row) => row.id} />
          ) : (
            <EmptyNote />
          )}
        </Panel>

        <Panel title={tp("console.dashBlockchainEvents")}>
          {events.length ? (
            <DataTable columns={eventColumns} rows={events} rowKey={(row) => row.id} />
          ) : (
            <EmptyNote message={tp("console.dashNoEvents")} />
          )}
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title={tp("console.dashTradeOverview")}>
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-brand-gold-accent/25 bg-brand-gold-accent/10 px-4 py-3">
            <DollarSign className="h-5 w-5 text-brand-gold-accent" />
            <div>
              <p className="text-xs text-ink-300">{tp("console.dashCompletedRevenue")}</p>
              <p className="text-xl font-bold text-white" dir="ltr">
                {overview.completedRevenue.toLocaleString()} USD
              </p>
            </div>
          </div>
          <h3 className="mb-3 text-sm font-semibold text-ink-100">{tp("console.dashListingsByStatus")}</h3>
          {overview.listingsByStatus.length ? (
            <div className="flex flex-wrap gap-2">
              {overview.listingsByStatus.map((entry) => (
                <span key={entry.status} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-ink-200">
                  <StatusPill status={entry.status} />
                  <span className="font-mono font-semibold">{entry.count}</span>
                </span>
              ))}
            </div>
          ) : (
            <EmptyNote />
          )}
        </Panel>

        <Panel title={tp("console.dashRiskMonitor")}>
          <h3 className="mb-3 text-sm font-semibold text-ink-100">{tp("console.dashAction")}</h3>
          {risk.byAction.length ? (
            <div className="space-y-2">
              {risk.byAction.map((entry) => (
                <div key={entry.action} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-sm">
                  <span className="font-mono text-xs text-ink-200">{entry.action}</span>
                  <span className="font-mono font-semibold text-ink-50">{entry.count}</span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyNote />
          )}
        </Panel>

        <Panel title={tp("console.dashSuspiciousActivity")}>
          {risk.recentSuspicious.length ? (
            <ul className="space-y-2">
              {risk.recentSuspicious.slice(0, 5).map((log) => (
                <li key={log.id} className="flex items-start gap-2.5 rounded-lg border border-danger/20 bg-danger/5 px-3 py-2 text-xs text-ink-200">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-danger-light" />
                  <div className="min-w-0">
                    <p className="font-mono">{log.action}</p>
                    <p className="mt-0.5 text-ink-400">{log.resource} · {formatDate(log.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyNote message={tp("console.dashNoEvents")} />
          )}
        </Panel>
      </div>
    </div>
  );
}

/** KPI page derives live metrics from the same control-center endpoints. */
export function KpiPage() {
  const { tp } = useLanguage();
  const { data, loading, error, reload } = useApiData(loadDashboard, []);
  if (loading) return <LoadingState />;
  if (error) return <ErrorBanner message={error} onRetry={reload} />;
  if (!data) return null;

  const { summary, overview } = data;
  const totalListings = overview.listingsByStatus.reduce((sum, e) => sum + e.count, 0);

  return (
    <div>
      <PageHeader title={tp("kpi")} description={tp("console.kpiDesc")} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatTile icon={<Box className="h-5 w-5" />} label={tp("assets")} value={summary.assets} />
        <StatTile icon={<Layers className="h-5 w-5" />} label={tp("console.listingsCount")} value={totalListings} />
        <StatTile icon={<Users className="h-5 w-5" />} label={tp("users")} value={summary.users} />
        <StatTile icon={<FileCheck className="h-5 w-5" />} label={tp("console.dashAuditEvents")} value={summary.auditEvents} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.dashTotalWeight")}>
          <p className="text-4xl font-bold text-brand-gold-accent font-mono" dir="ltr">
            {summary.totalWeightGrams.toLocaleString()} <span className="text-base text-ink-300">g</span>
          </p>
          <p className="mt-2 text-xs text-ink-400">{tp("console.dashTradeOverview")}</p>
        </Panel>
        <Panel title={tp("console.dashCompletedRevenue")}>
          <p className="text-4xl font-bold text-white font-mono" dir="ltr">
            {overview.completedRevenue.toLocaleString()} <span className="text-base text-ink-300">USD</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {overview.listingsByStatus.map((entry) => (
              <span key={entry.status} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
                <StatusPill status={entry.status} />
                <span className="font-mono">{entry.count}</span>
              </span>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function StatTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-surface-dark-card p-4 shadow-lg">
      <div className="flex items-center gap-2 text-brand-gold-accent">{icon}</div>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-ink-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white font-mono" dir="ltr">{value}</p>
    </div>
  );
}

function EmptyNote({ message }: { message?: string }) {
  const { tp } = useLanguage();
  return <p className="py-6 text-center text-sm text-ink-400">{message ?? tp("console.noData")}</p>;
}
