"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Button, Input, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  apiGet,
  apiPost,
  type Invoice,
  type LedgerEntry,
  type Paginated,
  type Payment,
} from "../client";
import {
  DataTable,
  EmptyState,
  ErrorBanner,
  FormField,
  formatDate,
  humanizeEnum,
  InfoRow,
  LoadingState,
  PageHeader,
  Panel,
  StatusPill,
  SuccessBanner,
  useAction,
  useApiData,
  type DataTableColumn,
} from "../ui";

const PAYMENT_METHODS = ["BANK_TRANSFER", "CARD", "CASH", "WIRE", "CRYPTO"];

function invoiceColumns(tp: (key: string, fallback?: string) => string): DataTableColumn<Invoice>[] {
  return [
    { key: "invoiceNumber", header: tp("console.invoiceNumber"), render: (row) => <span className="font-mono text-xs text-brand-gold-accent">{row.invoiceNumber}</span> },
    { key: "total", header: tp("amount"), render: (row) => <span dir="ltr">{row.total.toLocaleString()} {row.currency}</span> },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    { key: "dueDate", header: tp("console.dueDate"), render: (row) => formatDate(row.dueDate) },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];
}

export function FinancePage() {
  const { tp } = useLanguage();
  const invoices = useApiData(() => apiGet<Paginated<Invoice>>("/finance/invoices?page=1&limit=50"), []);
  const [accountId, setAccountId] = useState("");
  const [ledger, setLedger] = useState<LedgerEntry[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLedger = async () => {
    const value = accountId.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      setLedger(await apiGet<LedgerEntry[]>(`/finance/ledger/${encodeURIComponent(value)}`));
    } catch (err) {
      setLedger(null);
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  const ledgerColumns: DataTableColumn<LedgerEntry>[] = [
    { key: "type", header: tp("type"), render: (row) => humanizeEnum(row.type) },
    { key: "amount", header: tp("amount"), render: (row) => <span dir="ltr">{row.amount.toLocaleString()} {row.currency}</span> },
    { key: "reference", header: tp("console.reference"), render: (row) => row.referenceId ? <span className="font-mono text-xs">{row.referenceId.slice(0, 10)}</span> : "—" },
    { key: "description", header: tp("description"), render: (row) => row.description ?? "—" },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("finance")} description={tp("console.financeDesc")} />
      <Panel title={tp("console.financeInvoiceList")}>
        <DataTable columns={invoiceColumns(tp)} rows={invoices.data?.data ?? []} rowKey={(row) => row.id} loading={invoices.loading} error={invoices.error} onRetry={invoices.reload} />
      </Panel>
      <Panel title={tp("console.financeLedger")} className="mt-6">
        <p className="mb-4 text-xs text-ink-400">{tp("console.financeLedgerAccount")}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.id")} value={accountId} onChange={(e) => setAccountId(e.target.value)} />
          <Button variant="accent" disabled={busy} onClick={() => void loadLedger()}>
            <Search className="h-4 w-4" />
            {tp("console.financeLoadLedger")}
          </Button>
        </div>
        {busy && <LoadingState />}
        {error && <div className="mt-4"><ErrorBanner message={error} /></div>}
        {ledger && (
          <div className="mt-4">
            {ledger.length ? (
              <DataTable columns={ledgerColumns} rows={ledger} rowKey={(row) => row.id} />
            ) : (
              <EmptyState />
            )}
          </div>
        )}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Invoices
// ---------------------------------------------------------------------------

export function InvoicesPage() {
  const { tp } = useLanguage();
  const invoices = useApiData(() => apiGet<Paginated<Invoice>>("/finance/invoices?page=1&limit=50"), []);
  const create = useAction();
  const [form, setForm] = useState({ transactionId: "", recipientId: "", subtotal: "", tax: "0", fees: "0", total: "", currency: "USD", dueDate: "" });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div>
      <PageHeader title={tp("invoices")} description={tp("console.financeDesc")} />
      <Panel title={tp("console.financeCreateInvoice")}>
        <form
          className="grid gap-4 sm:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            void create.run(async () => {
              const subtotal = Number(form.subtotal);
              const total = Number(form.total);
              if (!subtotal || subtotal <= 0 || !total || total <= 0) throw new Error(tp("console.requiredFields"));
              await apiPost("/finance/invoices", {
                transactionId: form.transactionId.trim(),
                recipientId: form.recipientId.trim(),
                subtotal,
                tax: Number(form.tax) || 0,
                fees: Number(form.fees) || 0,
                total,
                currency: form.currency,
                dueDate: form.dueDate || undefined,
              });
              setForm({ transactionId: "", recipientId: "", subtotal: "", tax: "0", fees: "0", total: "", currency: "USD", dueDate: "" });
              invoices.reload();
            }, tp("console.financeInvoiceCreated"));
          }}
        >
          <FormField label={tp("console.financeTxId")} required>
            <Input tone="dark" dir="ltr" value={form.transactionId} onChange={set("transactionId")} />
          </FormField>
          <FormField label={tp("console.financeRecipientId")} required>
            <Input tone="dark" dir="ltr" value={form.recipientId} onChange={set("recipientId")} />
          </FormField>
          <FormField label={tp("currency")}>
            <Select tone="dark" value={form.currency} onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}>
              <option value="USD">USD</option>
              <option value="JOD">JOD</option>
              <option value="AED">AED</option>
              <option value="EUR">EUR</option>
            </Select>
          </FormField>
          <FormField label={tp("console.financeSubtotal")} required>
            <Input tone="dark" type="number" min="0" dir="ltr" value={form.subtotal} onChange={set("subtotal")} />
          </FormField>
          <FormField label={tp("console.financeTax")}>
            <Input tone="dark" type="number" min="0" dir="ltr" value={form.tax} onChange={set("tax")} />
          </FormField>
          <FormField label={tp("console.financeFees")}>
            <Input tone="dark" type="number" min="0" dir="ltr" value={form.fees} onChange={set("fees")} />
          </FormField>
          <FormField label={tp("amount")} required>
            <Input tone="dark" type="number" min="0" dir="ltr" value={form.total} onChange={set("total")} />
          </FormField>
          <FormField label={tp("console.dueDate")}>
            <Input tone="dark" type="date" dir="ltr" value={form.dueDate} onChange={set("dueDate")} />
          </FormField>
          <div className="flex items-end">
            <Button type="submit" variant="accent" disabled={create.busy}>{tp("console.submit")}</Button>
          </div>
        </form>
        {create.error && <div className="mt-4"><ErrorBanner message={create.error} /></div>}
        {create.notice && <div className="mt-4"><SuccessBanner message={create.notice} /></div>}
      </Panel>

      <Panel title={tp("console.financeInvoiceList")} className="mt-6">
        <DataTable columns={invoiceColumns(tp)} rows={invoices.data?.data ?? []} rowKey={(row) => row.id} loading={invoices.loading} error={invoices.error} onRetry={invoices.reload} />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Payments
