"use client";

/**
 * Typed client helpers for the JOHAR /platform console.
 * All calls go through platformFetch (token/refresh + envelope unwrapping).
 */
import { platformFetch } from "@/lib/platform-auth";

export interface Paginated<T> {
  data: T[];
  total: number;
}

export async function apiGet<T>(path: string): Promise<T> {
  return platformFetch<T>(path);
}

export async function apiPost<T>(
  path: string,
  body?: unknown
): Promise<T> {
  return platformFetch<T>(path, {
    method: "POST",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

export async function apiPatch<T>(
  path: string,
  body?: unknown
): Promise<T> {
  return platformFetch<T>(path, {
    method: "PATCH",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

// ---------------------------------------------------------------------------
// Shared entity shapes (loose, matching the API responses)
// ---------------------------------------------------------------------------

export interface Asset {
  id: string;
  joharId: string;
  type: string;
  subType?: string | null;
  weight: number;
  weightUnit?: string | null;
  purity?: string | null;
  karat?: string | null;
  serialNumber?: string | null;
  batchNumber?: string | null;
  origin?: string | null;
  originCountry?: string | null;
  ownerId?: string | null;
  currentLocationId?: string | null;
  status: string;
  description?: string | null;
  metadata?: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
}

export interface AssetEvent {
  id: string;
  assetId: string;
  eventType: string;
  fromState?: string | null;
  toState?: string | null;
  actorId?: string | null;
  metadata?: Record<string, unknown> | null;
  createdAt: string;
}

export interface DigitalPassport {
  id: string;
  assetId: string;
  version: number;
  verificationToken: string;
  contentHash?: string | null;
  status: string;
  createdAt: string;
}

export interface Laboratory {
  id: string;
  name: string;
  nameAr?: string | null;
  registrationNumber: string;
  country?: string | null;
  city?: string | null;
  status: string;
  createdAt: string;
}

export interface AssayRequest {
  id: string;
  assetId: string;
  laboratoryId: string;
  requestedBy: string;
  assayType: string;
  status: string;
  sampleCondition?: string | null;
  notes?: string | null;
  createdAt: string;
}

export interface AssayResult {
  id: string;
  assayRequestId: string;
  performedBy?: string | null;
  approvedBy?: string | null;
  result: Record<string, unknown>;
  status: string;
  certificateHash?: string | null;
  certificateUrl?: string | null;
  createdAt: string;
}

export interface Warehouse {
  id: string;
  name: string;
  nameAr?: string | null;
  organizationId: string;
  country: string;
  city?: string | null;
  securityLevel?: string;
  status: string;
  createdAt: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  originWarehouseId: string;
  destinationWarehouseId: string;
  carrierId?: string | null;
  status: string;
  estimatedArrival?: string | null;
  actualArrival?: string | null;
  insuranceValue?: number | null;
  notes?: string | null;
  createdAt: string;
}

export interface CustodyVault {
  id: string;
  organizationId: string;
  name: string;
  location?: string | null;
  country?: string | null;
  supervisorId?: string | null;
  status: string;
  createdAt: string;
}

export interface CustodyTransferRequest {
  id: string;
  organizationId: string;
  assetId: string;
  requesterId: string;
  fromVaultId: string;
  toVaultId: string;
  reason?: string | null;
  requiresDualAuth: boolean;
  status: string;
  approverId?: string | null;
  approvedAt?: string | null;
  createdAt: string;
}

export interface CustodyEvent {
  id: string;
  assetId: string;
  eventType: string;
  fromCustodianId?: string | null;
  toCustodianId?: string | null;
  fromLocationId?: string | null;
  toLocationId?: string | null;
  authorizedById?: string | null;
  reason?: string | null;
  signatureHash?: string | null;
  createdAt: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  transactionId: string;
  issuerId: string;
  recipientId: string;
  subtotal: number;
  tax: number;
  fees: number;
  total: number;
  currency: string;
  status: string;
  dueDate?: string | null;
  createdAt: string;
}

export interface Payment {
  id: string;
  paymentNumber: string;
  invoiceId: string;
  payerId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  status: string;
  externalTransactionId?: string | null;
  createdAt: string;
}

export interface LedgerEntry {
  id: string;
  accountId: string;
  type: string;
  amount: number;
  currency: string;
  referenceType?: string | null;
  referenceId?: string | null;
  description?: string | null;
  createdAt: string;
}

export interface Listing {
  id: string;
  assetId: string;
  sellerId: string;
  price: number;
  currency: string;
  listingType: string;
  status: string;
  description?: string | null;
  expiresAt?: string | null;
  createdAt: string;
}

export interface Offer {
  id: string;
  listingId: string;
  buyerId: string;
  amount: number;
  currency: string;
  status: string;
  message?: string | null;
  createdAt: string;
}

export interface Negotiation {
  id: string;
  offerId: string;
  round: number;
  actorId: string;
  price: number;
  currency: string;
  message?: string | null;
  status: string;
  createdAt: string;
}

export interface MarketplaceTransaction {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  assetId: string;
  amount: number;
  currency: string;
  status: string;
  offerId?: string | null;
  createdAt: string;
}

export interface KycProfile {
  id: string;
  userId: string;
  organizationId?: string | null;
  status: string;
  level: string;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  rejectionReason?: string | null;
  createdAt: string;
}

export interface ComplianceCheck {
  id: string;
  entityType: string;
  entityId: string;
  checkType: string;
  status: string;
  riskLevel: string;
  result?: string | null;
  performedBy?: string | null;
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  nameAr?: string | null;
  registrationNumber: string;
  taxId?: string | null;
  country?: string | null;
  city?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  status: string;
  type: string;
  createdAt: string;
}

export interface OrganizationMember {
  id: string;
  organizationId: string;
  userId: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface ErpSupplier {
  id: string;
  organizationId: string;
  name: string;
  contactName?: string | null;
  email?: string | null;
  phone?: string | null;
  country?: string | null;
  status: string;
  rating?: number | null;
  notes?: string | null;
  createdAt: string;
}

export interface CrmCustomer {
  id: string;
  organizationId: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  segment?: string | null;
  status: string;
  notes?: string | null;
  createdAt: string;
}

export interface WorkerType {
  id: string;
  organizationId: string;
  name: string;
  baseRate?: number | null;
  unit?: string | null;
  status: string;
  createdAt: string;
}

export interface Worker {
  id: string;
  organizationId: string;
  workerTypeId: string;
  workerCode: string;
  fullName: string;
  phone?: string | null;
  status: string;
  createdAt: string;
}

export interface SalaryPayment {
  id: string;
  organizationId: string;
  workerId: string;
  periodLabel: string;
  baseAmount: number;
  bonuses: number;
  deductions: number;
  netAmount: number;
  currency: string;
  status: string;
  paidAt?: string | null;
  createdAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
  authorId?: string | null;
  publishedAt?: string | null;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  role: string;
  source?: string | null;
  status: string;
  createdAt: string;
}

export interface BuyerProgramRegistration {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone?: string | null;
  country?: string | null;
  message?: string | null;
  status: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string | null;
  isSystem: boolean;
  isActive: boolean;
  permissions?: Permission[];
  createdAt: string;
}

export interface Permission {
  id: string;
  name: string;
  resource: string;
  action: string;
}

export interface AuditLog {
  id: string;
  actorId?: string | null;
  organizationId?: string | null;
  action: string;
  resource: string;
  resourceId?: string | null;
  reason?: string | null;
  ipAddress?: string | null;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: string;
  title: string;
  message?: string | null;
  isRead: boolean;
  actionUrl?: string | null;
  createdAt: string;
}

export interface UserRecord {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  language: string;
  isActive: boolean;
  isEmailVerified: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
}

export interface SessionRecord {
  id: string;
  userAgent?: string | null;
  ip?: string | null;
  createdAt: string;
  expiresAt: string;
}

export interface ExpoStats {
  counts: {
    totalVisitors: number;
    totalExhibitors: number;
    totalSubscribers: number;
    totalRegistrations: number;
  };
  registrations: ExpoRegistration[];
}

export interface ExpoRegistration {
  id: string;
  type: "VISITOR" | "EXHIBITOR";
  edition: string;
  fullName: string;
  email: string;
  phone?: string | null;
  companyName?: string | null;
  country: string;
  sector?: string | null;
  boothSize?: string | null;
  createdAt: string;
}
