export type UserRole = 'OWNER' | 'ADMIN' | 'STAFF';

export type QuotationStatus =
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'APPROVED'
  | 'GENERATING'
  | 'GENERATED'
  | 'FAILED'
  | 'ACCEPTED'
  | 'SUPERSEDED';

export type TaxMode = 'EXCLUDED' | 'INCLUDED' | 'EXEMPT';
export type CurrencyCode = 'THB' | 'USD' | 'EUR' | 'JPY';

export interface SafeUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  title: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  code: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  taxId: string;
  branch: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  unit: string;
  unitPrice: string;
  category: string;
  imageId: string | null;
  iconKey: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuotationItem {
  id: string;
  productId: string | null;
  skuSnapshot: string;
  nameSnapshot: string;
  descriptionSnapshot: string;
  unitSnapshot: string;
  qty: string;
  unitPrice: string;
  discountPercent: string;
  discountAmount: string;
  lineSubtotal: string;
  lineTotal: string;
  imageId: string | null;
}

export interface SellerProfile {
  companyNameTh: string;
  companyNameEn: string;
  taxId: string;
  branch: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  bankName: string;
  bankBranch: string;
  bankAccountName: string;
  bankAccountNumber: string;
  signatoryName: string;
  signatoryTitle: string;
  logoImageId: string | null;
}

export interface CommercialSettings {
  defaultCurrency: CurrencyCode;
  defaultTaxMode: TaxMode;
  defaultTaxRate: string;
  defaultValidityDays: number;
  defaultPaymentTerms: string;
  defaultDeliveryTerms: string;
  defaultRemarks: string;
  numberPrefix: string;
  roundingPrecision: number;
  exchangeRates: Record<CurrencyCode, string>;
}

export interface GoogleDriveSettings {
  mode: 'GOOGLE_DRIVE_PRIVATE' | 'PRIVATE_LOCAL_ADAPTER';
  driveType: 'MY_DRIVE' | 'SHARED_DRIVE';
  folderId: string;
  folderName: string;
  connectedEmail: string;
  pickerConfigured: boolean;
  enforcePrivateOnly: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface EnvStatus {
  googleClientIdConfigured: boolean;
  googleClientSecretConfigured: boolean;
  googleRedirectUriConfigured: boolean;
  googleTokenEncryptionConfigured: boolean;
}

export type AiProviderType = 'GEMINI' | 'OPENAI' | 'ANTHROPIC' | 'OPENAI_COMPATIBLE';

export interface AiProviderSettings {
  provider: AiProviderType;
  extractionModel: string;
  transcriptionModel: string;
  baseUrl: string;
  updatedAt: string;
  updatedBy: string;
}

export interface AiConnectionStatus {
  connected: boolean;
  configured: boolean;
  provider: AiProviderType;
  extractionModel: string;
  transcriptionModel: string;
  envVarName: string;
  transcriptionSupported: boolean;
  checkedAt: string;
  message: string;
}

export interface QuotationSnapshot {
  quotationId: string;
  quotationNumber: string;
  revisionNo: number;
  issueDate: string;
  validUntil: string;
  currency: CurrencyCode;
  taxMode: TaxMode;
  taxRate: string;
  seller: SellerProfile;
  customer: {
    id: string;
    code: string;
    name: string;
    contactName: string;
    email: string;
    phone: string;
    address: string;
    taxId: string;
    branch: string;
  };
  items: QuotationItem[];
  subtotal: string;
  itemDiscountTotal: string;
  billDiscountPercent: string;
  billDiscountAmount: string;
  totalBeforeTax: string;
  taxAmount: string;
  grandTotal: string;
  grandTotalThaiText: string;
  paymentTerms: string;
  deliveryTerms: string;
  remarks: string;
  approvedById: string;
  approvedByName: string;
  approvedAt: string;
}

export interface QuotationRevision {
  id: string;
  quotationId: string;
  revisionNo: number;
  status: 'APPROVED' | 'ACCEPTED' | 'SUPERSEDED';
  snapshot: QuotationSnapshot;
  snapshotChecksum: string;
  approvedById: string;
  approvedByName: string;
  approvedAt: string;
  acceptedAt: string | null;
  acceptanceEvidence: string | null;
  reason: string;
}

export interface QuotationDocument {
  id: string;
  quotationId: string;
  revisionId: string;
  revisionNo: number;
  fileName: string;
  mimeType: string;
  checksum: string;
  storageProvider: 'PRIVATE_LOCAL' | 'GOOGLE_DRIVE_PRIVATE';
  storageKey: string;
  generatedById: string;
  generatedByName: string;
  generatedAt: string;
}

export interface QuotationSummaryRow {
  id: string;
  number: string;
  revisionNo: number;
  customerId: string;
  customerName: string;
  customerCode: string;
  status: QuotationStatus;
  currency: CurrencyCode;
  grandTotal: string;
  itemCount: number;
  issueDate: string;
  validUntil: string;
  referencePo: string;
  updatedAt: string;
}

export interface QuotationDetail {
  id: string;
  number: string;
  revisionNo: number;
  parentQuotationId: string | null;
  customerId: string;
  customer: Customer | null;
  status: QuotationStatus;
  currency: CurrencyCode;
  taxMode: TaxMode;
  taxRate: string;
  billDiscountPercent: string;
  billDiscountAmount: string;
  subtotal: string;
  itemDiscountTotal: string;
  totalBeforeTax: string;
  taxAmount: string;
  grandTotal: string;
  grandTotalThaiText: string;
  issueDate: string;
  validUntil: string;
  paymentTerms: string;
  deliveryTerms: string;
  remarks: string;
  referencePo: string;
  items: QuotationItem[];
  latestRevisionId: string | null;
  latestDocumentId: string | null;
  revisions: QuotationRevision[];
  documents: QuotationDocument[];
  acceptedAt: string | null;
  acceptanceEvidence: string | null;
  failureReason: string | null;
  createdById: string;
  createdByName: string;
  submittedAt: string | null;
  approvedById: string | null;
  approvedByName: string | null;
  approvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  entityLabel: string;
  statusBefore: string | null;
  statusAfter: string | null;
  reason: string | null;
  changes: Record<string, { before: unknown; after: unknown }> | null;
  createdAt: string;
}

export interface DashboardData {
  metrics: {
    totalQuotations: number;
    pendingReviewCount: number;
    generatedCount: number;
    customerCount: number;
    productCount: number;
    totalPipelineThb: string;
    approvedValueThb: string;
    countByStatus: Record<string, number>;
  };
  recentQuotations: Array<{
    id: string;
    number: string;
    revisionNo: number;
    customerName: string;
    status: QuotationStatus;
    currency: CurrencyCode;
    grandTotal: string;
    updatedAt: string;
  }>;
  recentAuditLogs: AuditLog[];
  seller: SellerProfile;
  commercial: CommercialSettings;
}

export type AppView =
  | 'dashboard'
  | 'voice-ai'
  | 'quotations'
  | 'quotation-new'
  | 'quotation-edit'
  | 'quotation-detail'
  | 'customers'
  | 'products'
  | 'audit'
  | 'settings';
