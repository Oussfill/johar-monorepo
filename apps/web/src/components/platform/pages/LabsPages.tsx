"use client";

import React, { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button, Input, Modal, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import { apiGet, apiPost, type AssayRequest, type AssayResult, type Laboratory } from "../client";
import {
  DataTable,
  EmptyState,
  ErrorBanner,
  FormField,
  formatDate,
  humanizeEnum,
  InfoRow,
  JsonBlock,
  LoadingState,
  PageHeader,
  Panel,
  StatusPill,
  SuccessBanner,
  useAction,
  useApiData,
  type DataTableColumn,
} from "../ui";

export function LabsPage() {
  const { tp } = useLanguage();
  const labs = useApiData(() => apiGet<Laboratory[]>("/labs"), []);
  const [createOpen, setCreateOpen] = useState(false);

  const columns: DataTableColumn<Laboratory>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "nameAr", header: tp("console.labsNameAr"), render: (row) => row.nameAr ?? "—" },
    { key: "registrationNumber", header: tp("console.labsRegNumber"), render: (row) => <span className="font-mono text-xs" dir="ltr">{row.registrationNumber}</span> },
    { key: "country", header: tp("country"), render: (row) => row.country ?? "—" },
    { key: "city", header: tp("console.labsCity"), render: (row) => row.city ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title={tp("labs")}
        description={tp("console.labsDesc")}
        actions={
          <Button variant="accent" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            {tp("console.labsCreate")}
          </Button>
        }
      />
      <Panel>
        <DataTable
          columns={columns}
          rows={labs.data ?? []}
          rowKey={(row) => row.id}
          loading={labs.loading}
          error={labs.error}
          onRetry={labs.reload}
        />
      </Panel>
      <CreateLabModal open={createOpen} onClose={() => setCreateOpen(false)} onCreated={() => { setCreateOpen(false); labs.reload(); }} />
    </div>
  );
}

function CreateLabModal({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: () => void }) {
  const { tp } = useLanguage();
  const action = useAction();
  const [form, setForm] = useState({ name: "", nameAr: "", registrationNumber: "", country: "", city: "" });
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <Modal open={open} onClose={onClose} title={tp("console.labsCreate")} tone="dark">
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void action.run(async () => {
            if (!form.name.trim() || !form.registrationNumber.trim()) throw new Error(tp("console.requiredFields"));
            await apiPost("/labs", form);
            onCreated();
          }, tp("console.labsRegistered"));
        }}
      >
        <FormField label={tp("name")} required>
          <Input tone="dark" value={form.name} onChange={set("name")} />
        </FormField>
        <FormField label={tp("console.labsNameAr")}>
          <Input tone="dark" value={form.nameAr} onChange={set("nameAr")} />
        </FormField>
        <FormField label={tp("console.labsRegNumber")} required>
          <Input tone="dark" value={form.registrationNumber} onChange={set("registrationNumber")} dir="ltr" />
        </FormField>
        <FormField label={tp("country")}>
          <Input tone="dark" value={form.country} onChange={set("country")} />
        </FormField>
        <FormField label={tp("console.labsCity")}>
          <Input tone="dark" value={form.city} onChange={set("city")} />
        </FormField>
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
// Assay
// ---------------------------------------------------------------------------

const ASSAY_TYPES = ["XRF", "FIRE_ASSAY", "ICP_MS", "DENSITY", "CUT_GRADE", "CARAT"];

export function AssayPage() {
  const { tp } = useLanguage();

  return (
    <div>
      <PageHeader title={tp("assay")} description={tp("console.assayDesc")} />

      <div className="grid gap-6 xl:grid-cols-2">
        <CreateAssayRequestCard onCreated={() => undefined} />
        <AssayRequestLookup />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <SubmitResultCard />
        <AssetResultsCard />
      </div>
    </div>
  );
}

