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

export interface UserEntity {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  title: string;
  passwordHash: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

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

export interface CustomerEntity {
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

export interface StoredFileEntity {
  id: string;
  provider: 'PRIVATE_LOCAL' | 'GOOGLE_DRIVE_PRIVATE';
  storageKey: string;
  originalName: string;
  mimeType: string;
  size: number;
  sha256: string;
  linkedType: 'PRODUCT' | 'QUOTATION_ITEM' | 'QUOTATION_DOCUMENT' | 'COMPANY_LOGO';
  linkedId: string;
  uploadedBy: string;
  createdAt: string;
}

export interface ProductEntity {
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

export interface QuotationItemEntity {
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
  items: QuotationItemEntity[];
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

export interface QuotationRevisionEntity {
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

export interface QuotationDocumentEntity {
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

export interface QuotationEntity {
  id: string;
  number: string;
  revisionNo: number;
  parentQuotationId: string | null;
  customerId: string;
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
  issueDate: string;
  validUntil: string;
  paymentTerms: string;
  deliveryTerms: string;
  remarks: string;
  referencePo: string;
  items: QuotationItemEntity[];
  latestRevisionId: string | null;
  latestDocumentId: string | null;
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

export interface QuotationSequenceEntity {
  periodYYYYMM: string;
  lastNumber: number;
}

export interface AuditLogEntity {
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

export interface DatabaseSchema {
  version: number;
  users: UserEntity[];
  customers: CustomerEntity[];
  products: ProductEntity[];
  files: StoredFileEntity[];
  quotations: QuotationEntity[];
  revisions: QuotationRevisionEntity[];
  documents: QuotationDocumentEntity[];
  sequences: QuotationSequenceEntity[];
  auditLogs: AuditLogEntity[];
  settings: {
    seller: SellerProfile;
    commercial: CommercialSettings;
    googleDrive: GoogleDriveSettings;
    aiProvider: AiProviderSettings;
  };
}

/* ============================================================================
 * Voice-to-Quotation AI Domain Types (Shared Contract)
 * ============================================================================ */

export type VoiceInputMode = 'WEB_SPEECH' | 'GEMINI_AUDIO';
export type VoiceConfirmMode = 'DRAFT_PROPOSAL' | 'AUTO_CREATE_DRAFT';
export type VoiceMatchStatus = 'MATCHED' | 'AMBIGUOUS' | 'UNMATCHED';

export interface VoiceProposalItem {
  tempId: string;
  spokenText: string;
  productId: string | null;
  skuSnapshot: string;
  nameSnapshot: string;
  descriptionSnapshot: string;
  unitSnapshot: string;
  qty: string;
  unitPrice: string;
  discountPercent: string;
  lineSubtotal: string;
  lineTotal: string;
  imageId: string | null;
  matchStatus: VoiceMatchStatus;
  confidence: number;
  note: string;
  candidateProductIds: string[];
}

export interface VoiceCustomerMatch {
  customerId: string | null;
  customerCode: string | null;
  customerName: string | null;
  spokenCustomerText: string;
  confidence: number;
  candidateCustomerIds: string[];
}

export interface VoiceQuotationProposal {
  transcript: string;
  inputMode: VoiceInputMode;
  confirmMode: VoiceConfirmMode;
  currency: CurrencyCode;
  taxMode: TaxMode;
  taxRate: string;
  issueDate: string;
  validUntil: string;
  remarks: string;
  referencePo: string;
  customerMatch: VoiceCustomerMatch;
  items: VoiceProposalItem[];
  subtotal: string;
  itemDiscountTotal: string;
  totalBeforeTax: string;
  taxAmount: string;
  grandTotal: string;
  grandTotalThaiText: string;
  warnings: string[];
  transcriptionModel: string | null;
  extractionModel: string;
  processedAt: string;
}

export interface VoiceTranscribeResult {
  transcript: string;
  model: string;
  mimeType: string;
  sizeBytes: number;
  durationMs: number;
}

export interface VoiceProcessResponse {
  resultType: 'PROPOSAL' | 'CREATED_DRAFT';
  proposal: VoiceQuotationProposal;
  fallbackReason: string | null;
  createdQuotation: {
    id: string;
    number: string;
    status: QuotationStatus;
    grandTotal: string;
  } | null;
}

/* ============================================================================
 * Provider-Agnostic AI Configuration Types (Non-secret only)
 * ============================================================================ */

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