// ---------------------------------------------------------------------------

export function PaymentsPage() {
  const { tp } = useLanguage();
  const [invoiceId, setInvoiceId] = useState("");
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [payments, setPayments] = useState<Payment[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const record = useAction();
  const confirm = useAction();
  const [form, setForm] = useState({ amount: "", paymentMethod: "BANK_TRANSFER", currency: "USD", externalTransactionId: "" });
  const [confirmId, setConfirmId] = useState("");

  const load = async () => {
    const value = invoiceId.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      const [invoiceData, paymentsData] = await Promise.all([
        apiGet<Invoice>(`/finance/invoices/${encodeURIComponent(value)}`),
        apiGet<Payment[]>(`/finance/invoices/${encodeURIComponent(value)}/payments`),
      ]);
      setInvoice(invoiceData);
      setPayments(paymentsData);
    } catch (err) {
      setInvoice(null);
      setPayments(null);
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  const paymentColumns: DataTableColumn<Payment>[] = [
    { key: "paymentNumber", header: tp("console.paymentNumber"), render: (row) => <span className="font-mono text-xs">{row.paymentNumber}</span> },
    { key: "amount", header: tp("amount"), render: (row) => <span dir="ltr">{row.amount.toLocaleString()} {row.currency}</span> },
    { key: "method", header: tp("console.financePaymentMethod"), render: (row) => humanizeEnum(row.paymentMethod) },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("payments")} description={tp("console.financePaymentOps")} />
      <Panel title={tp("console.financeLookupInvoice")}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.financeInvoiceId")} value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} />
          <Button variant="accent" disabled={busy} onClick={() => void load()}>
            <Search className="h-4 w-4" />
            {tp("console.financeLoadPayments")}
          </Button>
        </div>
        {busy && <LoadingState />}
        {error && <div className="mt-4"><ErrorBanner message={error} /></div>}
        {invoice && (
          <div className="mt-4 rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
            <InfoRow label={tp("console.invoiceNumber")} value={invoice.invoiceNumber} mono />
            <InfoRow label={tp("amount")} value={`${invoice.total.toLocaleString()} ${invoice.currency}`} />
            <InfoRow label={tp("status")} value={<StatusPill status={invoice.status} />} />
            <InfoRow label={tp("console.dueDate")} value={formatDate(invoice.dueDate)} />
          </div>
        )}
        {payments && (
          <div className="mt-4">
            {payments.length ? (
              <DataTable columns={paymentColumns} rows={payments} rowKey={(row) => row.id} />
            ) : (
              <EmptyState message={tp("console.financeNoPayments")} />
            )}
          </div>
        )}
      </Panel>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.financeRecordPayment")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void record.run(async () => {
                if (!invoiceId.trim() || !Number(form.amount)) throw new Error(tp("console.requiredFields"));
                await apiPost(`/finance/invoices/${encodeURIComponent(invoiceId.trim())}/payments`, {
                  amount: Number(form.amount),
                  paymentMethod: form.paymentMethod,
                  currency: form.currency,
                  externalTransactionId: form.externalTransactionId.trim() || undefined,
                });
                setForm((f) => ({ ...f, amount: "", externalTransactionId: "" }));
                await load();
              }, tp("console.financePaymentRecorded"));
            }}
          >
            <FormField label={tp("console.financePaymentAmount")} required>
              <Input tone="dark" type="number" min="0" dir="ltr" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.financePaymentMethod")}>
              <Select tone="dark" value={form.paymentMethod} onChange={(e) => setForm((f) => ({ ...f, paymentMethod: e.target.value }))}>
                {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{humanizeEnum(m)}</option>)}
              </Select>
            </FormField>
            <FormField label={tp("currency")}>
              <Select tone="dark" value={form.currency} onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}>
                <option value="USD">USD</option>
                <option value="JOD">JOD</option>
                <option value="AED">AED</option>
              </Select>
            </FormField>
            <FormField label={tp("console.financeExternalRef")}>
              <Input tone="dark" dir="ltr" value={form.externalTransactionId} onChange={(e) => setForm((f) => ({ ...f, externalTransactionId: e.target.value }))} />
            </FormField>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit" variant="accent" disabled={record.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
          {record.error && <div className="mt-3"><ErrorBanner message={record.error} /></div>}
          {record.notice && <div className="mt-3"><SuccessBanner message={record.notice} /></div>}
        </Panel>

        <Panel title={tp("console.financeConfirmPayment")}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.financePaymentId")} value={confirmId} onChange={(e) => setConfirmId(e.target.value)} />
            <Button
              variant="accent"
              disabled={!confirmId.trim() || confirm.busy}
              onClick={() =>
                void confirm.run(async () => {
                  await apiPost(`/finance/payments/${encodeURIComponent(confirmId.trim())}/confirm`);
                  setConfirmId("");
                  await load();
                }, tp("console.financePaymentConfirmed"))
              }
            >
              {tp("console.confirm")}
            </Button>
          </div>
          {confirm.error && <div className="mt-3"><ErrorBanner message={confirm.error} /></div>}
          {confirm.notice && <div className="mt-3"><SuccessBanner message={confirm.notice} /></div>}
        </Panel>
      </div>
    </div>
  );
}