function CreateAssayRequestCard({ onCreated }: { onCreated: () => void }) {
  const { tp } = useLanguage();
  const labs = useApiData(() => apiGet<Laboratory[]>("/labs"), []);
  const action = useAction();
  const [assetId, setAssetId] = useState("");
  const [laboratoryId, setLaboratoryId] = useState("");
  const [assayType, setAssayType] = useState("XRF");
  const [sampleCondition, setSampleCondition] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <Panel title={tp("console.assayCreate")}>
      {labs.loading ? (
        <LoadingState />
      ) : (
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            void action.run(async () => {
              if (!assetId.trim() || !laboratoryId) throw new Error(tp("console.requiredFields"));
              await apiPost("/labs/assay-requests", { assetId: assetId.trim(), laboratoryId, assayType, sampleCondition: sampleCondition || undefined, notes: notes || undefined });
              setAssetId("");
              setNotes("");
              onCreated();
            }, tp("console.assayRequestCreated"));
          }}
        >
          <FormField label={tp("console.assayAssetId")} required>
            <Input tone="dark" dir="ltr" value={assetId} onChange={(e) => setAssetId(e.target.value)} />
          </FormField>
          <FormField label={tp("console.assayLab")} required>
            <Select tone="dark" value={laboratoryId} onChange={(e) => setLaboratoryId(e.target.value)}>
              <option value="">{tp("console.select")}</option>
              {(labs.data ?? []).map((lab) => (
                <option key={lab.id} value={lab.id}>{lab.name}</option>
              ))}
            </Select>
          </FormField>
          <FormField label={tp("console.assayType")} required>
            <Select tone="dark" value={assayType} onChange={(e) => setAssayType(e.target.value)}>
              {ASSAY_TYPES.map((t) => <option key={t} value={t}>{humanizeEnum(t)}</option>)}
            </Select>
          </FormField>
          <FormField label={tp("console.assaySample")}>
            <Input tone="dark" value={sampleCondition} onChange={(e) => setSampleCondition(e.target.value)} />
          </FormField>
          <div className="sm:col-span-2">
            <FormField label={tp("notes")}>
              <textarea
                className="w-full min-h-16 rounded-xl border border-ink-600 bg-ink-750 px-3.5 py-2 text-sm text-white placeholder:text-ink-300 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </FormField>
          </div>
          {action.error && <p className="sm:col-span-2 rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger-light">{action.error}</p>}
          {action.notice && <p className="sm:col-span-2 rounded-xl border border-success/30 bg-success/10 px-3 py-2 text-xs text-success">{action.notice}</p>}
          <div className="sm:col-span-2 flex justify-end">
            <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
          </div>
        </form>
      )}
    </Panel>
  );
}

function AssayRequestLookup() {
  const { tp } = useLanguage();
  const [requestId, setRequestId] = useState("");
  const [request, setRequest] = useState<AssayRequest | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const value = requestId.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      setRequest(await apiGet<AssayRequest>(`/labs/assay-requests/${encodeURIComponent(value)}`));
    } catch (err) {
      setRequest(null);
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel title={tp("console.assayLookup")}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.id")} value={requestId} onChange={(e) => setRequestId(e.target.value)} />
        <Button variant="accent" disabled={busy} onClick={() => void load()}>
          <Search className="h-4 w-4" />
          {tp("console.search")}
        </Button>
      </div>
      {busy && <LoadingState />}
      {error && <div className="mt-4"><ErrorBanner message={error} /></div>}
      {request && (
        <div className="mt-4 rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
          <InfoRow label={tp("console.assayRequestId")} value={request.id} mono />
          <InfoRow label={tp("console.assayAssetId")} value={request.assetId} mono />
          <InfoRow label={tp("console.assayType")} value={humanizeEnum(request.assayType)} />
          <InfoRow label={tp("status")} value={<StatusPill status={request.status} />} />
          <InfoRow label={tp("created_date")} value={formatDate(request.createdAt)} />
        </div>
      )}
    </Panel>
  );
}

