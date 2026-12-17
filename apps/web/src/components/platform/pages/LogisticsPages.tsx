"use client";

import React, { useState } from "react";
import { Archive, Search } from "lucide-react";
import { Button, Input, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  apiGet,
  apiPost,
  type CustodyEvent,
  type CustodyTransferRequest,
  type CustodyVault,
  type Shipment,
  type Warehouse,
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
  shortId,
  StatusPill,
  SuccessBanner,
  useAction,
  useApiData,
  type DataTableColumn,
} from "../ui";

export function WarehousesPage() {
  const { tp } = useLanguage();
  const warehouses = useApiData(() => apiGet<Warehouse[]>("/logistics/warehouses"), []);
  const action = useAction();
  const [form, setForm] = useState({ name: "", nameAr: "", country: "", city: "", securityLevel: "STANDARD" });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const columns: DataTableColumn<Warehouse>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "nameAr", header: tp("console.warehousesNameAr"), render: (row) => row.nameAr ?? "—" },
    { key: "country", header: tp("country"), render: (row) => row.country },
    { key: "city", header: tp("city"), render: (row) => row.city ?? "—" },
    { key: "securityLevel", header: tp("console.warehousesSecurity"), render: (row) => humanizeEnum(row.securityLevel ?? "STANDARD") },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  return (
    <div>
      <PageHeader title={tp("warehouses")} description={tp("console.warehousesDesc")} />
      <Panel>
        <DataTable columns={columns} rows={warehouses.data ?? []} rowKey={(row) => row.id} loading={warehouses.loading} error={warehouses.error} onRetry={warehouses.reload} />
      </Panel>
      <Panel title={tp("console.warehousesCreate")} className="mt-6">
        <form
          className="grid gap-4 sm:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            void action.run(async () => {
              if (!form.name.trim() || !form.country.trim()) throw new Error(tp("console.requiredFields"));
              await apiPost("/logistics/warehouses", { ...form, organizationId: "" });
              setForm({ name: "", nameAr: "", country: "", city: "", securityLevel: "STANDARD" });
              warehouses.reload();
            }, tp("console.warehousesCreated"));
          }}
        >
          <FormField label={tp("name")} required>
            <Input tone="dark" value={form.name} onChange={set("name")} />
          </FormField>
          <FormField label={tp("console.warehousesNameAr")}>
            <Input tone="dark" value={form.nameAr} onChange={set("nameAr")} />
          </FormField>
          <FormField label={tp("country")} required>
            <Input tone="dark" value={form.country} onChange={set("country")} />
          </FormField>
          <FormField label={tp("city")}>
            <Input tone="dark" value={form.city} onChange={set("city")} />
          </FormField>
          <FormField label={tp("console.warehousesSecurity")}>
            <Select tone="dark" value={form.securityLevel} onChange={set("securityLevel")}>
              <option value="STANDARD">STANDARD</option>
              <option value="HIGH">HIGH</option>
              <option value="MAXIMUM">MAXIMUM</option>
            </Select>
          </FormField>
          <div className="flex items-end">
            <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
          </div>
        </form>
        {action.error && <div className="mt-4"><ErrorBanner message={action.error} /></div>}
        {action.notice && <div className="mt-4"><SuccessBanner message={action.notice} /></div>}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Logistics
// ---------------------------------------------------------------------------

