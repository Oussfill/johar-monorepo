"use client";

import React, { useMemo, useState } from "react";
import { CalendarDays, Download, Search } from "lucide-react";
import { Button, Input, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import { apiGet, type ExpoRegistration, type ExpoStats } from "../client";
import {
  DataTable,
  ErrorBanner,
  formatDate,
  humanizeEnum,
  LoadingState,
  PageHeader,
  Panel,
  useApiData,
  type DataTableColumn,
} from "../ui";

export function ExpoPage() {
  const { tp } = useLanguage();
  const stats = useApiData(() => apiGet<ExpoStats>("/expo/admin/stats?limit=200"), []);
  const [edition, setEdition] = useState("");
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const list = stats.data?.registrations ?? [];
    return list.filter((row) => {
      if (edition && row.edition !== edition) return false;
      if (type && row.type !== type) return false;
      const q = query.trim().toLowerCase();
      if (q && !`${row.fullName} ${row.email} ${row.companyName ?? ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [stats.data, edition, type, query]);

  const editions = useMemo(() => {
    const set = new Set<string>();
    for (const row of stats.data?.registrations ?? []) set.add(row.edition);
    return Array.from(set);
  }, [stats.data]);

  const columns: DataTableColumn<ExpoRegistration>[] = [
    { key: "fullName", header: tp("full_name"), render: (row) => <span className="font-semibold text-white">{row.fullName}</span> },
    { key: "email", header: tp("email"), render: (row) => <span dir="ltr" className="text-xs">{row.email}</span> },
    { key: "type", header: tp("type"), render: (row) => <StatusLabel value={row.type} /> },
    { key: "edition", header: tp("console.expoEdition"), render: (row) => <span className="font-mono text-xs">{humanizeEnum(row.edition)}</span> },
    { key: "companyName", header: tp("console.expoCompany"), render: (row) => row.companyName ?? "—" },
    { key: "country", header: tp("country"), render: (row) => row.country },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  const counts = stats.data?.counts;

  return (
    <div>
      <PageHeader
        title={tp("console.navExpo")}
        description={tp("console.expoDesc")}
        actions={
          <Button
            variant="secondary"
            size="sm"
            disabled={!rows.length}
            onClick={() => {
              const header = ["Full name", "Email", "Type", "Edition", "Company", "Country", "Date"];
              const body = rows.map((row) => [row.fullName, row.email, row.type, row.edition, row.companyName ?? "", row.country, row.createdAt]);
              const csv = [header, ...body].map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
              const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "johar-expo-registrations.csv";
              link.click();
              URL.revokeObjectURL(url);
            }}
          >
            <Download className="h-3.5 w-3.5" />
            {tp("console.exportCsv")}
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Metric label={tp("console.expoVisitors")} value={counts?.totalVisitors ?? "—"} />
        <Metric label={tp("console.expoExhibitors")} value={counts?.totalExhibitors ?? "—"} />
        <Metric label={tp("console.expoRegistrations")} value={counts?.totalRegistrations ?? "—"} />
        <Metric label={tp("console.expoSubscribers")} value={counts?.totalSubscribers ?? "—"} />
      </div>

      <Panel
        title={tp("console.expoRegistrations")}
        className="mt-6"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <Input tone="dark" className="w-56 ps-9" placeholder={tp("console.expoSearch")} value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <Select tone="dark" value={edition} onChange={(e) => setEdition(e.target.value)}>
              <option value="">{tp("console.expoFilterEdition")}</option>
              {editions.map((value) => <option key={value} value={value}>{humanizeEnum(value)}</option>)}
            </Select>
            <Select tone="dark" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">{tp("console.expoFilterType")}</option>
              <option value="VISITOR">{tp("console.expoVisitors")}</option>
              <option value="EXHIBITOR">{tp("console.expoExhibitors")}</option>
            </Select>
          </div>
        }
      >
        {stats.loading ? (
          <LoadingState />
        ) : stats.error ? (
          <ErrorBanner message={stats.error} onRetry={stats.reload} />
        ) : (
          <DataTable columns={columns} rows={rows} rowKey={(row) => row.id} emptyMessage={tp("console.expoNoRegs")} />
        )}
      </Panel>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-surface-dark-card p-4">
      <div className="flex items-center gap-2 text-brand-gold-accent">
        <CalendarDays className="h-4 w-4" />
      </div>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-ink-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white font-mono" dir="ltr">{value}</p>
    </div>
  );
}

function StatusLabel({ value }: { value: string }) {
  const tone =
    value === "EXHIBITOR"
      ? "border-brand-gold-accent/30 bg-brand-gold-accent/15 text-brand-gold-accent"
      : "border-white/10 bg-white/5 text-ink-200";
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tone}`}>
      {humanizeEnum(value)}
    </span>
  );
}