function SubmitResultCard() {
  const { tp } = useLanguage();
  const action = useAction();
  const [requestId, setRequestId] = useState("");
  const [resultJson, setResultJson] = useState("");
  const [certificateHash, setCertificateHash] = useState("");
  const [created, setCreated] = useState<AssayResult | null>(null);

  return (
    <Panel title={tp("console.assaySubmitResult")}>
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          void action.run(async () => {
            let result: Record<string, unknown>;
            try {
              result = resultJson.trim() ? JSON.parse(resultJson) : {};
            } catch {
              throw new Error(tp("console.invalidJson"));
            }
            const createdResult = await apiPost<AssayResult>(`/labs/assay-requests/${encodeURIComponent(requestId.trim())}/results`, {
              result,
              certificateHash: certificateHash.trim() || undefined,
            });
            setCreated(createdResult);
          }, tp("console.assayResultCreated"));
        }}
      >
        <FormField label={tp("console.assayRequestId")} required>
          <Input tone="dark" dir="ltr" value={requestId} onChange={(e) => setRequestId(e.target.value)} />
        </FormField>
        <FormField label={tp("console.assayResultJson")}>
          <textarea
            dir="ltr"
            className="min-h-24 w-full rounded-xl border border-ink-600 bg-ink-750 px-3.5 py-2 font-mono text-xs text-white placeholder:text-ink-300 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
            placeholder='{"purity": "999.9", "weight": "100"}'
            value={resultJson}
            onChange={(e) => setResultJson(e.target.value)}
          />
        </FormField>
        <FormField label={tp("console.assayCertHash")}>
          <Input tone="dark" dir="ltr" value={certificateHash} onChange={(e) => setCertificateHash(e.target.value)} />
        </FormField>
        {action.error && <p className="rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger-light">{action.error}</p>}
        {action.notice && <SuccessBanner message={action.notice} />}
        {created && (
          <div className="rounded-xl border border-white/8 bg-surface-dark-deep p-3 text-xs text-ink-200">
            <InfoRow label={tp("console.assayRequestId")} value={created.id} mono />
            <InfoRow label={tp("status")} value={created.status} />
          </div>
        )}
        <div className="flex justify-end">
          <Button type="submit" variant="accent" disabled={action.busy}>{tp("console.submit")}</Button>
        </div>
      </form>
    </Panel>
  );
}

function AssetResultsCard() {
  const { tp } = useLanguage();
  const [assetId, setAssetId] = useState("");
  const [results, setResults] = useState<AssayResult[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [approveId, setApproveId] = useState("");
  const action = useAction();

  const load = async () => {
    const value = assetId.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      setResults(await apiGet<AssayResult[]>(`/labs/assets/${encodeURIComponent(value)}/results`));
    } catch (err) {
      setResults(null);
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel title={tp("console.assayAssetResults")}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.assetId")} value={assetId} onChange={(e) => setAssetId(e.target.value)} />
        <Button variant="accent" disabled={busy} onClick={() => void load()}>
          {tp("console.assayLoadResults")}
        </Button>
      </div>
      {busy && <LoadingState />}
      {error && <div className="mt-4"><ErrorBanner message={error} /></div>}
      {results && (
        <div className="mt-4 space-y-2">
          {results.length ? (
            results.map((result) => (
              <div key={result.id} className="rounded-xl border border-white/8 bg-surface-dark-deep p-3 text-xs text-ink-200">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono">{result.id.slice(0, 8)}</span>
                  <StatusPill status={result.status} />
                </div>
                <div className="mt-2"><JsonBlock value={result.result} /></div>
                <p className="mt-1 text-ink-400">{formatDate(result.createdAt)}</p>
              </div>
            ))
          ) : (
            <EmptyState message={tp("console.assayNoResults")} />
          )}
        </div>
      )}
      <div className="mt-5 rounded-xl border border-white/8 bg-surface-dark-deep p-4">
        <h3 className="mb-3 text-sm font-semibold text-white">{tp("console.assayApprove")}</h3>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.assayApproveId")} value={approveId} onChange={(e) => setApproveId(e.target.value)} />
          <Button
            disabled={!approveId.trim() || action.busy}
            onClick={() =>
              void action.run(async () => {
                await apiPost(`/labs/results/${encodeURIComponent(approveId.trim())}/approve`);
                setApproveId("");
              }, tp("console.assayApproved"))
            }
          >
            {tp("console.approve")}
          </Button>
        </div>
        {action.error && <div className="mt-3"><ErrorBanner message={action.error} /></div>}
        {action.notice && <div className="mt-3"><SuccessBanner message={action.notice} /></div>}
      </div>
    </Panel>
  );
}
