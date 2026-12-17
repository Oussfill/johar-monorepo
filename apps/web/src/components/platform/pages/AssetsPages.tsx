"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Fingerprint,
  Link2,
  Plus,
  Search,
} from "lucide-react";
import { Button, Input, Modal, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import { apiGet, apiPost, type Asset, type AssetEvent, type DigitalPassport, type Paginated } from "../client";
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
  shortId,
  StatusPill,
  useAction,
  useApiData,
  type DataTableColumn,
} from "../ui";

// ---------------------------------------------------------------------------
// Assets
// ---------------------------------------------------------------------------

const ASSET_TYPES = ["GOLD", "SILVER", "PLATINUM", "PALLADIUM", "DIAMOND", "GEMSTONE", "OTHER"];

const NEXT_STATUS: Record<string, string[]> = {
  DRAFT: ["REGISTERED"],
  REGISTERED: ["RECEIVED", "CANCELLED"],
  RECEIVED: ["WEIGHED"],
  WEIGHED: ["ASSAY_PENDING"],
  ASSAY_PENDING: ["ASSAY_COMPLETED"],
  ASSAY_COMPLETED: ["VERIFIED"],
  VERIFIED: ["LISTED"],
  LISTED: ["RESERVED", "CANCELLED"],
  RESERVED: ["SOLD"],
  SOLD: ["IN_CUSTODY"],
  IN_CUSTODY: ["SHIPPED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: ["OWNERSHIP_TRANSFERRED"],
  OWNERSHIP_TRANSFERRED: ["RESOLD"],
};

export function AssetsPage() {
  const { tp } = useLanguage();
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const loader = useMemo(() => {
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    if (type) params.set("type", type);
    if (status) params.set("status", status);
    return () => apiGet<Paginated<Asset>>(`/assets?${params.toString()}`);
  }, [type, status, page]);

  const { data, loading, error, reload, setData } = useApiData(loader, [type, status, page]);

  const columns = useMemo<DataTableColumn<Asset>[]>(
    () => [
      { key: "joharId", header: tp("johar_id"), render: (row) => <span className="font-mono text-xs text-brand-gold-accent">{row.joharId}</span> },
      { key: "type", header: tp("assetType"), render: (row) => humanizeEnum(row.type) },
      { key: "weight", header: tp("assetWeight"), render: (row) => <span dir="ltr">{row.weight} {row.weightUnit ?? "g"}</span> },
      { key: "purity", header: tp("assetPurity"), render: (row) => row.purity ?? "—" },
      { key: "origin", header: tp("assetOrigin"), render: (row) => row.origin ?? "—" },
      { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
      { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
      {
        key: "actions",
        header: tp("actions"),
        render: (row) => (
          <Button variant="secondary" size="sm" onClick={() => setSelectedId(row.id)}>
            {tp("view")}
          </Button>
        ),
      },
    ],
    [tp]
  );

  return (
    <div>
      <PageHeader
        title={tp("assets")}
        description={tp("console.assetsDesc", "Manage registered assets, status transitions, and digital passports.")}
        actions={
          <Button variant="accent" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            {tp("console.assetCreate")}
          </Button>
        }
      />

      <Panel
        title={tp("console.assetLookup")}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Select tone="dark" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
              <option value="">{tp("console.assetFilterType")}</option>
              {ASSET_TYPES.map((t) => <option key={t} value={t}>{humanizeEnum(t)}</option>)}
            </Select>
            <Select tone="dark" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option value="">{tp("console.assetFilterStatus")}</option>
              {Object.keys(NEXT_STATUS).map((s) => <option key={s} value={s}>{humanizeEnum(s)}</option>)}
            </Select>
            <Button variant="secondary" size="sm" onClick={reload}>
              {tp("console.refresh")}
            </Button>
          </div>
        }
      >
        <DataTable
          columns={columns}
          rows={data?.data ?? []}
          rowKey={(row) => row.id}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyMessage={tp("console.noData")}
        />
        {data && data.total > 0 && (
          <div className="mt-4 flex items-center justify-between text-xs text-ink-400">
            <span>{tp("console.total")}: {data.total}</span>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                {tp("previous")}
              </Button>
              <span className="px-2 py-1">{page}</span>
              <Button variant="secondary" size="sm" disabled={page * 20 >= data.total} onClick={() => setPage((p) => p + 1)}>
                {tp("next")}
              </Button>
            </div>
          </div>
        )}
      </Panel>

      {selectedId && (
        <AssetDetailPanel
          assetId={selectedId}
          onClose={() => setSelectedId(null)}
          onChanged={() => {
            setData(null);
            reload();
          }}
        />
      )}

      <CreateAssetModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => {
          setCreateOpen(false);
          setPage(1);
          reload();
        }}
      />
    </div>
  );
}

function AssetDetailPanel({
  assetId,
  onClose,
  onChanged,
}: {
  assetId: string;
  onClose: () => void;
  onChanged: () => void;
}) {
  const { tp } = useLanguage();
  const [asset, setAsset] = useState<Asset | null>(null);
  const [events, setEvents] = useState<AssetEvent[]>([]);
  const [passport, setPassport] = useState<DigitalPassport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState("");
  const action = useAction();

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [assetData, eventData] = await Promise.all([
        apiGet<Asset>(`/assets/${assetId}`),
        apiGet<AssetEvent[]>(`/assets/${assetId}/events`),
      ]);
      setAsset(assetData);
      setEvents(eventData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    let cancelled = false;
    const run = async () => {
      // Defer so the effect body never calls setState synchronously.
      await Promise.resolve();
      if (cancelled) return;
      setLoading(true);
      setError(null);
      try {
        const [assetData, eventData] = await Promise.all([
          apiGet<Asset>(`/assets/${assetId}`),
          apiGet<AssetEvent[]>(`/assets/${assetId}/events`),
        ]);
        if (cancelled) return;
        setAsset(assetData);
        setEvents(eventData);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Request failed.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [assetId]);

  if (loading) return <LoadingState />;

  return (
    <Panel
      title={tp("console.assetLookup")}
      description={asset ? asset.joharId : undefined}
      actions={<Button variant="secondary" size="sm" onClick={onClose}>{tp("close")}</Button>}
      className="mt-6"
    >
      {error && <ErrorBanner message={error} onRetry={load} />}
      {asset && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap gap-2 pb-3">
              <StatusPill status={asset.status} />
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-ink-300">
                <Fingerprint className="h-3 w-3" /> {asset.joharId}
              </span>
            </div>
            <InfoRow label={tp("assetType")} value={humanizeEnum(asset.type)} />
            <InfoRow label={tp("assetSubType")} value={asset.subType ?? "—"} />
            <InfoRow label={tp("assetWeight")} value={`${asset.weight} ${asset.weightUnit ?? "g"}`} />
            <InfoRow label={tp("assetPurity")} value={asset.purity ?? "—"} />
            <InfoRow label={tp("assetKarat")} value={asset.karat ?? "—"} />
            <InfoRow label={tp("assetSerial")} value={asset.serialNumber ?? "—"} />
            <InfoRow label={tp("assetBatch")} value={asset.batchNumber ?? "—"} />
            <InfoRow label={tp("assetOrigin")} value={asset.origin ?? "—"} />
            <InfoRow label={tp("assetOriginCountry")} value={asset.originCountry ?? "—"} />
            <InfoRow label={tp("assetOwner")} value={asset.ownerId ? shortId(asset.ownerId) : "—"} />
            <InfoRow label={tp("created_date")} value={formatDate(asset.createdAt)} />
          </div>

          <div className="space-y-5">
            <div className="rounded-xl border border-white/8 bg-surface-dark-deep p-4">
              <h3 className="mb-3 text-sm font-semibold text-white">{tp("console.assetTransition")}</h3>
              <div className="flex flex-wrap items-center gap-2">
                <Select tone="dark" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                  <option value="">{tp("console.select")}</option>
                  {(NEXT_STATUS[asset.status] ?? []).map((s) => (
                    <option key={s} value={s}>{humanizeEnum(s)}</option>
                  ))}
                </Select>
                <Button
                  size="sm"
                  disabled={!newStatus || action.busy}
                  onClick={() =>
                    void action.run(async () => {
                      await apiPost(`/assets/${asset.id}/transition`, { status: newStatus });
                      setNewStatus("");
                      await load();
                      onChanged();
                    }, tp("console.done"))
                  }
                >
                  {tp("console.submit")}
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-white/8 bg-surface-dark-deep p-4">
              <h3 className="mb-3 text-sm font-semibold text-white">{tp("console.assetPassport")}</h3>
              {passport ? (
                <div className="space-y-1.5 text-xs text-ink-200">
                  <InfoRow label={tp("passportsVersion")} value={passport.version} />
                  <InfoRow label={tp("passportsToken")} value={shortId(passport.verificationToken, 16)} mono />
                  <InfoRow label={tp("status")} value={passport.status} />
                </div>
              ) : (
                <p className="text-xs text-ink-400">{tp("console.assetNoPassport")}</p>
              )}
              <Button
                size="sm"
                variant="accent"
                className="mt-3"
                disabled={action.busy}
                onClick={() =>
                  void action.run(async () => {
                    const created = await apiPost<DigitalPassport>(`/assets/${asset.id}/passport`);
                    setPassport(created);
                  }, tp("console.assetPassportCreated"))
                }
              >
                <BookOpen className="h-4 w-4" />
                {tp("console.passportsGenerate")}
              </Button>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-white">{tp("console.assetEvents")}</h3>
              {events.length ? (
                <ul className="max-h-64 space-y-2 overflow-y-auto">
                  {events.map((event) => (
                    <li key={event.id} className="flex items-start gap-2.5 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-xs">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-accent" />
                      <div className="min-w-0">
                        <p className="font-semibold text-ink-100">{humanizeEnum(event.eventType)}</p>
                        <p className="mt-0.5 text-ink-400">
                          {event.fromState ? `${humanizeEnum(event.fromState)} → ` : ""}
                          {event.toState ? humanizeEnum(event.toState) : ""} · {formatDate(event.createdAt)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState />
              )}
            </div>
          </div>
        </div>
      )}
    </Panel>
  );
}

function CreateAssetModal({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}) {
  const { tp } = useLanguage();
  const action = useAction();
  const [form, setForm] = useState({
    type: "GOLD",
    subType: "",
    weight: "",
    weightUnit: "g",
    purity: "",
    karat: "",
    serialNumber: "",
    batchNumber: "",
    origin: "",
    originCountry: "",
    description: "",
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <Modal open={open} onClose={onClose} title={tp("console.assetCreate")} tone="dark">
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void action.run(async () => {
            const weight = Number(form.weight);
            if (!weight || weight <= 0) throw new Error(tp("console.requiredFields"));
            await apiPost("/assets", { ...form, weight });
            onCreated();
          }, tp("console.assetCreated"));
        }}
      >
        <FormField label={tp("assetType")} required>
          <Select tone="dark" value={form.type} onChange={set("type")}>
            {ASSET_TYPES.map((t) => <option key={t} value={t}>{humanizeEnum(t)}</option>)}
          </Select>
        </FormField>
        <FormField label={tp("assetSubType")}>
          <Input tone="dark" value={form.subType} onChange={set("subType")} placeholder="BAR / COIN / ..." />
        </FormField>
        <FormField label={tp("assetWeight")} required>
          <Input tone="dark" type="number" step="any" min="0" value={form.weight} onChange={set("weight")} dir="ltr" />
        </FormField>
        <FormField label={tp("assetWeightUnit")}>
          <Select tone="dark" value={form.weightUnit} onChange={set("weightUnit")}>
            <option value="g">g</option>
            <option value="kg">kg</option>
            <option value="oz">oz</option>
          </Select>
        </FormField>
        <FormField label={tp("assetPurity")}>
          <Input tone="dark" value={form.purity} onChange={set("purity")} placeholder="999.9" />
        </FormField>
        <FormField label={tp("assetKarat")}>
          <Input tone="dark" value={form.karat} onChange={set("karat")} placeholder="24K" />
        </FormField>
        <FormField label={tp("assetSerial")}>
          <Input tone="dark" value={form.serialNumber} onChange={set("serialNumber")} dir="ltr" />
        </FormField>
        <FormField label={tp("assetBatch")}>
          <Input tone="dark" value={form.batchNumber} onChange={set("batchNumber")} dir="ltr" />
        </FormField>
        <FormField label={tp("assetOrigin")}>
          <Input tone="dark" value={form.origin} onChange={set("origin")} placeholder="Jordan" />
        </FormField>
        <FormField label={tp("assetOriginCountry")}>
          <Input tone="dark" value={form.originCountry} onChange={set("originCountry")} placeholder="JO" />
        </FormField>
        <div className="sm:col-span-2">
          <FormField label={tp("description")}>
            <textarea
              className="w-full min-h-20 rounded-xl border border-ink-600 bg-ink-750 px-3.5 py-2 text-sm text-white placeholder:text-ink-300 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            />
          </FormField>
        </div>
        {action.error && <p className="sm:col-span-2 rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger-light">{action.error}</p>}
        {action.notice && <p className="sm:col-span-2 rounded-xl border border-success/30 bg-success/10 px-3 py-2 text-xs text-success">{action.notice}</p>}
        <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>{tp("cancel")}</Button>
          <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
        </div>
      </form>
    </Modal>
  );
}

// ---------------------------------------------------------------------------
// JOHAR ID lookup
// ---------------------------------------------------------------------------

export function JoharIdPage() {
  const { tp } = useLanguage();
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Asset | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [busy, setBusy] = useState(false);

  const recent = useApiData(() => apiGet<Paginated<Asset>>("/assets?page=1&limit=10"), []);

  const search = async () => {
    const value = query.trim();
    if (!value) return;
    setBusy(true);
    setFound(null);
    setNotFound(false);
    try {
      const asset = await apiGet<Asset>(`/assets/johar/${encodeURIComponent(value)}`);
      setFound(asset);
    } catch {
      setNotFound(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title={tp("johar_id")} description={tp("console.joharLookupDesc")} />
      <Panel title={tp("console.assetLookup")}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <Input
              tone="dark"
              dir="ltr"
              className="ps-10 font-mono"
              placeholder={tp("console.joharLookupPlaceholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") void search(); }}
            />
          </div>
          <Button variant="accent" disabled={busy} onClick={() => void search()}>
            {tp("console.search")}
          </Button>
        </div>

        {busy && <LoadingState />}
        {notFound && <div className="mt-4"><ErrorBanner message={tp("console.joharNotFound")} /></div>}
        {found && (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-brand-gold-accent/25 bg-brand-gold-accent/10 p-4">
              <p className="text-sm font-semibold text-brand-gold-accent">{tp("console.joharFound")}</p>
              <p className="mt-2 font-mono text-sm text-white" dir="ltr">{found.joharId}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <StatusPill status={found.status} />
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-ink-200">{humanizeEnum(found.type)}</span>
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
              <InfoRow label={tp("assetWeight")} value={`${found.weight} ${found.weightUnit ?? "g"}`} />
              <InfoRow label={tp("assetPurity")} value={found.purity ?? "—"} />
              <InfoRow label={tp("assetOrigin")} value={found.origin ?? "—"} />
              <InfoRow label={tp("assetOwner")} value={found.ownerId ? shortId(found.ownerId) : "—"} />
            </div>
          </div>
        )}
      </Panel>

      <Panel title={tp("console.joharRecent")} className="mt-6">
        {recent.loading ? (
          <LoadingState />
        ) : recent.error ? (
          <ErrorBanner message={recent.error} onRetry={recent.reload} />
        ) : recent.data?.data.length ? (
          <ul className="divide-y divide-white/5">
            {recent.data.data.map((asset) => (
              <li key={asset.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-brand-gold-accent">{asset.joharId}</p>
                  <p className="mt-0.5 text-xs text-ink-400">
                    {humanizeEnum(asset.type)} · {asset.weight}{asset.weightUnit ?? "g"} · {formatDate(asset.createdAt)}
                  </p>
                </div>
                <StatusPill status={asset.status} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState />
        )}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Digital passports
// ---------------------------------------------------------------------------

export function PassportsPage() {
  const { tp } = useLanguage();
  const assets = useApiData(() => apiGet<Paginated<Asset>>("/assets?page=1&limit=100"), []);
  const [selectedId, setSelectedId] = useState("");
  const [passport, setPassport] = useState<DigitalPassport | null>(null);
  const action = useAction();
  const [copied, setCopied] = useState(false);

  const selectedAsset = assets.data?.data.find((asset) => asset.id === selectedId);

  return (
    <div>
      <PageHeader title={tp("passports")} description={tp("console.passportsDesc")} />
      <Panel title={tp("console.passportsGenerate")}>
        {assets.loading ? (
          <LoadingState />
        ) : assets.error ? (
          <ErrorBanner message={assets.error} onRetry={assets.reload} />
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <FormField label={tp("console.passportsSelectAsset")}>
                <Select tone="dark" value={selectedId} onChange={(e) => { setSelectedId(e.target.value); setPassport(null); }}>
                  <option value="">{tp("console.select")}</option>
                  {(assets.data?.data ?? []).map((asset) => (
                    <option key={asset.id} value={asset.id}>
                      {asset.joharId} — {asset.weight}{asset.weightUnit ?? "g"}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>
            <Button
              variant="accent"
              disabled={!selectedId || action.busy}
              onClick={() =>
                void action.run(async () => {
                  const created = await apiPost<DigitalPassport>(`/assets/${selectedId}/passport`);
                  setPassport(created);
                  setCopied(false);
                }, tp("console.assetPassportCreated"))
              }
            >
              <BookOpen className="h-4 w-4" />
              {tp("console.passportsGenerate")}
            </Button>
          </div>
        )}
        {action.error && <div className="mt-4"><ErrorBanner message={action.error} /></div>}
      </Panel>

      {passport && (
        <Panel title={tp("console.passportsLatest")} className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-brand-gold-accent/25 bg-brand-gold-accent/10 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">{tp("console.passportsToken")}</p>
              <p className="mt-1 break-all font-mono text-sm text-white" dir="ltr">{passport.verificationToken}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    void navigator.clipboard?.writeText(passport.verificationToken).then(() => setCopied(true));
                  }}
                >
                  {copied ? tp("console.done") : tp("console.copy")}
                </Button>
                <a
                  href={`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1"}/assets/verify/${passport.verificationToken}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 px-4 text-xs font-semibold text-ink-200 transition-colors hover:border-brand-gold-accent/40 hover:text-white"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  {tp("console.joharVerify")}
                </a>
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
              <InfoRow label={tp("asset")} value={selectedAsset?.joharId ?? "—"} mono />
              <InfoRow label={tp("passportsVersion")} value={passport.version} />
              <InfoRow label={tp("passportsHash")} value={passport.contentHash ? shortId(passport.contentHash, 18) : "—"} mono />
              <InfoRow label={tp("status")} value={<StatusPill status={passport.status} />} />
              <InfoRow label={tp("created_date")} value={formatDate(passport.createdAt)} />
            </div>
          </div>
        </Panel>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Inventory (client-side aggregate)
// ---------------------------------------------------------------------------

export function InventoryPage() {
  const { tp } = useLanguage();
  const assets = useApiData(() => apiGet<Paginated<Asset>>("/assets?page=1&limit=200"), []);

  const byStatus = useMemo(() => {
    const map = new Map<string, number>();
    for (const asset of assets.data?.data ?? []) {
      map.set(asset.status, (map.get(asset.status) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [assets.data]);

  const byType = useMemo(() => {
    const map = new Map<string, number>();
    let totalWeight = 0;
    for (const asset of assets.data?.data ?? []) {
      map.set(asset.type, (map.get(asset.type) ?? 0) + 1);
      totalWeight += Number(asset.weight ?? 0);
    }
    return { rows: Array.from(map.entries()).sort((a, b) => b[1] - a[1]), totalWeight };
  }, [assets.data]);

  return (
    <div>
      <PageHeader title={tp("inventory")} description={tp("console.inventoryDesc")} />
      {assets.loading ? (
        <LoadingState />
      ) : assets.error ? (
        <ErrorBanner message={assets.error} onRetry={assets.reload} />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          <Panel title={tp("console.inventoryByStatus")}>
            <AggregateList rows={byStatus} />
          </Panel>
          <Panel title={tp("console.inventoryByType")}>
            <AggregateList rows={byType.rows} />
          </Panel>
          <Panel title={tp("console.inventoryTotalWeight")} className="xl:col-span-2">
            <p className="text-4xl font-bold text-brand-gold-accent font-mono" dir="ltr">
              {byType.totalWeight.toLocaleString()} <span className="text-base text-ink-300">g</span>
            </p>
            <p className="mt-2 text-xs text-ink-400">{tp("console.assetsCount")}: {(assets.data?.data ?? []).length}</p>
          </Panel>
        </div>
      )}
    </div>
  );
}

function AggregateList({ rows }: { rows: Array<[string, number]> }) {
  const max = Math.max(1, ...rows.map(([, count]) => count));
  if (!rows.length) return <EmptyState />;
  return (
    <ul className="space-y-3">
      {rows.map(([key, count]) => (
        <li key={key}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-ink-200">{humanizeEnum(key)}</span>
            <span className="font-mono font-semibold text-white">{count}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/5">
            <div className="h-full rounded-full bg-gradient-to-r from-brand-gold-accent to-brand-highlight" style={{ width: `${(count / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
