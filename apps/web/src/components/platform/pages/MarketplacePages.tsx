"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Button, Input, Select } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  apiGet,
  apiPost,
  type Listing,
  type Negotiation,
  type Paginated,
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

export function MarketplacePage() {
  const { tp } = useLanguage();
  const listings = useApiData(() => apiGet<Paginated<Listing>>("/marketplace/listings?page=1&limit=50"), []);
  const create = useAction();
  const [form, setForm] = useState({ assetId: "", price: "", currency: "USD", listingType: "FIXED", description: "" });

  const columns: DataTableColumn<Listing>[] = [
    { key: "id", header: "ID", render: (row) => <span className="font-mono text-xs">{shortId(row.id)}</span> },
    { key: "assetId", header: tp("mpAssetId"), render: (row) => <span className="font-mono text-xs">{shortId(row.assetId)}</span> },
    { key: "price", header: tp("price"), render: (row) => <span dir="ltr">{row.price.toLocaleString()} {row.currency}</span> },
    { key: "listingType", header: tp("mpListingType"), render: (row) => humanizeEnum(row.listingType) },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("marketplace")} description={tp("console.mpDesc")} />
      <Panel title={tp("console.mpCreateListing")}>
        <form
          className="grid gap-4 sm:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            void create.run(async () => {
              const price = Number(form.price);
              if (!form.assetId.trim() || !price || price <= 0) throw new Error(tp("console.requiredFields"));
              await apiPost("/marketplace/listings", {
                assetId: form.assetId.trim(),
                price,
                currency: form.currency,
                listingType: form.listingType,
                description: form.description.trim() || undefined,
              });
              setForm((f) => ({ ...f, assetId: "", price: "", description: "" }));
              listings.reload();
            }, tp("console.mpListingCreated"));
          }}
        >
          <FormField label={tp("mpAssetId")} required>
            <Input tone="dark" dir="ltr" value={form.assetId} onChange={(e) => setForm((f) => ({ ...f, assetId: e.target.value }))} />
          </FormField>
          <FormField label={tp("price")} required>
            <Input tone="dark" type="number" min="0" dir="ltr" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
          </FormField>
          <FormField label={tp("currency")}>
            <Select tone="dark" value={form.currency} onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}>
              <option value="USD">USD</option>
              <option value="JOD">JOD</option>
              <option value="AED">AED</option>
            </Select>
          </FormField>
          <FormField label={tp("mpListingType")}>
            <Select tone="dark" value={form.listingType} onChange={(e) => setForm((f) => ({ ...f, listingType: e.target.value }))}>
              <option value="FIXED">FIXED</option>
              <option value="AUCTION">AUCTION</option>
            </Select>
          </FormField>
          <FormField label={tp("mpListingDesc")}>
            <Input tone="dark" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          </FormField>
          <div className="flex items-end">
            <Button type="submit" variant="accent" disabled={create.busy}>{tp("console.submit")}</Button>
          </div>
        </form>
        {create.error && <div className="mt-4"><ErrorBanner message={create.error} /></div>}
        {create.notice && <div className="mt-4"><SuccessBanner message={create.notice} /></div>}
      </Panel>

      <Panel title={tp("console.mpListings")} className="mt-6">
        <DataTable columns={columns} rows={listings.data?.data ?? []} rowKey={(row) => row.id} loading={listings.loading} error={listings.error} onRetry={listings.reload} emptyMessage={tp("console.mpNoListings")} />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Offers
// ---------------------------------------------------------------------------

