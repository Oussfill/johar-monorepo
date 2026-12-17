"use client";

import React, { useMemo, useState } from "react";
import { Key, Search } from "lucide-react";
import { Button, Input, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  apiGet,
  apiPost,
  type AuditLog,
  type CrmCustomer,
  type ErpSupplier,
  type Organization,
  type OrganizationMember,
  type Paginated,
  type Permission,
  type Role,
  type UserRecord,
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
// Users
// ---------------------------------------------------------------------------

export function UsersPage() {
  const { tp } = useLanguage();
  const [query, setQuery] = useState("");
  const users = useApiData(() => apiGet<Paginated<UserRecord>>("/users?page=1&limit=100"), []);
  const roles = useApiData(() => apiGet<Role[]>("/rbac/roles"), []);
  const assign = useAction();
  const [assignForm, setAssignForm] = useState({ userId: "", roleId: "" });

  const filtered = useMemo(() => {
    const list = users.data?.data ?? [];
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (user) =>
        user.email.toLowerCase().includes(q) ||
        `${user.firstName} ${user.lastName}`.toLowerCase().includes(q)
    );
  }, [users.data, query]);

  const columns: DataTableColumn<UserRecord>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.firstName} {row.lastName}</span> },
    { key: "email", header: tp("email"), render: (row) => <span dir="ltr" className="text-xs">{row.email}</span> },
    { key: "active", header: tp("status"), render: (row) => <StatusPill status={row.isActive ? "ACTIVE" : "INACTIVE"} /> },
    { key: "lastLogin", header: tp("console.usersLastLogin"), render: (row) => formatDate(row.lastLoginAt) },
    { key: "joined", header: tp("console.usersJoined"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("users")} description={tp("console.usersDesc")} />
      <Panel
        title={tp("console.usersSearchPlaceholder")}
        actions={
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <Input tone="dark" className="ps-9" placeholder={tp("console.usersSearchPlaceholder")} value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        }
      >
        <DataTable columns={columns} rows={filtered} rowKey={(row) => row.id} loading={users.loading} error={users.error} onRetry={users.reload} emptyMessage={tp("console.usersNoUsers")} />
      </Panel>

      <Panel title={tp("console.usersAssignRole")} className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={tp("console.userId", "User ID")} required>
            <Input tone="dark" dir="ltr" value={assignForm.userId} onChange={(e) => setAssignForm((f) => ({ ...f, userId: e.target.value }))} />
          </FormField>
          <FormField label={tp("console.selectRole")}>
            <Select tone="dark" value={assignForm.roleId} onChange={(e) => setAssignForm((f) => ({ ...f, roleId: e.target.value }))}>
              <option value="">{tp("console.select")}</option>
              {(roles.data ?? []).map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
            </Select>
          </FormField>
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            variant="accent"
            disabled={!assignForm.userId.trim() || !assignForm.roleId || assign.busy}
            onClick={() =>
              void assign.run(async () => {
                await apiPost(`/rbac/users/${encodeURIComponent(assignForm.userId.trim())}/roles`, { roleId: assignForm.roleId });
                setAssignForm((f) => ({ ...f, roleId: "" }));
              }, tp("console.usersRoleAssigned"))
            }
          >
            {tp("console.submit")}
          </Button>
        </div>
        {assign.error && <div className="mt-3"><ErrorBanner message={assign.error} /></div>}
        {assign.notice && <div className="mt-3"><SuccessBanner message={assign.notice} /></div>}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Roles
// ---------------------------------------------------------------------------

export function RolesPage() {
  const { tp } = useLanguage();
  const roles = useApiData(() => apiGet<Role[]>("/rbac/roles"), []);
  const permissions = useApiData(() => apiGet<Permission[]>("/rbac/permissions"), []);
  const create = useAction();
  const assign = useAction();
  const [createForm, setCreateForm] = useState({ name: "", description: "" });
  const [editRoleId, setEditRoleId] = useState("");
  const [selectedPerms, setSelectedPerms] = useState<string[]>([]);

  const columns: DataTableColumn<Role>[] = [
    { key: "name", header: tp("role"), render: (row) => (
      <span className="flex items-center gap-2">
        <Key className="h-3.5 w-3.5 text-brand-gold-accent" />
        <span className="font-semibold text-white">{row.name}</span>
        {row.isSystem && <span className="rounded-full border border-brand-gold-accent/30 bg-brand-gold-accent/10 px-2 py-0.5 text-[10px] text-brand-gold-accent">{tp("console.rolesSystem")}</span>}
      </span>
    )},
    { key: "description", header: tp("description"), render: (row) => row.description ?? "—" },
    { key: "permissions", header: tp("console.rolesSelectPerms"), render: (row) => <span className="text-xs text-ink-300">{row.permissions?.length ?? 0}</span> },
    {
      key: "actions",
      header: tp("actions"),
      render: (row) => (
        <Button variant="secondary" size="sm" onClick={() => { setEditRoleId(row.id); setSelectedPerms((row.permissions ?? []).map((p) => p.name)); }}>
          {tp("console.rolesEdit")}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title={tp("roles")} description={tp("console.rolesDesc")} />
      <Panel title={tp("console.rolesCreate")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={tp("role_name")} required>
            <Input tone="dark" value={createForm.name} onChange={(e) => setCreateForm((f) => ({ ...f, name: e.target.value }))} />
          </FormField>
          <FormField label={tp("description")}>
            <Input tone="dark" value={createForm.description} onChange={(e) => setCreateForm((f) => ({ ...f, description: e.target.value }))} />
          </FormField>
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            variant="accent"
            disabled={!createForm.name.trim() || create.busy}
            onClick={() =>
              void create.run(async () => {
                await apiPost("/rbac/roles", { name: createForm.name.trim(), description: createForm.description.trim() || undefined });
                setCreateForm({ name: "", description: "" });
                roles.reload();
              }, tp("console.rolesCreated"))
            }
          >
            {tp("console.submit")}
          </Button>
        </div>
        {create.error && <div className="mt-3"><ErrorBanner message={create.error} /></div>}
        {create.notice && <div className="mt-3"><SuccessBanner message={create.notice} /></div>}
      </Panel>

      <Panel title={tp("console.rolesDesc")} className="mt-6">
        <DataTable columns={columns} rows={roles.data ?? []} rowKey={(row) => row.id} loading={roles.loading} error={roles.error} onRetry={roles.reload} emptyMessage={tp("console.rolesNoRoles")} />
      </Panel>

      {editRoleId && (
        <Panel title={tp("console.rolesAssignPerms")} className="mt-6">
          <p className="mb-4 text-xs text-ink-400">{tp("console.rolesEdit")}: {editRoleId}</p>
          {permissions.loading ? (
            <LoadingState />
          ) : permissions.error ? (
            <ErrorBanner message={permissions.error} onRetry={permissions.reload} />
          ) : (
            <>
              <div className="grid max-h-80 gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
                {(permissions.data ?? []).map((perm) => {
                  const checked = selectedPerms.includes(perm.name);
                  return (
                    <label key={perm.id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 text-xs text-ink-200 hover:bg-white/5">
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-brand-gold-accent"
                        checked={checked}
                        onChange={() =>
                          setSelectedPerms((prev) =>
                            checked ? prev.filter((name) => name !== perm.name) : [...prev, perm.name]
                          )
                        }
                      />
                      <span className="font-mono">{perm.name}</span>
                    </label>
                  );
                })}
              </div>
              <div className="mt-4 flex justify-end">
                <Button
                  variant="accent"
                  disabled={assign.busy}
                  onClick={() =>
                    void assign.run(async () => {
                      await apiPost(`/rbac/roles/${editRoleId}/permissions`, { permissions: selectedPerms });
                      roles.reload();
                    }, tp("console.rolesPermsAssigned"))
                  }
                >
                  {tp("console.save")}
                </Button>
              </div>
              {assign.error && <div className="mt-3"><ErrorBanner message={assign.error} /></div>}
              {assign.notice && <div className="mt-3"><SuccessBanner message={assign.notice} /></div>}
            </>
          )}
        </Panel>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Audit
// ---------------------------------------------------------------------------

export function AuditPage() {
  const { tp } = useLanguage();
  const [page, setPage] = useState(1);
  const audit = useApiData(() => apiGet<Paginated<AuditLog>>(`/audit/logs?page=${page}&limit=50`), [page]);

  const columns: DataTableColumn<AuditLog>[] = [
    { key: "action", header: tp("console.auditAction"), render: (row) => <span className="font-mono text-xs text-brand-gold-accent">{row.action}</span> },
    { key: "resource", header: tp("console.auditResource"), render: (row) => humanizeEnum(row.resource) },
    { key: "resourceId", header: tp("console.id"), render: (row) => (row.resourceId ? <span className="font-mono text-xs">{shortId(row.resourceId)}</span> : "—") },
    { key: "actor", header: tp("console.auditActor"), render: (row) => (row.actorId ? <span className="font-mono text-xs">{shortId(row.actorId)}</span> : "—") },
    { key: "time", header: tp("console.auditTime"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("audit")} description={tp("console.auditDesc")} />
      <Panel
        title={tp("console.auditLoad")}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>{tp("previous")}</Button>
            <span className="px-2 text-xs text-ink-400">{page}</span>
            <Button variant="secondary" size="sm" disabled={!audit.data || page * 50 >= audit.data.total} onClick={() => setPage((p) => p + 1)}>{tp("next")}</Button>
          </div>
        }
      >
        <DataTable columns={columns} rows={audit.data?.data ?? []} rowKey={(row) => row.id} loading={audit.loading} error={audit.error} onRetry={audit.reload} emptyMessage={tp("console.auditNoLogs")} />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Companies (organizations)
// ---------------------------------------------------------------------------

export function CompaniesPage() {
  const { tp } = useLanguage();
  const orgs = useApiData(() => apiGet<Paginated<Organization>>("/organizations?page=1&limit=100"), []);
  const create = useAction();
  const members = useAction();
  const [form, setForm] = useState({ name: "", nameAr: "", registrationNumber: "", taxId: "", country: "", city: "", address: "", phone: "", email: "", website: "" });
  const [membersOrgId, setMembersOrgId] = useState("");
  const [memberRows, setMemberRows] = useState<OrganizationMember[] | null>(null);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const columns: DataTableColumn<Organization>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "nameAr", header: tp("console.orgsNameAr"), render: (row) => row.nameAr ?? "—" },
    { key: "registrationNumber", header: tp("console.orgsRegNumber"), render: (row) => <span className="font-mono text-xs">{row.registrationNumber}</span> },
    { key: "country", header: tp("country"), render: (row) => row.country ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  const loadMembers = async () => {
    const value = membersOrgId.trim();
    if (!value) return;
    await members.run(async () => {
      setMemberRows(await apiGet<OrganizationMember[]>(`/organizations/${encodeURIComponent(value)}/members`));
    });
  };

  return (
    <div>
      <PageHeader title={tp("companies")} description={tp("console.orgsDesc")} />
      <Panel title={tp("console.orgsCreate")}>
        <form
          className="grid gap-4 sm:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            void create.run(async () => {
              if (!form.name.trim() || !form.registrationNumber.trim()) throw new Error(tp("console.requiredFields"));
              await apiPost("/organizations", { ...form, email: form.email.trim() || undefined });
              setForm({ name: "", nameAr: "", registrationNumber: "", taxId: "", country: "", city: "", address: "", phone: "", email: "", website: "" });
              orgs.reload();
            }, tp("console.orgsCreated"));
          }}
        >
          <FormField label={tp("name")} required>
            <Input tone="dark" value={form.name} onChange={set("name")} />
          </FormField>
          <FormField label={tp("console.orgsNameAr")}>
            <Input tone="dark" value={form.nameAr} onChange={set("nameAr")} />
          </FormField>
          <FormField label={tp("console.orgsRegNumber")} required>
            <Input tone="dark" dir="ltr" value={form.registrationNumber} onChange={set("registrationNumber")} />
          </FormField>
          <FormField label={tp("console.orgsTaxId")}>
            <Input tone="dark" dir="ltr" value={form.taxId} onChange={set("taxId")} />
          </FormField>
          <FormField label={tp("country")}>
            <Input tone="dark" value={form.country} onChange={set("country")} />
          </FormField>
          <FormField label={tp("city")}>
            <Input tone="dark" value={form.city} onChange={set("city")} />
          </FormField>
          <FormField label={tp("console.orgsAddress")}>
            <Input tone="dark" value={form.address} onChange={set("address")} />
          </FormField>
          <FormField label={tp("phone")}>
            <Input tone="dark" dir="ltr" value={form.phone} onChange={set("phone")} />
          </FormField>
          <FormField label={tp("email")}>
            <Input tone="dark" dir="ltr" type="email" value={form.email} onChange={set("email")} />
          </FormField>
          <FormField label={tp("console.orgsWebsite")}>
            <Input tone="dark" dir="ltr" value={form.website} onChange={set("website")} />
          </FormField>
          <div className="flex items-end sm:col-span-3">
            <Button type="submit" variant="accent" disabled={create.busy}>{tp("console.submit")}</Button>
          </div>
        </form>
        {create.error && <div className="mt-3"><ErrorBanner message={create.error} /></div>}
        {create.notice && <div className="mt-3"><SuccessBanner message={create.notice} /></div>}
      </Panel>

      <Panel title={tp("console.orgsDesc")} className="mt-6">
        <DataTable columns={columns} rows={orgs.data?.data ?? []} rowKey={(row) => row.id} loading={orgs.loading} error={orgs.error} onRetry={orgs.reload} emptyMessage={tp("console.orgsNoOrgs")} />
      </Panel>

      <Panel title={tp("console.orgMembers", "Organization members")} className="mt-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.orgId", "Organization ID")} value={membersOrgId} onChange={(e) => setMembersOrgId(e.target.value)} />
          <Button variant="accent" disabled={members.busy} onClick={() => void loadMembers()}>
            <Search className="h-4 w-4" />
            {tp("console.search")}
          </Button>
        </div>
        {members.error && <div className="mt-3"><ErrorBanner message={members.error} /></div>}
        {memberRows && (
          <div className="mt-4 space-y-2">
            {memberRows.length ? (
              memberRows.map((member) => (
                <div key={member.id} className="flex items-center justify-between rounded-lg border border-white/8 bg-surface-dark-deep px-3 py-2 text-sm">
                  <span className="font-mono text-xs">{shortId(member.userId)}</span>
                  <StatusPill status={member.role} />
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

// ---------------------------------------------------------------------------
// Customers
// ---------------------------------------------------------------------------

export function CustomersPage() {
  const { tp } = useLanguage();
  const customers = useApiData(() => apiGet<CrmCustomer[]>("/erp/crm/customers"), []);
  const create = useAction();
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", segment: "", notes: "" });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const columns: DataTableColumn<CrmCustomer>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "email", header: tp("email"), render: (row) => <span dir="ltr" className="text-xs">{row.email ?? "—"}</span> },
    { key: "company", header: tp("company"), render: (row) => row.company ?? "—" },
    { key: "segment", header: tp("console.segment"), render: (row) => row.segment ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  return (
    <div>
      <PageHeader title={tp("customers")} description={tp("console.customersDesc", "CRM customers and their segments.")} />
      <Panel title={tp("console.customerCreate", "Add customer")}>
        <form
          className="grid gap-4 sm:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            void create.run(async () => {
              if (!form.name.trim()) throw new Error(tp("console.requiredFields"));
              await apiPost("/erp/crm/customers", { ...form, email: form.email.trim() || undefined });
              setForm({ name: "", email: "", phone: "", company: "", segment: "", notes: "" });
              customers.reload();
            }, tp("console.done"));
          }}
        >
          <FormField label={tp("name")} required>
            <Input tone="dark" value={form.name} onChange={set("name")} />
          </FormField>
          <FormField label={tp("email")}>
            <Input tone="dark" dir="ltr" type="email" value={form.email} onChange={set("email")} />
          </FormField>
          <FormField label={tp("phone")}>
            <Input tone="dark" dir="ltr" value={form.phone} onChange={set("phone")} />
          </FormField>
          <FormField label={tp("company")}>
            <Input tone="dark" value={form.company} onChange={set("company")} />
          </FormField>
          <FormField label={tp("console.segment")}>
            <Input tone="dark" value={form.segment} onChange={set("segment")} />
          </FormField>
          <FormField label={tp("notes")}>
            <Input tone="dark" value={form.notes} onChange={set("notes")} />
          </FormField>
          <div className="flex items-end sm:col-span-3">
            <Button type="submit" variant="accent" disabled={create.busy}>{tp("console.submit")}</Button>
          </div>
        </form>
        {create.error && <div className="mt-3"><ErrorBanner message={create.error} /></div>}
        {create.notice && <div className="mt-3"><SuccessBanner message={create.notice} /></div>}
      </Panel>

      <Panel title={tp("customers")} className="mt-6">
        <DataTable columns={columns} rows={customers.data ?? []} rowKey={(row) => row.id} loading={customers.loading} error={customers.error} onRetry={customers.reload} />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Suppliers
// ---------------------------------------------------------------------------

export function SuppliersPage() {
  const { tp } = useLanguage();
  const suppliers = useApiData(() => apiGet<ErpSupplier[]>("/erp/suppliers"), []);
  const create = useAction();
  const [form, setForm] = useState({ name: "", contactName: "", email: "", phone: "", country: "", rating: "", notes: "" });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const columns: DataTableColumn<ErpSupplier>[] = [
    { key: "name", header: tp("name"), render: (row) => <span className="font-semibold text-white">{row.name}</span> },
    { key: "contactName", header: tp("console.suppliersContact"), render: (row) => row.contactName ?? "—" },
    { key: "email", header: tp("email"), render: (row) => <span dir="ltr" className="text-xs">{row.email ?? "—"}</span> },
    { key: "country", header: tp("country"), render: (row) => row.country ?? "—" },
    { key: "rating", header: tp("console.suppliersRating"), render: (row) => (row.rating != null ? <span className="font-mono">{row.rating}/5</span> : "—") },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
  ];

  return (
    <div>
      <PageHeader title={tp("suppliers")} description={tp("console.suppliersDesc")} />
      <Panel title={tp("console.suppliersCreate")}>
        <form
          className="grid gap-4 sm:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            void create.run(async () => {
              if (!form.name.trim()) throw new Error(tp("console.requiredFields"));
              await apiPost("/erp/suppliers", { ...form, rating: form.rating ? Number(form.rating) : undefined, email: form.email.trim() || undefined });
              setForm({ name: "", contactName: "", email: "", phone: "", country: "", rating: "", notes: "" });
              suppliers.reload();
            }, tp("console.suppliersCreated"));
          }}
        >
          <FormField label={tp("name")} required>
            <Input tone="dark" value={form.name} onChange={set("name")} />
          </FormField>
          <FormField label={tp("console.suppliersContact")}>
            <Input tone="dark" value={form.contactName} onChange={set("contactName")} />
          </FormField>
          <FormField label={tp("email")}>
            <Input tone="dark" dir="ltr" type="email" value={form.email} onChange={set("email")} />
          </FormField>
          <FormField label={tp("phone")}>
            <Input tone="dark" dir="ltr" value={form.phone} onChange={set("phone")} />
          </FormField>
          <FormField label={tp("country")}>
            <Input tone="dark" value={form.country} onChange={set("country")} />
          </FormField>
          <FormField label={tp("console.suppliersRating")}>
            <Input tone="dark" type="number" min="0" max="5" dir="ltr" value={form.rating} onChange={set("rating")} />
          </FormField>
          <FormField label={tp("notes")}>
            <Input tone="dark" value={form.notes} onChange={set("notes")} />
          </FormField>
          <div className="flex items-end sm:col-span-3">
            <Button type="submit" variant="accent" disabled={create.busy}>{tp("console.submit")}</Button>
          </div>
        </form>
        {create.error && <div className="mt-3"><ErrorBanner message={create.error} /></div>}
        {create.notice && <div className="mt-3"><SuccessBanner message={create.notice} /></div>}
      </Panel>

      <Panel title={tp("suppliers")} className="mt-6">
        <DataTable columns={columns} rows={suppliers.data ?? []} rowKey={(row) => row.id} loading={suppliers.loading} error={suppliers.error} onRetry={suppliers.reload} />
      </Panel>
    </div>
  );
}
