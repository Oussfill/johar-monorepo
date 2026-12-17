"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { Button, Input, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  apiGet,
  apiPatch,
  apiPost,
  type BuyerProgramRegistration,
  type ContactMessage,
  type NewsletterSubscriber,
  type NotificationItem,
  type SalaryPayment,
  type Worker,
  type WorkerType,
} from "../client";
import {
  DataTable,
  EmptyState,
  ErrorBanner,
  FormField,
  formatDate,
  humanizeEnum,
  LoadingState,
  PageHeader,
  Panel,
  shortId,
  StatusPill,
  SuccessBanner,
  useAction,
  useApiData,
  type DataTableColumn,
} from "../ui";

// ---------------------------------------------------------------------------
// Support (contacts / buyer program / subscribers)
// ---------------------------------------------------------------------------

export function SupportPage() {
  const { tp } = useLanguage();
  const contacts = useApiData(() => apiGet<ContactMessage[]>("/content/admin/contacts"), []);
  const buyerProgram = useApiData(() => apiGet<BuyerProgramRegistration[]>("/content/admin/buyer-program"), []);
  const subscribers = useApiData(() => apiGet<NewsletterSubscriber[]>("/content/admin/subscribers"), []);
  const update = useAction();

  const contactColumns: DataTableColumn<ContactMessage>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "email", header: tp("email"), render: (row) => <span dir="ltr" className="text-xs">{row.email}</span> },
    { key: "subject", header: tp("console.supportSubject"), render: (row) => row.subject ?? "—" },
    { key: "message", header: tp("console.supportMessage"), render: (row) => <span className="block max-w-52 truncate">{row.message}</span> },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    {
      key: "actions",
      header: tp("actions"),
      render: (row) => (
        <Button
          size="sm"
          variant="secondary"
          disabled={update.busy}
          onClick={() => void update.run(async () => { await apiPatch(`/content/admin/contacts/${row.id}/status`, { status: "PROCESSED" }); contacts.reload(); }, tp("console.done"))}
        >
          {tp("console.supportMarkProcessed")}
        </Button>
      ),
    },
  ];

  const buyerColumns: DataTableColumn<BuyerProgramRegistration>[] = [
    { key: "companyName", header: tp("company_name"), render: (row) => <span className="font-semibold text-white">{row.companyName}</span> },
    { key: "contactName", header: tp("name"), render: (row) => row.contactName },
    { key: "email", header: tp("email"), render: (row) => <span dir="ltr" className="text-xs">{row.email}</span> },
    { key: "country", header: tp("country"), render: (row) => row.country ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  const subscriberColumns: DataTableColumn<NewsletterSubscriber>[] = [
    { key: "email", header: tp("email"), render: (row) => <span dir="ltr" className="text-xs">{row.email}</span> },
    { key: "role", header: tp("console.supportRole"), render: (row) => humanizeEnum(row.role) },
    { key: "source", header: tp("console.source", "Source"), render: (row) => row.source ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("support")} description={tp("console.supportDesc")} />
      <div className="space-y-6">
        <Panel title={tp("console.supportContacts")}>
          <DataTable columns={contactColumns} rows={contacts.data ?? []} rowKey={(row) => row.id} loading={contacts.loading} error={contacts.error} onRetry={contacts.reload} emptyMessage={tp("console.supportNoData")} />
        </Panel>
        <Panel title={tp("console.supportBuyerProgram")}>
          <DataTable columns={buyerColumns} rows={buyerProgram.data ?? []} rowKey={(row) => row.id} loading={buyerProgram.loading} error={buyerProgram.error} onRetry={buyerProgram.reload} emptyMessage={tp("console.supportNoData")} />
        </Panel>
        <Panel title={tp("console.supportSubscribers")}>
          <DataTable columns={subscriberColumns} rows={subscribers.data ?? []} rowKey={(row) => row.id} loading={subscribers.loading} error={subscribers.error} onRetry={subscribers.reload} emptyMessage={tp("console.supportNoData")} />
        </Panel>
        {update.error && <ErrorBanner message={update.error} />}
        {update.notice && <SuccessBanner message={update.notice} />}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HR
// ---------------------------------------------------------------------------

export function HrPage() {
  const { tp } = useLanguage();
  const workerTypes = useApiData(() => apiGet<WorkerType[]>("/hr/worker-types"), []);
  const workers = useApiData(() => apiGet<Worker[]>("/hr/workers"), []);
  const payroll = useApiData(() => apiGet<SalaryPayment[]>("/hr/payroll"), []);
  const overview = useApiData(() => apiGet<{ period: string; totalNet: number; pending: number; paid: number }>("/hr/payroll/overview"), []);
  const action = useAction();
  const [typeForm, setTypeForm] = useState({ name: "", baseRate: "", unit: "hour" });
  const [workerForm, setWorkerForm] = useState({ workerTypeId: "", fullName: "", phone: "" });
  const [period, setPeriod] = useState("2026-12");

  const typeColumns: DataTableColumn<WorkerType>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "baseRate", header: tp("console.hrBaseRate"), render: (row) => (row.baseRate != null ? <span dir="ltr">{row.baseRate} {row.unit ?? "hour"}</span> : "—") },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  const workerColumns: DataTableColumn<Worker>[] = [
    { key: "workerCode", header: tp("console.workerCode", "Code"), render: (row) => <span className="font-mono text-xs text-brand-gold-accent">{row.workerCode}</span> },
    { key: "fullName", header: tp("full_name"), render: (row) => <span className="font-semibold text-white">{row.fullName}</span> },
    { key: "phone", header: tp("phone"), render: (row) => row.phone ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  const payrollColumns: DataTableColumn<SalaryPayment>[] = [
    { key: "workerId", header: tp("console.workerId", "Worker"), render: (row) => <span className="font-mono text-xs">{shortId(row.workerId)}</span> },
    { key: "period", header: tp("console.hrPeriodLabel"), render: (row) => row.periodLabel },
    { key: "netAmount", header: tp("console.netAmount", "Net"), render: (row) => <span dir="ltr">{row.netAmount.toLocaleString()} {row.currency}</span> },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    {
      key: "actions",
      header: tp("actions"),
      render: (row) =>
        row.status === "PAID" ? null : (
          <Button size="sm" variant="accent" disabled={action.busy} onClick={() => void action.run(async () => { await apiPost(`/hr/payroll/${row.id}/pay`); payroll.reload(); overview.reload(); }, tp("console.done"))}>
            {tp("console.hrPay")}
          </Button>
        ),
    },
  ];

  return (
    <div>
      <PageHeader title={tp("hr")} description={tp("console.hrDesc")} />

      {overview.data && (
        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <Metric label={tp("console.hrPayrollOverview")} value={overview.data.totalNet.toLocaleString()} />
          <Metric label={tp("console.pending")} value={overview.data.pending} />
          <Metric label={tp("console.paid")} value={overview.data.paid} />
          <Metric label={tp("console.hrPeriodLabel")} value={overview.data.period} />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.hrCreateType")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void action.run(async () => {
                if (!typeForm.name.trim()) throw new Error(tp("console.requiredFields"));
                await apiPost("/hr/worker-types", { name: typeForm.name.trim(), baseRate: typeForm.baseRate ? Number(typeForm.baseRate) : undefined, unit: typeForm.unit });
                setTypeForm((f) => ({ ...f, name: "", baseRate: "" }));
                workerTypes.reload();
              }, tp("console.hrCreated"));
            }}
          >
            <FormField label={tp("name")} required>
              <Input tone="dark" value={typeForm.name} onChange={(e) => setTypeForm((f) => ({ ...f, name: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.hrBaseRate")}>
              <Input tone="dark" type="number" min="0" dir="ltr" value={typeForm.baseRate} onChange={(e) => setTypeForm((f) => ({ ...f, baseRate: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.unit", "Unit")}>
              <Input tone="dark" value={typeForm.unit} onChange={(e) => setTypeForm((f) => ({ ...f, unit: e.target.value }))} />
            </FormField>
            <div className="flex items-end">
              <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
        </Panel>

        <Panel title={tp("console.hrCreateWorker")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void action.run(async () => {
                if (!workerForm.fullName.trim() || !workerForm.workerTypeId) throw new Error(tp("console.requiredFields"));
                await apiPost("/hr/workers", { workerTypeId: workerForm.workerTypeId, fullName: workerForm.fullName.trim(), phone: workerForm.phone.trim() || undefined });
                setWorkerForm((f) => ({ ...f, fullName: "", phone: "" }));
                workers.reload();
              }, tp("console.hrCreated"));
            }}
          >
            <FormField label={tp("full_name")} required>
              <Input tone="dark" value={workerForm.fullName} onChange={(e) => setWorkerForm((f) => ({ ...f, fullName: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.hrSelectType")} required>
              <Select tone="dark" value={workerForm.workerTypeId} onChange={(e) => setWorkerForm((f) => ({ ...f, workerTypeId: e.target.value }))}>
                <option value="">{tp("console.select")}</option>
                {(workerTypes.data ?? []).map((wt) => <option key={wt.id} value={wt.id}>{wt.name}</option>)}
              </Select>
            </FormField>
            <FormField label={tp("phone")}>
              <Input tone="dark" dir="ltr" value={workerForm.phone} onChange={(e) => setWorkerForm((f) => ({ ...f, phone: e.target.value }))} />
            </FormField>
            <div className="flex items-end">
              <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.hrWorkerTypes")}>
          <DataTable columns={typeColumns} rows={workerTypes.data ?? []} rowKey={(row) => row.id} loading={workerTypes.loading} error={workerTypes.error} onRetry={workerTypes.reload} emptyMessage={tp("console.hrNoTypes")} />
        </Panel>
        <Panel title={tp("console.hrWorkers")}>
          <DataTable columns={workerColumns} rows={workers.data ?? []} rowKey={(row) => row.id} loading={workers.loading} error={workers.error} onRetry={workers.reload} emptyMessage={tp("console.hrNoWorkers")} />
        </Panel>
      </div>

      <Panel
        title={tp("console.hrPayroll")}
        className="mt-6"
        actions={
          <div className="flex items-center gap-2">
            <Input tone="dark" className="w-32 font-mono" dir="ltr" value={period} onChange={(e) => setPeriod(e.target.value)} />
            <Button
              variant="accent"
              size="sm"
              disabled={action.busy}
              onClick={() =>
                void action.run(async () => {
                  await apiPost("/hr/payroll/run", { periodLabel: period });
                  payroll.reload();
                  overview.reload();
                }, tp("console.hrRunPayroll"))
              }
            >
              <Send className="h-3.5 w-3.5" />
              {tp("console.hrRunPayroll")}
            </Button>
          </div>
        }
      >
        <DataTable columns={payrollColumns} rows={payroll.data ?? []} rowKey={(row) => row.id} loading={payroll.loading} error={payroll.error} onRetry={payroll.reload} emptyMessage={tp("console.hrNoPayroll")} />
        {action.error && <div className="mt-3"><ErrorBanner message={action.error} /></div>}
        {action.notice && <div className="mt-3"><SuccessBanner message={action.notice} /></div>}
      </Panel>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-surface-dark-card p-4">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white font-mono" dir="ltr">{value}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Alerts (notifications)
// ---------------------------------------------------------------------------

export function AlertsPage() {
  const { tp } = useLanguage();
  const alerts = useApiData(() => apiGet<NotificationItem[]>("/audit/notifications?unreadOnly=false"), []);
  const action = useAction();

  const columns: DataTableColumn<NotificationItem>[] = [
    { key: "type", header: tp("type"), render: (row) => <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px]">{humanizeEnum(row.type)}</span> },
    { key: "title", header: tp("console.supportSubject", "Title"), render: (row) => <span className="font-semibold text-white">{row.title}</span> },
    { key: "message", header: tp("console.supportMessage", "Message"), render: (row) => row.message ? <span className="block max-w-64 truncate">{row.message}</span> : "—" },
    { key: "read", header: tp("console.read"), render: (row) => <StatusPill status={row.isRead ? "READ" : "UNREAD"} /> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
    {
      key: "actions",
      header: tp("actions"),
      render: (row) =>
        row.isRead ? null : (
          <Button size="sm" variant="secondary" disabled={action.busy} onClick={() => void action.run(async () => { await apiPost(`/audit/notifications/${row.id}/read`); alerts.reload(); }, tp("console.done"))}>
            {tp("console.markAsRead")}
          </Button>
        ),
    },
  ];

  return (
    <div>
      <PageHeader title={tp("alerts")} description={tp("console.alertsDesc", "Notifications for your account.")} />
      <Panel title={tp("alerts")}>
        <DataTable columns={columns} rows={alerts.data ?? []} rowKey={(row) => row.id} loading={alerts.loading} error={alerts.error} onRetry={alerts.reload} emptyMessage={tp("console.noAlerts", "No alerts")} />
        {action.error && <div className="mt-3"><ErrorBanner message={action.error} /></div>}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Pending (aggregate)
// ---------------------------------------------------------------------------

export function PendingPage() {
  const { tp } = useLanguage();
  const checks = useApiData(() => apiGet<unknown[]>("/compliance/checks/pending"), []);
  const custody = useApiData(() => apiGet<unknown[]>("/custody/pending-approvals"), []);
  const payroll = useApiData(() => apiGet<SalaryPayment[]>("/hr/payroll"), []);

  return (
    <div>
      <PageHeader title={tp("pending")} description={tp("console.pendingDesc", "Operations awaiting your attention.")} />
      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title={tp("compliance")}>
          {checks.loading ? <LoadingState /> : checks.error ? <ErrorBanner message={checks.error} onRetry={checks.reload} /> : (checks.data ?? []).length ? (
            <ul className="space-y-2">
              {(checks.data as Array<{ id: string; entityType: string; checkType: string; createdAt: string }>).map((check) => (
                <li key={check.id} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-xs">
                  <span className="font-mono">{check.checkType}</span>
                  <span className="text-ink-400">{formatDate(check.createdAt)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState message={tp("console.compNoPending")} />
          )}
        </Panel>
        <Panel title={tp("custody")}>
          {custody.loading ? <LoadingState /> : custody.error ? <ErrorBanner message={custody.error} onRetry={custody.reload} /> : (custody.data ?? []).length ? (
            <ul className="space-y-2">
              {(custody.data as Array<{ id: string; assetId: string; createdAt: string }>).map((item) => (
                <li key={item.id} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-xs">
                  <span className="font-mono">{shortId(item.assetId)}</span>
                  <span className="text-ink-400">{formatDate(item.createdAt)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState message={tp("console.custodyNoPending")} />
          )}
        </Panel>
        <Panel title={tp("hr")}>
          {payroll.loading ? <LoadingState /> : payroll.error ? <ErrorBanner message={payroll.error} onRetry={payroll.reload} /> : (() => {
            const pendingRows = (payroll.data ?? []).filter((p) => p.status === "PENDING");
            return pendingRows.length ? (
              <ul className="space-y-2">
                {pendingRows.map((payment) => (
                  <li key={payment.id} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-xs">
                    <span className="font-mono">{shortId(payment.workerId)}</span>
                    <span className="text-ink-400" dir="ltr">{payment.netAmount.toLocaleString()} {payment.currency}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState message={tp("console.hrNoPayroll")} />
            );
          })()}
        </Panel>
      </div>
    </div>
  );
}