export function OffersPage() {
  const { tp } = useLanguage();
  const [listingId, setListingId] = useState("");
  const [listing, setListing] = useState<Listing | null>(null);
  const [busy, setBusy] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const offer = useAction();
  const accept = useAction();
  const [offerForm, setOfferForm] = useState({ amount: "", message: "" });
  const [acceptId, setAcceptId] = useState("");

  const loadListing = async () => {
    const value = listingId.trim();
    if (!value) return;
    setBusy(true);
    setLookupError(null);
    try {
      setListing(await apiGet<Listing>(`/marketplace/listings/${encodeURIComponent(value)}`));
    } catch (err) {
      setListing(null);
      setLookupError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title={tp("offers")} description={tp("console.mpOfferOps")} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={tp("console.mpMakeOffer")}>
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              void offer.run(async () => {
                if (!listingId.trim() || !Number(offerForm.amount)) throw new Error(tp("console.requiredFields"));
                await apiPost(`/marketplace/listings/${encodeURIComponent(listingId.trim())}/offers`, {
                  amount: Number(offerForm.amount),
                  message: offerForm.message.trim() || undefined,
                });
                setOfferForm((f) => ({ ...f, amount: "", message: "" }));
              }, tp("console.mpOfferSent"));
            }}
          >
            <FormField label={tp("mpListingId")} required>
              <Input tone="dark" dir="ltr" value={listingId} onChange={(e) => setListingId(e.target.value)} />
            </FormField>
            <FormField label={tp("mpOfferAmount")} required>
              <Input tone="dark" type="number" min="0" dir="ltr" value={offerForm.amount} onChange={(e) => setOfferForm((f) => ({ ...f, amount: e.target.value }))} />
            </FormField>
            <FormField label={tp("mpOfferMessage")}>
              <Input tone="dark" value={offerForm.message} onChange={(e) => setOfferForm((f) => ({ ...f, message: e.target.value }))} />
            </FormField>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="accent" disabled={offer.busy}>{tp("console.submit")}</Button>
              <Button type="button" variant="secondary" disabled={busy} onClick={() => void loadListing()}>
                <Search className="h-4 w-4" />
                {tp("console.mpLoad")}
              </Button>
            </div>
            {offer.error && <p className="rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger-light">{offer.error}</p>}
            {offer.notice && <SuccessBanner message={offer.notice} />}
          </form>
          {lookupError && <div className="mt-3"><ErrorBanner message={lookupError} /></div>}
          {listing && (
            <div className="mt-4 rounded-xl border border-white/8 bg-surface-dark-deep p-4 text-sm">
              <InfoRow label={tp("mpListingId")} value={listing.id} mono />
              <InfoRow label={tp("mpAssetId")} value={shortId(listing.assetId)} mono />
              <InfoRow label={tp("price")} value={`${listing.price.toLocaleString()} ${listing.currency}`} />
              <InfoRow label={tp("status")} value={<StatusPill status={listing.status} />} />
            </div>
          )}
        </Panel>

        <Panel title={tp("console.mpAcceptOffer")}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input tone="dark" dir="ltr" className="flex-1 font-mono" placeholder={tp("console.mpOfferId")} value={acceptId} onChange={(e) => setAcceptId(e.target.value)} />
            <Button
              variant="accent"
              disabled={!acceptId.trim() || accept.busy}
              onClick={() =>
                void accept.run(async () => {
                  await apiPost(`/marketplace/offers/${encodeURIComponent(acceptId.trim())}/accept`);
                  setAcceptId("");
                }, tp("console.mpOfferAccepted"))
              }
            >
              {tp("console.mpAcceptOffer")}
            </Button>
          </div>
          {accept.error && <div className="mt-3"><ErrorBanner message={accept.error} /></div>}
          {accept.notice && <div className="mt-3"><SuccessBanner message={accept.notice} /></div>}
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Negotiations
// ---------------------------------------------------------------------------

export function NegotiationsPage() {
  const { tp } = useLanguage();
  const [offerId, setOfferId] = useState("");
  const [rounds, setRounds] = useState<Negotiation[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const create = useAction();
  const [form, setForm] = useState({ price: "", message: "" });

  const load = async () => {
    const value = offerId.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      setRounds(await apiGet<Negotiation[]>(`/marketplace/offers/${encodeURIComponent(value)}/negotiations`));
    } catch (err) {
      setRounds(null);
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  const columns: DataTableColumn<Negotiation>[] = [
    { key: "round", header: tp("console.round"), render: (row) => <span className="font-mono">{row.round}</span> },
    { key: "actorId", header: tp("console.auditActor"), render: (row) => <span className="font-mono text-xs">{shortId(row.actorId)}</span> },
    { key: "price", header: tp("console.mpNegotiationPrice"), render: (row) => <span dir="ltr">{row.price.toLocaleString()} {row.currency}</span> },
    { key: "message", header: tp("console.mpNegotiationMessage"), render: (row) => row.message ?? "—" },
    { key: "status", header: tp("status"), render: (row) => <StatusPill status={row.status} /> },
    { key: "createdAt", header: tp("created_date"), render: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div>
      <PageHeader title={tp("negotiations")} description={tp("console.mpNegotiations")} />
      <Panel title={tp("console.mpNegotiate")}>
        <div className="grid gap-4 sm:grid-cols-3">
          <FormField label={tp("console.mpOfferId")} required>
            <Input tone="dark" dir="ltr" value={offerId} onChange={(e) => setOfferId(e.target.value)} />
          </FormField>
          <FormField label={tp("console.mpNegotiationPrice")} required>
            <Input tone="dark" type="number" min="0" dir="ltr" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
          </FormField>
          <FormField label={tp("console.mpNegotiationMessage")}>
            <Input tone="dark" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
          </FormField>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant="accent"
            disabled={create.busy}
            onClick={() =>
              void create.run(async () => {
                if (!offerId.trim() || !Number(form.price)) throw new Error(tp("console.requiredFields"));
                await apiPost(`/marketplace/offers/${encodeURIComponent(offerId.trim())}/negotiate`, {
                  price: Number(form.price),
                  message: form.message.trim() || undefined,
                });
                setForm((f) => ({ ...f, price: "", message: "" }));
                await load();
              }, tp("console.mpNegotiationCreated"))
            }
          >
            {tp("console.mpNegotiate")}
          </Button>
          <Button variant="secondary" disabled={busy} onClick={() => void load()}>
            <Search className="h-4 w-4" />
            {tp("console.mpLoad")}
          </Button>
        </div>
        {create.error && <div className="mt-3"><ErrorBanner message={create.error} /></div>}
        {create.notice && <div className="mt-3"><SuccessBanner message={create.notice} /></div>}
      </Panel>

      <Panel title={tp("console.mpNegotiations")} className="mt-6">
        {busy ? (
          <LoadingState />
        ) : error ? (
          <ErrorBanner message={error} onRetry={load} />
        ) : rounds ? (
          rounds.length ? (
            <DataTable columns={columns} rows={rounds} rowKey={(row) => row.id} />
          ) : (
            <EmptyState message={tp("console.mpNoNegotiations")} />
          )
        ) : (
          <EmptyState message={tp("console.mpNoNegotiations")} />
        )}
      </Panel>
    </div>
  );
}
