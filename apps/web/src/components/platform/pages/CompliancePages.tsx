"use client";

import React, { useState } from "react";
import { LogOut, RefreshCw, Search, ShieldCheck } from "lucide-react";
import { Button, Input, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePlatformAuth } from "../PlatformAuthProvider";
import { apiGet, apiPost, type ComplianceCheck, type KycProfile, type SessionRecord } from "../client";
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

// ---------------------------------------------------------------------------
// Compliance checks
// ---------------------------------------------------------------------------

const CHECK_TYPES = ["AML", "SANCTIONS", "PEP", "ADVERSE_MEDIA", "KYC"];

export function CompliancePage() {
  const { tp } = useLanguage();
  const pending = useApiData(() => apiGet<ComplianceCheck[]>("/compliance/checks/pending"), []);
  const run = useAction();
  const resolve = useAction();
  const [form, setForm] = useState({ entityType: "user", entityId: "", checkType: "AML" });
  const [resolveForm, setResolveForm] = useState({ id: "", status: "CLEAR", riskLevel: "LOW", result: "" });

  const columns: DataTableColumn<ComplianceCheck>[] = [
    { key: "id", header: "ID", render: (row) => <span className="font-mono text-xs">{shortId(row.id)}</span> },
    { key: "entityType", header: tp("console.compEntityType"), render: (row) => humanizeEnum(row.entityType) },
    { key: "entityId", header: tp("console.compEntityId"), render: (row) => <span className="font-mono text-xs">{shortId(row.entityId)}</span> },
    { key: "checkType", header: tp("console.compCheckType"), render: (row) => humanizeEnum(row.checkType) },
    { key: "riskLevel", header: tp("console.compRiskLevel"), render: (row) => <StatusPill status={row.riskLevel} /> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("compliance")} description={tp("console.compChecksDesc")} />

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.compRunCheck")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void run.run(async () => {
                if (!form.entityId.trim()) throw new Error(tp("console.requiredFields"));
                await apiPost("/compliance/checks", form);
                setForm((f) => ({ ...f, entityId: "" }));
                pending.reload();
              }, tp("console.compCheckCreated"));
            }}
          >
            <FormField label={tp("console.compEntityType")}>
              <Select tone="dark" value={form.entityType} onChange={(e) => setForm((f) => ({ ...f, entityType: e.target.value }))}>
                <option value="user">{humanizeEnum("user")}</option>
                <option value="organization">{humanizeEnum("organization")}</option>
                <option value="asset">{humanizeEnum("asset")}</option>
              </Select>
            </FormField>
            <FormField label={tp("console.compEntityId")} required>
              <Input tone="dark" dir="ltr" value={form.entityId} onChange={(e) => setForm((f) => ({ ...f, entityId: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.compCheckType")}>
              <Select tone="dark" value={form.checkType} onChange={(e) => setForm((f) => ({ ...f, checkType: e.target.value }))}>
                {CHECK_TYPES.map((t) => <option key={t} value={t}>{humanizeEnum(t)}</option>)}
              </Select>
            </FormField>
            <div className="flex items-end">
              <Button type="submit" variant="accent" disabled={run.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
          {run.error && <div className="mt-3"><ErrorBanner message={run.error} /></div>}
          {run.notice && <div className="mt-3"><SuccessBanner message={run.notice} /></div>}
        </Panel>

        <Panel title={tp("console.compResolve")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void resolve.run(async () => {
                if (!resolveForm.id.trim()) throw new Error(tp("console.requiredFields"));
                await apiPost(`/compliance/checks/${encodeURIComponent(resolveForm.id.trim())}/resolve`, {
                  status: resolveForm.status,
                  riskLevel: resolveForm.riskLevel,
                  result: resolveForm.result.trim() || undefined,
                });
                setResolveForm((f) => ({ ...f, id: "", result: "" }));
                pending.reload();
              }, tp("console.compResolved"));
            }}
          >
            <FormField label={tp("console.compResolveStatus")}>
              <Select tone="dark" value={resolveForm.status} onChange={(e) => setResolveForm((f) => ({ ...f, status: e.target.value }))}>
                <option value="CLEAR">CLEAR</option>
                <option value="FLAGGED">FLAGGED</option>
                <option value="BLOCKED">BLOCKED</option>
              </Select>
            </FormField>
            <FormField label={tp("console.compRiskLevel")}>
              <Select tone="dark" value={resolveForm.riskLevel} onChange={(e) => setResolveForm((f) => ({ ...f, riskLevel: e.target.value }))}>
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
              </Select>
            </FormField>
            <FormField label={tp("console.compResolveResult")}>
              <Input tone="dark" dir="ltr" placeholder="ID" value={resolveForm.id} onChange={(e) => setResolveForm((f) => ({ ...f, id: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.result")}>
              <Input tone="dark" value={resolveForm.result} onChange={(e) => setResolveForm((f) => ({ ...f, result: e.target.value }))} />
            </FormField>
            <div className="flex items-end sm:col-span-2">
              <Button type="submit" variant="accent" disabled={resolve.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
          {resolve.error && <div className="mt-3"><ErrorBanner message={resolve.error} /></div>}
          {resolve.notice && <div className="mt-3"><SuccessBanner message={resolve.notice} /></div>}
        </Panel>
      </div>

      <Panel title={tp("console.compNoPending", "Pending checks")} className="mt-6">
        {pending.loading ? (
          <LoadingState />
        ) : pending.error ? (
          <ErrorBanner message={pending.error} onRetry={pending.reload} />
        ) : (pending.data ?? []).length ? (
          <DataTable columns={columns} rows={pending.data ?? []} rowKey={(row) => row.id} />
        ) : (
          <EmptyState message={tp("console.compNoPending")} />
        )}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// KYC
// ---------------------------------------------------------------------------

export function KycPage() {
  const { tp } = useLanguage();
  const submit = useAction();
  const review = useAction();
  const docs = useAction();
  const [submitForm, setSubmitForm] = useState({ organizationId: "", level: "L1" });
  const [lookupId, setLookupId] = useState("");
  const [profile, setProfile] = useState<KycProfile | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reviewForm, setReviewForm] = useState({ status: "APPROVED", reason: "" });
  const [docForm, setDocForm] = useState({ documentType: "NATIONAL_ID", fileUrl: "", fileHash: "" });

  const load = async () => {
    const value = lookupId.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      setProfile(await apiGet<KycProfile>(`/compliance/kyc/${encodeURIComponent(value)}`));
    } catch (err) {
      setProfile(null);
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title={tp("kyc")} description={tp("console.compKycDesc")} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.compKycSubmit")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void submit.run(async () => {
                await apiPost("/compliance/kyc", { organizationId: submitForm.organizationId.trim() || undefined, level: submitForm.level });
                setSubmitForm((f) => ({ ...f, organizationId: "" }));
              }, tp("console.compKycCreated"));
            }}
          >
            <FormField label={tp("console.compOrgId")}>
              <Input tone="dark" dir="ltr" value={submitForm.organizationId} onChange={(e) => setSubmitForm((f) => ({ ...f, organizationId: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.compLevel")}>
              <Select tone="dark" value={submitForm.level} onChange={(e) => setSubmitForm((f) => ({ ...f, level: e.target.value }))}>
                <option value="L1">L1</option>
                <option value="L2">L2</option>
                <option value="L3">L3</option>
              </Select>
            </FormField>
            <div className="flex items-end">
              <Button type="submit" variant="accent" disabled={submit.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
          {submit.error && <div className="mt-3"><ErrorBanner message={submit.error} /></div>}
          {submit.notice && <div className="mt-3"><SuccessBanner message={submit.notice} /></div>}
        </Panel>

        <Panel title={tp("console.compKycLoad")}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.compKycId")} value={lookupId} onChange={(e) => setLookupId(e.target.value)} />
            <Button variant="accent" disabled={busy} onClick={() => void load()}>
              <Search className="h-4 w-4" />
              {tp("console.search")}
            </Button>
          </div>
          {busy && <LoadingState />}
          {error && <div className="mt-4"><ErrorBanner message={error} /></div>}
          {profile && (
            <div className="mt-4 rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
              <InfoRow label={tp("console.compKycId")} value={profile.id} mono />
              <InfoRow label={tp("console.compLevel")} value={profile.level} />
              <InfoRow label={tp("status")} value={<StatusPill status={profile.status} />} />
              <InfoRow label={tp("console.compOrgId")} value={profile.organizationId ? shortId(profile.organizationId) : "—"} />
              <InfoRow label={tp("created_date")} value={formatDate(profile.createdAt)} />
            </div>
          )}
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.compKycReview")}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label={tp("console.compKycId")} required>
              <Input tone="dark" dir="ltr" value={lookupId} onChange={(e) => setLookupId(e.target.value)} placeholder={tp("console.compKycId")} />
            </FormField>
            <FormField label={tp("console.compKycReason")}>
              <Input tone="dark" value={reviewForm.reason} onChange={(e) => setReviewForm((f) => ({ ...f, reason: e.target.value }))} />
            </FormField>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              variant="accent"
              disabled={!lookupId.trim() || review.busy}
              onClick={() =>
                void review.run(async () => {
                  await apiPost(`/compliance/kyc/${encodeURIComponent(lookupId.trim())}/review`, { status: "APPROVED", reason: reviewForm.reason.trim() || undefined });
                  setReviewForm((f) => ({ ...f, reason: "" }));
                }, tp("console.compKycReviewed"))
              }
            >
              {tp("console.approve")}
            </Button>
            <Button
              variant="secondary"
              disabled={!lookupId.trim() || review.busy}
              onClick={() =>
                void review.run(async () => {
                  await apiPost(`/compliance/kyc/${encodeURIComponent(lookupId.trim())}/review`, { status: "REJECTED", reason: reviewForm.reason.trim() || undefined });
                }, tp("console.compKycReviewed"))
              }
            >
              {tp("console.reject")}
            </Button>
          </div>
          {review.error && <div className="mt-3"><ErrorBanner message={review.error} /></div>}
          {review.notice && <div className="mt-3"><SuccessBanner message={review.notice} /></div>}
        </Panel>

        <Panel title={tp("console.compKycAddDoc")}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              void docs.run(async () => {
                if (!lookupId.trim() || !docForm.fileUrl.trim()) throw new Error(tp("console.requiredFields"));
                await apiPost(`/compliance/kyc/${encodeURIComponent(lookupId.trim())}/documents`, {
                  documentType: docForm.documentType,
                  fileUrl: docForm.fileUrl.trim(),
                  fileHash: docForm.fileHash.trim() || undefined,
                });
                setDocForm((f) => ({ ...f, fileUrl: "", fileHash: "" }));
              }, tp("console.compDocAdded"));
            }}
          >
            <FormField label={tp("console.compDocType")}>
              <Select tone="dark" value={docForm.documentType} onChange={(e) => setDocForm((f) => ({ ...f, documentType: e.target.value }))}>
                <option value="NATIONAL_ID">NATIONAL_ID</option>
                <option value="PASSPORT">PASSPORT</option>
                <option value="COMMERCIAL_REGISTRY">COMMERCIAL_REGISTRY</option>
                <option value="TAX_CERTIFICATE">TAX_CERTIFICATE</option>
              </Select>
            </FormField>
            <FormField label={tp("console.compDocUrl")} required>
              <Input tone="dark" dir="ltr" value={docForm.fileUrl} onChange={(e) => setDocForm((f) => ({ ...f, fileUrl: e.target.value }))} />
            </FormField>
            <FormField label={tp("console.compDocHash")}>
              <Input tone="dark" dir="ltr" value={docForm.fileHash} onChange={(e) => setDocForm((f) => ({ ...f, fileHash: e.target.value }))} />
            </FormField>
            <div className="flex items-end">
              <Button type="submit" variant="accent" disabled={docs.busy}>{tp("console.submit")}</Button>
            </div>
          </form>
          {docs.error && <div className="mt-3"><ErrorBanner message={docs.error} /></div>}
          {docs.notice && <div className="mt-3"><SuccessBanner message={docs.notice} /></div>}
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Security (active sessions)
// ---------------------------------------------------------------------------

export function SecurityPage() {
  const { tp } = useLanguage();
  const sessions = useApiData(() => apiGet<SessionRecord[]>("/auth/sessions"), []);
  const revoke = useAction();
  const logoutAll = useAction();
  const { signOut } = usePlatformAuth();

  const columns: DataTableColumn<SessionRecord>[] = [
    { key: "id", header: "ID", render: (row) => <span className="font-mono text-xs">{shortId(row.id)}</span> },
    { key: "userAgent", header: tp("console.userAgent"), render: (row) => row.userAgent ? <span className="block max-w-52 truncate">{row.userAgent}</span> : "—" },
    { key: "ip", header: "IP", render: (row) => <span className="font-mono text-xs" dir="ltr">{row.ip ?? "—"}</span> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
    {
      key: "actions",
      header: tp("actions"),
      render: (row) => (
        <Button
          size="sm"
          variant="secondary"
          disabled={revoke.busy}
          onClick={() => void revoke.run(async () => { await apiPost(`/auth/sessions/${row.id}/revoke`); sessions.reload(); }, tp("console.securityRevoked"))}
        >
          {tp("console.securityRevoke")}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title={tp("security")} description={tp("console.securityDesc")} />
      <Panel
        title={tp("console.securitySessions", "Active sessions")}
        actions={
          <Button
            variant="secondary"
            size="sm"
            disabled={logoutAll.busy}
            onClick={() =>
              void logoutAll.run(async () => {
                await apiPost("/auth/logout-all");
                await signOut();
              }, tp("console.securityLogoutAll"))
            }
          >
            <LogOut className="h-3.5 w-3.5" />
            {tp("console.securityLogoutAll")}
          </Button>
        }
      >
        {sessions.loading ? (
          <LoadingState />
        ) : sessions.error ? (
          <ErrorBanner message={sessions.error} onRetry={sessions.reload} />
        ) : (sessions.data ?? []).length ? (
          <DataTable columns={columns} rows={sessions.data ?? []} rowKey={(row) => row.id} />
        ) : (
          <EmptyState message={tp("console.securityNoSessions")} />
        )}
        {revoke.error && <div className="mt-3"><ErrorBanner message={revoke.error} /></div>}
        {revoke.notice && <div className="mt-3"><SuccessBanner message={revoke.notice} /></div>}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------

export function SettingsPage() {
  const { tp } = useLanguage();
  const { user, refreshUser } = usePlatformAuth();
  const action = useAction();

  return (
    <div>
      <PageHeader title={tp("settings")} description={tp("console.settingsDesc")} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.settingsAccount")}>
          {user && (
            <div className="text-sm">
              <InfoRow label={tp("name")} value={`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || "—"} />
              <InfoRow label={tp("email")} value={user.email} mono />
              <InfoRow label={tp("console.shellRole")} value={user.roles.join(", ") || "—"} />
              <InfoRow label={tp("console.permissionsLabel", "Permissions")} value={user.permissions.slice(0, 8).join(", ") || "—"} />
              <InfoRow label={tp("console.organizationId")} value={user.organizationId ? shortId(user.organizationId) : "—"} mono />
            </div>
          )}
          <Button variant="secondary" size="sm" className="mt-4" disabled={action.busy} onClick={() => void action.run(async () => { await refreshUser(); }, tp("console.settingsRefreshProfile"))}>
            <RefreshCw className="h-3.5 w-3.5" />
            {tp("console.settingsRefreshProfile")}
          </Button>
          {action.notice && <div className="mt-3"><SuccessBanner message={action.notice} /></div>}
          {action.error && <div className="mt-3"><ErrorBanner message={action.error} /></div>}
        </Panel>

        <Panel title={tp("console.settingsLanguage")}>
          <p className="text-sm text-ink-300">{tp("console.settingsLanguageNote")}</p>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
            <ShieldCheck className="h-4 w-4 text-brand-gold-accent" />
            <p className="text-xs text-ink-300">{tp("console.settingsSessionNote")}</p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