export function LogisticsPage() {
  const { tp } = useLanguage();
  const warehouses = useApiData(() => apiGet<Warehouse[]>("/logistics/warehouses"), []);
  const action = useAction();
  const [originWarehouseId, setOriginWarehouseId] = useState("");
  const [destinationWarehouseId, setDestinationWarehouseId] = useState("");
  const [carrierId, setCarrierId] = useState("");
  const [insuranceValue, setInsuranceValue] = useState("");
  const [notes, setNotes] = useState("");

  const [shipmentId, setShipmentId] = useState("");
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [lookupBusy, setLookupBusy] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [newShipmentStatus, setNewShipmentStatus] = useState("");
  const statusAction = useAction();

  const loadShipment = async () => {
    const value = shipmentId.trim();
    if (!value) return;
    setLookupBusy(true);
    setLookupError(null);
    try {
      setShipment(await apiGet<Shipment>(`/logistics/shipments/${encodeURIComponent(value)}`));
    } catch (err) {
      setShipment(null);
      setLookupError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setLookupBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title={tp("logistics")} description={tp("console.logisticsDesc")} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.logisticsCreateShipment")}>
          {warehouses.loading ? (
            <LoadingState />
          ) : (
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                void action.run(async () => {
                  if (!originWarehouseId || !destinationWarehouseId) throw new Error(tp("console.requiredFields"));
                  const created = await apiPost<Shipment>("/logistics/shipments", {
                    originWarehouseId,
                    destinationWarehouseId,
                    carrierId: carrierId.trim() || undefined,
                    insuranceValue: insuranceValue ? Number(insuranceValue) : undefined,
                    notes: notes.trim() || undefined,
                  });
                  setShipment(created);
                  setShipmentId(created.id);
                }, tp("console.logisticsShipmentCreated"));
              }}
            >
              <FormField label={tp("console.logisticsOriginWh")} required>
                <Select tone="dark" value={originWarehouseId} onChange={(e) => setOriginWarehouseId(e.target.value)}>
                  <option value="">{tp("console.select")}</option>
                  {(warehouses.data ?? []).map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                </Select>
              </FormField>
              <FormField label={tp("console.logisticsDestWh")} required>
                <Select tone="dark" value={destinationWarehouseId} onChange={(e) => setDestinationWarehouseId(e.target.value)}>
                  <option value="">{tp("console.select")}</option>
                  {(warehouses.data ?? []).map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                </Select>
              </FormField>
              <FormField label={tp("console.logisticsCarrier")}>
                <Input tone="dark" dir="ltr" value={carrierId} onChange={(e) => setCarrierId(e.target.value)} />
              </FormField>
              <FormField label={tp("console.logisticsInsurance")}>
                <Input tone="dark" type="number" min="0" dir="ltr" value={insuranceValue} onChange={(e) => setInsuranceValue(e.target.value)} />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label={tp("notes")}>
                  <textarea
                    className="min-h-16 w-full rounded-xl border border-ink-600 bg-ink-750 px-3.5 py-2 text-sm text-white placeholder:text-ink-300 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </FormField>
              </div>
              {action.error && <p className="sm:col-span-2 rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger-light">{action.error}</p>}
              <div className="sm:col-span-2 flex justify-end">
                <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
              </div>
            </form>
          )}
        </Panel>

        <Panel title={tp("console.logisticsShipmentDetails")}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.logisticsShipmentId")} value={shipmentId} onChange={(e) => setShipmentId(e.target.value)} />
            <Button variant="accent" disabled={lookupBusy} onClick={() => void loadShipment()}>
              <Search className="h-4 w-4" />
              {tp("console.search")}
            </Button>
          </div>
          {lookupBusy && <LoadingState />}
          {lookupError && <div className="mt-4"><ErrorBanner message={lookupError} /></div>}
          {shipment && (
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
                <InfoRow label={tp("console.logisticsShipmentId")} value={shipment.id} mono />
                <InfoRow label={tp("console.trackingNumber")} value={shipment.trackingNumber} mono />
                <InfoRow label={tp("status")} value={<StatusPill status={shipment.status} />} />
                <InfoRow label={tp("created_date")} value={formatDate(shipment.createdAt)} />
              </div>
              <div className="rounded-xl border border-white/8 bg-surface-dark-deep p-4">
                <h3 className="mb-3 text-sm font-semibold text-white">{tp("console.logisticsUpdateStatus")}</h3>
                <div className="flex flex-wrap items-center gap-2">
                  <Select tone="dark" value={newShipmentStatus} onChange={(e) => setNewShipmentStatus(e.target.value)}>
                    <option value="">{tp("console.select")}</option>
                    {["PREPARING", "IN_TRANSIT", "DELAYED", "DELIVERED", "CANCELLED"].map((s) => (
                      <option key={s} value={s}>{humanizeEnum(s)}</option>
                    ))}
                  </Select>
                  <Button
                    disabled={!newShipmentStatus || statusAction.busy}
                    onClick={() =>
                      void statusAction.run(async () => {
                        await apiPost(`/logistics/shipments/${shipment.id}/status`, { status: newShipmentStatus });
                        setNewShipmentStatus("");
                        await loadShipment();
                      }, tp("console.logisticsUpdated"))
                    }
                  >
                    {tp("console.submit")}
                  </Button>
                </div>
                {statusAction.error && <div className="mt-3"><ErrorBanner message={statusAction.error} /></div>}
                {statusAction.notice && <div className="mt-3"><SuccessBanner message={statusAction.notice} /></div>}
              </div>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Custody
// ---------------------------------------------------------------------------

export function CustodyPage() {
  const { tp } = useLanguage();
  const vaults = useApiData(() => apiGet<CustodyVault[]>("/custody/vaults"), []);
  const pending = useApiData(() => apiGet<CustodyTransferRequest[]>("/custody/pending-approvals"), []);
  const action = useAction();
  const transfer = useAction();

  const [vaultForm, setVaultForm] = useState({ name: "", location: "", country: "", supervisorId: "" });
  const [transferForm, setTransferForm] = useState({ assetId: "", fromVaultId: "", toVaultId: "", reason: "", requiresDualAuth: true });
  const [historyAssetId, setHistoryAssetId] = useState("");
  const [history, setHistory] = useState<CustodyEvent[] | null>(null);
  const [historyBusy, setHistoryBusy] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const loadHistory = async () => {
    const value = historyAssetId.trim();
    if (!value) return;
    setHistoryBusy(true);
    setHistoryError(null);
    try {
      setHistory(await apiGet<CustodyEvent[]>(`/logistics/custody/asset/${encodeURIComponent(value)}`));
    } catch (err) {
      setHistory(null);
      setHistoryError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setHistoryBusy(false);
    }
  };

  const vaultColumns: DataTableColumn<CustodyVault>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "location", header: tp("console.custodyLocation"), render: (row) => row.location ?? "—" },
    { key: "country", header: tp("country"), render: (row) => row.country ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  const pendingColumns: DataTableColumn<CustodyTransferRequest>[] = [
    { key: "assetId", header: tp("console.custodyAssetId"), render: (row) => <span className="font-mono text-xs">{shortId(row.assetId)}</span> },
    { key: "fromVaultId", header: tp("console.custodyFromVault"), render: (row) => shortId(row.fromVaultId) },
    { key: "toVaultId", header: tp("console.custodyToVault"), render: (row) => shortId(row.toVaultId) },
    { key: "dual", header: tp("console.custodyDualAuth"), render: (row) => (row.requiresDualAuth ? tp("yes") : tp("no")) },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
    {
      key: "actions",
      header: tp("actions"),
      render: (row) => (
        <div className="flex gap-2">
          <Button size="sm" variant="accent" disabled={transfer.busy} onClick={() => void transfer.run(async () => { await apiPost(`/custody/approve/${row.id}`); pending.reload(); }, tp("console.done"))}>
            {tp("console.approve")}
          </Button>
          <Button size="sm" variant="secondary" disabled={transfer.busy} onClick={() => void transfer.run(async () => { await apiPost(`/custody/reject/${row.id}`); pending.reload(); }, tp("console.done"))}>
            {tp("console.reject")}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title={tp("custody")} description={tp("console.custodyDesc")} />

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.custodyVaults")} actions={<Button size="sm" variant="accent" onClick={() => vaults.reload()}>{tp("console.refresh")}</Button>}>
          <DataTable columns={vaultColumns} rows={vaults.data ?? []} rowKey={(row) => row.id} loading={vaults.loading} error={vaults.error} onRetry={vaults.reload} emptyMessage={tp("console.custodyNoVaults")} />
        </Panel>

        <Panel title={tp("console.custodyPending")}>
          {pending.loading ? (
            <LoadingState />
          ) : pending.error ? (
            <ErrorBanner message={pending.error} onRetry={pending.reload} />
          ) : (pending.data ?? []).length ? (
            <DataTable columns={pendingColumns} rows={pending.data ?? []} rowKey={(row) => row.id} />
          ) : (
            <EmptyState message={tp("console.custodyNoPending")} />
          )}
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.custodyCreateVault")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void action.run(async () => {
                if (!vaultForm.name.trim()) throw new Error(tp("console.requiredFields"));
                await apiPost("/custody/vaults", { ...vaultForm, supervisorId: vaultForm.supervisorId.trim() || undefined });
                setVaultForm({ name: "", location: "", country: "", supervisorId: "" });
                vaults.reload();
              }, tp("console.custodyVaultCreated"));
            }}
          >
            <FormField label={tp("console.custodyVaultName")} required>
              <Input tone="dark" value={vaultForm.name} onChange={(e) => setVaultForm((f) => ({ ...f, name: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.custodyLocation")}>
              <Input tone="dark" value={vaultForm.location} onChange={(e) => setVaultForm((f) => ({ ...f, location: e.target.value }))} />
            </FormField>
            <FormField label={tp("country")}>
              <Input tone="dark" value={vaultForm.country} onChange={(e) => setVaultForm((f) => ({ ...f, country: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.custodySupervisorId")}>
              <Input tone="dark" dir="ltr" value={vaultForm.supervisorId} onChange={(e) => setVaultForm((f) => ({ ...f, supervisorId: e.target.value }))} />
            </FormField>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
          {action.error && <div className="mt-3"><ErrorBanner message={action.error} /></div>}
          {action.notice && <div className="mt-3"><SuccessBanner message={action.notice} /></div>}
        </Panel>

        <Panel title={tp("console.custodyTransferRequest")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void transfer.run(async () => {
                if (!transferForm.assetId.trim() || !transferForm.fromVaultId || !transferForm.toVaultId) throw new Error(tp("console.requiredFields"));
                await apiPost("/custody/transfer-request", {
                  assetId: transferForm.assetId.trim(),
                  fromVaultId: transferForm.fromVaultId,
                  toVaultId: transferForm.toVaultId,
                  reason: transferForm.reason.trim() || undefined,
                  requiresDualAuth: transferForm.requiresDualAuth,
                });
                setTransferForm((f) => ({ ...f, assetId: "", reason: "" }));
                pending.reload();
              }, tp("console.custodyRequested"));
            }}
          >
            <FormField label={tp("console.custodyAssetId")} required>
              <Input tone="dark" dir="ltr" value={transferForm.assetId} onChange={(e) => setTransferForm((f) => ({ ...f, assetId: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.custodyFromVault")} required>
              <Select tone="dark" value={transferForm.fromVaultId} onChange={(e) => setTransferForm((f) => ({ ...f, fromVaultId: e.target.value }))}>
                <option value="">{tp("console.select")}</option>
                {(vaults.data ?? []).map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
              </Select>
            </FormField>
            <FormField label={tp("console.custodyToVault")} required>
              <Select tone="dark" value={transferForm.toVaultId} onChange={(e) => setTransferForm((f) => ({ ...f, toVaultId: e.target.value }))}>
                <option value="">{tp("console.select")}</option>
                {(vaults.data ?? []).map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
              </Select>
            </FormField>
            <FormField label={tp("console.custodyReason")}>
              <Input tone="dark" value={transferForm.reason} onChange={(e) => setTransferForm((f) => ({ ...f, reason: e.target.value }))} />
            </FormField>
            <label className="flex items-center gap-2 text-xs text-ink-200 sm:col-span-2">
              <input
                type="checkbox"
                checked={transferForm.requiresDualAuth}
                onChange={(e) => setTransferForm((f) => ({ ...f, requiresDualAuth: e.target.checked }))}
                className="h-4 w-4 accent-brand-gold-accent"
              />
              {tp("console.custodyDualAuth")}
            </label>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit" variant="accent" disabled={transfer.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
          {transfer.error && <div className="mt-3"><ErrorBanner message={transfer.error} /></div>}
          {transfer.notice && <div className="mt-3"><SuccessBanner message={transfer.notice} /></div>}
        </Panel>
      </div>

      <Panel title={tp("console.custodyHistory")} className="mt-6">
        <p className="mb-4 text-xs text-ink-400">{tp("console.custodyHistoryDesc")}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.custodyAssetId")} value={historyAssetId} onChange={(e) => setHistoryAssetId(e.target.value)} />
          <Button variant="accent" disabled={historyBusy} onClick={() => void loadHistory()}>
            {tp("console.search")}
          </Button>
        </div>
        {historyBusy && <LoadingState />}
        {historyError && <div className="mt-4"><ErrorBanner message={historyError} /></div>}
        {history && (
          <div className="mt-4 space-y-2">
            {history.length ? (
              history.map((event) => (
                <div key={event.id} className="flex items-start gap-3 rounded-xl border border-white/8 bg-surface-dark-deep p-3 text-xs">
                  <Archive className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold-accent" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink-100">{humanizeEnum(event.eventType)}</p>
                    <p className="mt-0.5 text-ink-400">
                      {event.fromCustodianId ? `From ${shortId(event.fromCustodianId)} · ` : ""}
                      {event.toCustodianId ? `To ${shortId(event.toCustodianId)} · ` : ""}
                      {event.reason ?? ""} {formatDate(event.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState />
            )}
          </div>
        )}
      </Panel>
    </div>
  );
}
