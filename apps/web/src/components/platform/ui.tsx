"use client";

import React, { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Inbox, Loader2, RefreshCw } from "lucide-react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeaderCell,
  TableRow,
  cn,
} from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">{title}</h1>
        {description && (
          <p className="text-sm text-ink-300 mt-2 max-w-3xl">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  className,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-white/8 bg-surface-dark-card p-5 md:p-6 shadow-lg",
        className
      )}
    >
      {(title || description || actions) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-5">
          <div>
            {title && (
              <h2 className="text-base font-bold text-white">{title}</h2>
            )}
            {description && (
              <p className="text-xs text-ink-300 mt-1">{description}</p>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function LoadingState({ label }: { label?: string }) {
  const { tp } = useLanguage();
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-ink-300">
      <Loader2 className="h-4 w-4 animate-spin text-brand-gold-accent" />
      <span>{label ?? tp("console.loading")}</span>
    </div>
  );
}

export function ErrorBanner({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  const { tp } = useLanguage();
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger-light">
      <div className="flex items-start gap-2">
        <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
        <span>{message}</span>
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          <RefreshCw className="h-3.5 w-3.5" />
          {tp("retry")}
        </Button>
      )}
    </div>
  );
}

export function SuccessBanner({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function EmptyState({ message }: { message?: string }) {
  const { tp } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-10 text-sm text-ink-300">
      <Inbox className="h-6 w-6 text-ink-400" />
      <span>{message ?? tp("console.noData")}</span>
    </div>
  );
}

const STATUS_TONES: Array<{ match: RegExp; className: string }> = [
  {
    match: /^(ACTIVE|APPROVED|COMPLETED|CONFIRMED|VERIFIED|PAID|ACCEPTED|DELIVERED|CLEAN|SUCCESS|OWNERSHIP_TRANSFERRED|SHIPPED)$/i,
    className: "border-success/30 bg-success/15 text-success",
  },
  {
    match: /^(PENDING|PROCESSING|DRAFT|IN_PROGRESS|CREATED|SUBMITTED|UNDER_REVIEW|INITIATED|RESERVED|LISTED|RECEIVED|WEIGHED|ASSAY_PENDING|ASSAY_COMPLETED|IN_CUSTODY)$/i,
    className: "border-warning/30 bg-warning/15 text-warning",
  },
  {
    match: /^(REJECTED|FAILED|CANCELLED|BLOCKED|FROZEN|SUSPENDED|EXPIRED)$/i,
    className: "border-danger/30 bg-danger/15 text-danger-light",
  },
];

const ENUM_LABELS: Record<string, string> = {
  OWNERSHIP_TRANSFERRED: "Ownership transferred",
  ASSAY_PENDING: "Assay pending",
  ASSAY_COMPLETED: "Assay completed",
  IN_CUSTODY: "In custody",
  IN_TRANSIT: "In transit",
  DELIVERED: "Delivered",
  LISTED: "Listed",
  VERIFIED: "Verified",
};

export function humanizeEnum(value: string): string {
  if (ENUM_LABELS[value]) return ENUM_LABELS[value];
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function StatusPill({ status }: { status?: string | null }) {
  if (!status) {
    return <span className="text-xs text-ink-400">—</span>;
  }
  const tone = STATUS_TONES.find((item) => item.match.test(status));
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
        tone?.className ?? "border-white/10 bg-white/5 text-ink-300"
      )}
    >
      {humanizeEnum(status)}
    </span>
  );
}

export function FormField({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-200">
        {label}
        {required && <span className="text-danger-light"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-ink-400">{hint}</span>}
    </label>
  );
}

export function InfoRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-white/5 py-2.5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <span className="text-xs text-ink-400">{label}</span>
      <span
        className={cn(
          "text-sm text-ink-50 break-words",
          mono && "font-mono text-xs"
        )}
      >
        {value === null || value === undefined || value === "" ? "—" : value}
      </span>
    </div>
  );
}

export function JsonBlock({ value }: { value: unknown }) {
  return (
    <pre
      dir="ltr"
      className="max-h-72 overflow-auto rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-xs text-ink-200 font-mono"
    >
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  className?: string;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  loading,
  error,
  emptyMessage,
  onRetry,
}: {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  onRetry?: () => void;
}) {
  if (loading) return <LoadingState />;
  if (error) return <ErrorBanner message={error} onRetry={onRetry} />;
  if (!rows.length) return <EmptyState message={emptyMessage} />;

  return (
    <TableContainer>
      <Table>
        <TableHead tone="dark">
          <tr>
            {columns.map((column) => (
              <TableHeaderCell
                key={column.key}
                className={cn("whitespace-nowrap", column.className)}
              >
                {column.header}
              </TableHeaderCell>
            ))}
          </tr>
        </TableHead>
        <TableBody tone="dark">
          {rows.map((row, index) => (
            <TableRow key={rowKey(row, index)} tone="dark">
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  className={cn("align-top text-ink-100", column.className)}
                >
                  {column.render ? column.render(row) : null}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export function formatDate(value?: string | Date | null): string {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function shortId(value?: string | null, length = 8): string {
  if (!value) return "—";
  return value.length > length ? `${value.slice(0, length)}…` : value;
}

/** Load data from an async loader and expose loading/error/reload controls. */
export function useApiData<T>(
  loader: () => Promise<T>,
  deps: React.DependencyList
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      await Promise.resolve();
      if (cancelled) return;
      setLoading(true);
      setError(null);
      try {
        const result = await loader();
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Request failed.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce]);

  const reload = useCallback(() => setNonce((value) => value + 1), []);
  return { data, loading, error, reload, setData };
}

/** Mutations with busy/notice/error state shared across console pages. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (action: () => Promise<unknown>, successMessage?: string) => {
      setBusy(true);
      setError(null);
      setNotice(null);
      try {
        await action();
        if (successMessage) setNotice(successMessage);
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Request failed.");
        return false;
      } finally {
        setBusy(false);
      }
    },
    []
  );

  return { busy, notice, error, run, setNotice, setError };
}
