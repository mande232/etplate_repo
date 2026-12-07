import { useCallback, useEffect, useMemo, useState } from "react";

import type { ExpenseRecord } from "./demo-data.ts";
import { useModuleRecords } from "./module-records.ts";
import {
  loadDailyPurchasesSnapshot,
  syncCashAdvanceRecord,
  syncDailyPurchaseRecord,
  syncDailyPurchaseSettingsRecord,
  syncPettyCashFundRecord,
  syncPettyCashLedgerRecord,
} from "./backend/daily-purchases-persistence.ts";
import {
  nextInventoryDocumentNumber,
  STOCK_MODULE_KEYS,
  STOCK_UNIT_TYPES,
  type CentralStockLocation,
  type GoodsReceivingVoucherDocument,
  type InventoryApprovalHistoryEntry,
  type StockLedgerEntry,
  type StockManagedItem,
  type StockUnitType,
} from "./stock-management.ts";

function todayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function monthKey(dateKeyValue: string) {
  return dateKeyValue.slice(0, 7);
}

function nowIso() {
  return new Date().toISOString();
}

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function moneyAmount(value: number) {
  return Math.round((Number.isFinite(value) ? value : 0) * 100) / 100;
}

export function purchaseQuantity(value: number) {
  return Math.round((Number.isFinite(value) ? value : 0) * 1000) / 1000;
}

function historyEntry(
  action: InventoryApprovalHistoryEntry["action"],
  actedBy: string,
  notes?: string,
): InventoryApprovalHistoryEntry {
  return {
    id: uid("hist"),
    action,
    actedBy,
    actedAt: nowIso(),
    notes,
  };
}

export const DAILY_PURCHASE_CATEGORIES = [
  "Regular Inventory",
  "Cleaning Supplies",
  "Kitchen Supplies",
  "Maintenance & Repairs",
  "Office Supplies",
  "Transportation",
  "Equipment",
  "Miscellaneous / Other",
] as const;

export type DailyPurchaseCategory = (typeof DAILY_PURCHASE_CATEGORIES)[number];

export const DAILY_PURCHASE_PAYMENT_METHODS = ["Cash", "Bank", "Telebirr"] as const;
export type DailyPurchasePaymentMethod = (typeof DAILY_PURCHASE_PAYMENT_METHODS)[number];

export const DAILY_PURCHASE_STATUSES = ["Draft", "Submitted", "Approved", "Rejected"] as const;
export type DailyPurchaseStatus = (typeof DAILY_PURCHASE_STATUSES)[number];

export const DAILY_PURCHASE_FUNDING_SOURCES = ["Direct Payment", "Supplier Loan"] as const;
export type DailyPurchaseFundingSource = (typeof DAILY_PURCHASE_FUNDING_SOURCES)[number];

/** Accepts legacy "Cash Advance" records and maps them to Supplier Loan. */
export function normalizeFundingSource(value: string | undefined | null): DailyPurchaseFundingSource {
  if (value === "Supplier Loan" || value === "Cash Advance") return "Supplier Loan";
  return "Direct Payment";
}

export function isSupplierLoanFunding(value: string | undefined | null) {
  return normalizeFundingSource(value) === "Supplier Loan";
}

export const DAILY_PURCHASE_UNITS = [
  ...STOCK_UNIT_TYPES,
  "pack",
  "bag",
  "trip",
  "service",
] as const;

export type DailyPurchaseUnit = (typeof DAILY_PURCHASE_UNITS)[number] | string;

export const DEFAULT_DAILY_PURCHASE_APPROVER_ROLES = [
  "Administrator",
  "Inventory Administrator",
  "Branch Manager",
  "Supervisor",
  "Store Manager",
] as const;

export const CASH_ADVANCE_ISSUER_ROLES = [
  ...DEFAULT_DAILY_PURCHASE_APPROVER_ROLES,
  "Cashier",
] as const;

export interface DailyPurchaseLine {
  id: string;
  itemId?: string;
  itemName: string;
  category: DailyPurchaseCategory | string;
  quantity: number;
  unit: DailyPurchaseUnit;
  unitPrice: number;
  totalAmount: number;
  isFixedAsset?: boolean;
}

export interface DailyPurchaseDocument {
  id: string;
  documentNumber: string;
  purchaseDate: string;
  supplierName?: string;
  purchasedBy: string;
  purchasedByUserId?: string;
  destinationStore: CentralStockLocation;
  paymentMethod: DailyPurchasePaymentMethod;
  fundingSource: DailyPurchaseFundingSource;
  cashAdvanceId?: string;
  receiptAttachmentName?: string;
  notes?: string;
  status: DailyPurchaseStatus;
  lines: DailyPurchaseLine[];
  subtotal: number;
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
  rejectedAt?: string;
  rejectedBy?: string;
  rejectionReason?: string;
  grvId?: string;
  grvNumber?: string;
  stockReceivedAt?: string;
  stockReceivedBy?: string;
  expenseIds?: string[];
  approvalHistory: InventoryApprovalHistoryEntry[];
}

export type CashAdvanceStatus = "Open" | "Reconciled" | "Closed";

export interface StorekeeperCashAdvance {
  id: string;
  documentNumber: string;
  issuedAt: string;
  issuedDate: string;
  issuedBy: string;
  /** Purchaser who arranged the supplier loan purchase. */
  storekeeper: string;
  storekeeperUserId?: string;
  /** Supplier owed for this loan (credit purchase). */
  supplierName?: string;
  destinationStore: CentralStockLocation;
  /** Principal owed to the supplier. */
  amount: number;
  spentAmount: number;
  /** Amount repaid to the supplier so far. */
  returnedAmount: number;
  reimbursedAmount: number;
  /** Still owed to the supplier. */
  remainingBalance: number;
  status: CashAdvanceStatus;
  notes?: string;
  purchaseIds: string[];
  closedAt?: string;
  closedBy?: string;
  updatedAt?: string;
}

export interface DailyPurchaseCategoryRecord {
  id: string;
  name: string;
  stockTracked: boolean;
  expenseTracked: boolean;
  equipment: boolean;
  active: boolean;
  sortOrder: number;
}

export interface DailyPurchaseSettings {
  id: string;
  requireApproval: boolean;
  approverRoles: string[];
  categories: DailyPurchaseCategoryRecord[];
  updatedAt: string;
  updatedBy: string;
}

export interface DailyPurchaseSummary {
  todayTotal: number;
  itemCount: number;
  miscellaneousTotal: number;
  monthTotal: number;
}

export interface DailyPurchaseReportRow {
  id: string;
  date: string;
  documentNumber: string;
  item: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
  purchasedBy: string;
  paymentMethod: string;
  fundingSource: string;
  status: string;
  supplier?: string;
}

export interface DailyPurchaseReport {
  fromDate: string;
  toDate: string;
  total: number;
  approvedTotal: number;
  miscellaneousTotal: number;
  itemCount: number;
  byDay: Array<{ date: string; total: number; count: number }>;
  byMonth: Array<{ month: string; total: number; count: number }>;
  byCategory: Array<{ category: string; total: number; count: number }>;
  byStorekeeper: Array<{ storekeeper: string; total: number; count: number }>;
  byPaymentMethod: Array<{ paymentMethod: string; total: number; count: number }>;
  rows: DailyPurchaseReportRow[];
}

export function defaultDailyPurchaseCategories(): DailyPurchaseCategoryRecord[] {
  return DAILY_PURCHASE_CATEGORIES.map((name, index) => ({
    id: `dpc-${index + 1}`,
    name,
    stockTracked: name === "Regular Inventory",
    expenseTracked: name !== "Regular Inventory",
    equipment: name === "Equipment",
    active: true,
    sortOrder: index + 1,
  }));
}

export function defaultDailyPurchaseSettings(updatedBy = "System"): DailyPurchaseSettings {
  return {
    id: "daily-purchase-settings",
    requireApproval: true,
    approverRoles: [...DEFAULT_DAILY_PURCHASE_APPROVER_ROLES],
    categories: defaultDailyPurchaseCategories(),
    updatedAt: "2026-01-01T00:00:00.000Z",
    updatedBy,
  };
}

export function normalizeDailyPurchaseSettings(
  settings?: Partial<DailyPurchaseSettings> | null,
): DailyPurchaseSettings {
  const defaults = defaultDailyPurchaseSettings(settings?.updatedBy);
  const incoming = settings?.categories?.length ? settings.categories : defaults.categories;
  const categories = incoming
    .map((row, index) => ({
      id: row.id || `dpc-${index + 1}`,
      name: row.name.trim(),
      stockTracked: Boolean(row.stockTracked),
      expenseTracked: row.expenseTracked ?? !row.stockTracked,
      equipment: Boolean(row.equipment),
      active: row.active !== false,
      sortOrder: row.sortOrder ?? index + 1,
    }))
    .filter((row) => row.name.length > 0)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  return {
    ...defaults,
    ...settings,
    id: "daily-purchase-settings",
    requireApproval: settings?.requireApproval !== false,
    approverRoles: settings?.approverRoles?.length ? settings.approverRoles : defaults.approverRoles,
    categories: categories.length > 0 ? categories : defaults.categories,
    updatedAt: settings?.updatedAt ?? defaults.updatedAt,
    updatedBy: settings?.updatedBy ?? "System",
  };
}

export function activePurchaseCategories(settings?: DailyPurchaseSettings | null) {
  return normalizeDailyPurchaseSettings(settings).categories.filter((row) => row.active);
}

export function resolveCategoryRecord(
  category: string,
  settings?: DailyPurchaseSettings | null,
): DailyPurchaseCategoryRecord {
  const normalized = normalizeDailyPurchaseSettings(settings);
  return (
    normalized.categories.find((row) => row.name === category) ?? {
      id: `dpc-${category}`,
      name: category,
      stockTracked: category === "Regular Inventory",
      expenseTracked: category !== "Regular Inventory",
      equipment: category === "Equipment",
      active: true,
      sortOrder: 99,
    }
  );
}

export function isStockTrackedCategory(category: string, settings?: DailyPurchaseSettings | null) {
  return resolveCategoryRecord(category, settings).stockTracked;
}

export function isExpenseTrackedCategory(category: string, settings?: DailyPurchaseSettings | null) {
  return resolveCategoryRecord(category, settings).expenseTracked;
}

export function isEquipmentCategory(category: string, settings?: DailyPurchaseSettings | null) {
  return resolveCategoryRecord(category, settings).equipment;
}

export function isMiscellaneousCategory(category: string) {
  return category === "Miscellaneous / Other" || category.toLowerCase().includes("misc");
}

export function canApproveDailyPurchases(
  role: string,
  settings?: DailyPurchaseSettings | null,
) {
  const normalized = normalizeDailyPurchaseSettings(settings);
  return normalized.approverRoles.includes(role);
}

/** Branch managers and administrators may approve purchases they made themselves. */
export const DAILY_PURCHASE_SELF_APPROVER_ROLES = ["Administrator", "Branch Manager"] as const;

export function canSelfApproveDailyPurchases(role: string) {
  return (DAILY_PURCHASE_SELF_APPROVER_ROLES as readonly string[]).includes(role);
}

export function canIssueCashAdvance(role: string) {
  return (CASH_ADVANCE_ISSUER_ROLES as readonly string[]).includes(role);
}

/** Managers approve repayments on supplier loans. */
export function canRepaySupplierLoan(role: string) {
  return canManagePettyCash(role);
}

export function canManagePettyCash(role: string) {
  return (DEFAULT_DAILY_PURCHASE_APPROVER_ROLES as readonly string[]).includes(role);
}

export function canManagePurchaseCategories(role: string) {
  return role === "Administrator" || role === "Inventory Administrator" || role === "Branch Manager";
}

export type PettyCashEntryType = "Opening" | "TopUp";

export interface PettyCashFund {
  id: string;
  destinationStore: CentralStockLocation;
  purchaser: string;
  purchaserUserId?: string;
  /** Business day (YYYY-MM-DD) sales start accumulating into this fund. */
  startedOn: string;
  balance: number;
  currency: "ETB";
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface PettyCashSalesDay {
  date: string;
  salesTotal: number;
  paymentCount: number;
}

export interface PettyCashWithSalesSummary {
  startedOn: string | null;
  seededTotal: number;
  salesTotal: number;
  /** Approved Direct Payment purchases from startedOn (deducted from available). */
  purchasesTotal: number;
  availableTotal: number;
  byDay: PettyCashSalesDay[];
}

export interface PettyCashLedgerEntry {
  id: string;
  fundId: string;
  type: PettyCashEntryType;
  amount: number;
  balanceAfter: number;
  date: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
  updatedAt?: string;
}

export function seedOrTopUpPettyCash(input: {
  funds: PettyCashFund[];
  purchaser: string;
  purchaserUserId?: string;
  destinationStore: CentralStockLocation;
  amount: number;
  date?: string;
  notes?: string;
  createdBy: string;
  role: string;
}): { fund: PettyCashFund; entry: PettyCashLedgerEntry } {
  if (!canManagePettyCash(input.role)) {
    throw new Error("Only managers can add petty cash.");
  }
  const amount = moneyAmount(input.amount);
  if (!(amount > 0)) throw new Error("Petty cash amount must be greater than zero.");
  const purchaser = input.purchaser.trim();
  if (!purchaser) throw new Error("Purchaser is required.");

  const existing = input.funds.find(
    (fund) =>
      fund.destinationStore === input.destinationStore &&
      fund.purchaser.toLowerCase() === purchaser.toLowerCase(),
  );
  const date = input.date || todayKey();
  const now = nowIso();

  if (existing) {
    const balance = moneyAmount(existing.balance + amount);
    const fund: PettyCashFund = {
      ...existing,
      startedOn: existing.startedOn || date,
      balance,
      updatedAt: now,
    };
    return {
      fund,
      entry: {
        id: uid("pcl"),
        fundId: fund.id,
        type: "TopUp",
        amount,
        balanceAfter: balance,
        date,
        notes: input.notes?.trim() || undefined,
        createdBy: input.createdBy,
        createdAt: now,
        updatedAt: now,
      },
    };
  }

  const fund: PettyCashFund = {
    id: uid("pcf"),
    destinationStore: input.destinationStore,
    purchaser,
    purchaserUserId: input.purchaserUserId,
    startedOn: date,
    balance: amount,
    currency: "ETB",
    createdAt: now,
    updatedAt: now,
    createdBy: input.createdBy,
  };
  return {
    fund,
    entry: {
      id: uid("pcl"),
      fundId: fund.id,
      type: "Opening",
      amount,
      balanceAfter: amount,
      date,
      notes: input.notes?.trim() || undefined,
      createdBy: input.createdBy,
      createdAt: now,
      updatedAt: now,
    },
  };
}

function paymentBusinessDate(payment: {
  reportDate?: string;
  paymentReceivedAt?: string;
  time?: string;
}): string | null {
  if (payment.reportDate && /^\d{4}-\d{2}-\d{2}$/.test(payment.reportDate)) {
    return payment.reportDate;
  }
  const raw = payment.paymentReceivedAt || payment.time || "";
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  return null;
}

/** Settled POS Cash sales from `fromDate` through `toDate` (inclusive). */
export function sumSettledCashSales(
  payments: Array<{
    method: string;
    status: string;
    amount: number;
    reportDate?: string;
    paymentReceivedAt?: string;
    time?: string;
  }>,
  fromDate: string,
  toDate = todayKey(),
): { total: number; byDay: PettyCashSalesDay[] } {
  const byDayMap = new Map<string, PettyCashSalesDay>();
  let total = 0;
  for (const payment of payments) {
    if (payment.method !== "Cash" || payment.status !== "Settled") continue;
    const date = paymentBusinessDate(payment);
    if (!date || date < fromDate || date > toDate) continue;
    const amount = moneyAmount(payment.amount);
    total = moneyAmount(total + amount);
    const current = byDayMap.get(date) ?? { date, salesTotal: 0, paymentCount: 0 };
    current.salesTotal = moneyAmount(current.salesTotal + amount);
    current.paymentCount += 1;
    byDayMap.set(date, current);
  }
  return {
    total,
    byDay: [...byDayMap.values()].sort((a, b) => b.date.localeCompare(a.date)),
  };
}

/** Approved Direct Payment purchases that spend from the petty cash pool. */
export function sumApprovedDirectPaymentPurchases(
  purchases: Array<{
    id: string;
    purchaseDate: string;
    status: string;
    fundingSource: string;
    destinationStore: string;
    subtotal: number;
  }>,
  input: {
    fromDate: string;
    toDate?: string;
    destinationStore?: string;
    excludeId?: string;
  },
): number {
  const toDate = input.toDate ?? todayKey();
  return moneyAmount(
    purchases.reduce((sum, row) => {
      if (input.excludeId && row.id === input.excludeId) return sum;
      if (row.status !== "Approved") return sum;
      if (row.fundingSource !== "Direct Payment") return sum;
      if (input.destinationStore && row.destinationStore !== input.destinationStore) return sum;
      if (row.purchaseDate < input.fromDate || row.purchaseDate > toDate) return sum;
      return sum + row.subtotal;
    }, 0),
  );
}

/**
 * Petty cash seeded by managers + daily Cash sales from start date
 * − approved Direct Payment purchases (same store pool).
 */
export function summarizePettyCashWithSales(
  funds: PettyCashFund[],
  payments: Array<{
    method: string;
    status: string;
    amount: number;
    reportDate?: string;
    paymentReceivedAt?: string;
    time?: string;
  }>,
  purchases: Array<{
    id: string;
    purchaseDate: string;
    status: string;
    fundingSource: string;
    destinationStore: string;
    subtotal: number;
  }> = [],
  asOfDate = todayKey(),
): PettyCashWithSalesSummary {
  const seededTotal = moneyAmount(funds.reduce((sum, fund) => sum + fund.balance, 0));
  const destinationStore = funds[0]?.destinationStore;
  const startedOn =
    funds
      .map((fund) => fund.startedOn)
      .filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date))
      .sort()[0] ?? null;
  if (!startedOn) {
    return {
      startedOn: null,
      seededTotal,
      salesTotal: 0,
      purchasesTotal: 0,
      availableTotal: seededTotal,
      byDay: [],
    };
  }
  const sales = sumSettledCashSales(payments, startedOn, asOfDate);
  const purchasesTotal = sumApprovedDirectPaymentPurchases(purchases, {
    fromDate: startedOn,
    toDate: asOfDate,
    destinationStore,
  });
  return {
    startedOn,
    seededTotal,
    salesTotal: sales.total,
    purchasesTotal,
    availableTotal: moneyAmount(seededTotal + sales.total - purchasesTotal),
    byDay: sales.byDay,
  };
}

export function assertDirectPaymentWithinPettyCash(input: {
  document: Pick<
    DailyPurchaseDocument,
    "id" | "purchaseDate" | "fundingSource" | "destinationStore" | "subtotal" | "status"
  >;
  funds: PettyCashFund[];
  payments: Array<{
    method: string;
    status: string;
    amount: number;
    reportDate?: string;
    paymentReceivedAt?: string;
    time?: string;
  }>;
  purchases: Array<{
    id: string;
    purchaseDate: string;
    status: string;
    fundingSource: string;
    destinationStore: string;
    subtotal: number;
  }>;
}) {
  if (input.document.fundingSource !== "Direct Payment") return;
  if (input.funds.length === 0) {
    throw new Error("Add petty cash before approving a Direct Payment purchase.");
  }
  const storeFunds = input.funds.filter((fund) => fund.destinationStore === input.document.destinationStore);
  const funds = storeFunds.length > 0 ? storeFunds : input.funds;
  const summary = summarizePettyCashWithSales(
    funds,
    input.payments,
    input.purchases,
    input.document.purchaseDate > todayKey() ? input.document.purchaseDate : todayKey(),
  );
  // Exclude this document if it was already approved (re-check / replay).
  const alreadyCounted =
    input.document.status === "Approved"
      ? moneyAmount(input.document.subtotal)
      : 0;
  const availableBeforeThis = moneyAmount(summary.availableTotal + alreadyCounted);
  if (input.document.subtotal > availableBeforeThis + 0.001) {
    throw new Error(
      `Purchase ${moneyAmount(input.document.subtotal).toFixed(2)} ETB exceeds available petty cash ${availableBeforeThis.toFixed(2)} ETB (seed + sales − prior purchases).`,
    );
  }
}

export function lineTotal(quantity: number, unitPrice: number) {
  return moneyAmount(purchaseQuantity(quantity) * moneyAmount(unitPrice));
}

export function normalizePurchaseLine(line: DailyPurchaseLine): DailyPurchaseLine {
  const quantity = purchaseQuantity(line.quantity);
  const unitPrice = moneyAmount(line.unitPrice);
  return {
    ...line,
    itemName: line.itemName.trim(),
    category: line.category,
    quantity,
    unitPrice,
    totalAmount: lineTotal(quantity, unitPrice),
    isFixedAsset: Boolean(line.isFixedAsset || isEquipmentCategory(line.category)),
  };
}

export function documentTotal(lines: DailyPurchaseLine[]) {
  return moneyAmount(lines.reduce((sum, line) => sum + lineTotal(line.quantity, line.unitPrice), 0));
}

export function emptyPurchaseLine(category: DailyPurchaseCategory | string = "Regular Inventory"): DailyPurchaseLine {
  return {
    id: uid("dpl"),
    itemName: "",
    category,
    quantity: 1,
    unit: "pcs",
    unitPrice: 0,
    totalAmount: 0,
  };
}

export function validatePurchaseLines(lines: DailyPurchaseLine[], settings?: DailyPurchaseSettings | null) {
  if (lines.length === 0) return "Add at least one purchase item.";
  for (const line of lines) {
    if (!line.itemName.trim()) return "Item name is required.";
    if (!(line.quantity > 0)) return "Quantity must be greater than zero.";
    if (!(line.unitPrice >= 0)) return "Unit price cannot be negative.";
    if (isStockTrackedCategory(line.category, settings) && !line.itemId) {
      return `${line.itemName || "Regular inventory items"} must be linked to a Stock Master item.`;
    }
  }
  return null;
}

export function createDailyPurchase(input: {
  purchaseDate?: string;
  supplierName?: string;
  purchasedBy: string;
  purchasedByUserId?: string;
  destinationStore: CentralStockLocation;
  paymentMethod?: DailyPurchasePaymentMethod;
  fundingSource?: DailyPurchaseFundingSource;
  cashAdvanceId?: string;
  receiptAttachmentName?: string;
  notes?: string;
  lines: DailyPurchaseLine[];
  existingNumbers?: string[];
  settings?: DailyPurchaseSettings | null;
}): DailyPurchaseDocument {
  const lines = input.lines.map(normalizePurchaseLine);
  const error = validatePurchaseLines(lines, input.settings);
  if (error) throw new Error(error);
  const fundingSource = normalizeFundingSource(input.fundingSource);
  const supplierName = input.supplierName?.trim() || undefined;
  if (isSupplierLoanFunding(fundingSource) && !supplierName) {
    throw new Error("Supplier is required for a supplier loan purchase.");
  }
  const stamp = nowIso();
  const documentNumber = nextInventoryDocumentNumber("DSP", input.existingNumbers ?? []);
  return {
    id: uid("dsp"),
    documentNumber,
    purchaseDate: input.purchaseDate || todayKey(),
    supplierName,
    purchasedBy: input.purchasedBy,
    purchasedByUserId: input.purchasedByUserId,
    destinationStore: input.destinationStore,
    paymentMethod: input.paymentMethod ?? "Cash",
    fundingSource,
    cashAdvanceId: undefined,
    receiptAttachmentName: input.receiptAttachmentName?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
    status: "Draft",
    lines,
    subtotal: documentTotal(lines),
    createdAt: stamp,
    updatedAt: stamp,
    approvalHistory: [historyEntry("Created", input.purchasedBy)],
  };
}

export function updateDailyPurchaseDraft(
  document: DailyPurchaseDocument,
  patch: Partial<Pick<
    DailyPurchaseDocument,
    | "purchaseDate"
    | "supplierName"
    | "paymentMethod"
    | "fundingSource"
    | "cashAdvanceId"
    | "receiptAttachmentName"
    | "notes"
    | "lines"
  >>,
  settings?: DailyPurchaseSettings | null,
): DailyPurchaseDocument {
  if (document.status === "Approved") throw new Error("Approved purchases are read-only.");
  if (document.status === "Submitted") throw new Error("Submitted purchases must be rejected before they can be edited.");
  const lines = (patch.lines ?? document.lines).map(normalizePurchaseLine);
  const error = validatePurchaseLines(lines, settings);
  if (error) throw new Error(error);
  const fundingSource = normalizeFundingSource(patch.fundingSource ?? document.fundingSource);
  const supplierName = (patch.supplierName ?? document.supplierName)?.trim() || undefined;
  if (isSupplierLoanFunding(fundingSource) && !supplierName) {
    throw new Error("Supplier is required for a supplier loan purchase.");
  }
  return {
    ...document,
    ...patch,
    fundingSource,
    cashAdvanceId: isSupplierLoanFunding(fundingSource) ? document.cashAdvanceId : undefined,
    supplierName,
    receiptAttachmentName: (patch.receiptAttachmentName ?? document.receiptAttachmentName)?.trim() || undefined,
    notes: (patch.notes ?? document.notes)?.trim() || undefined,
    lines,
    subtotal: documentTotal(lines),
    updatedAt: nowIso(),
    status: document.status === "Rejected" ? "Draft" : document.status,
  };
}

export function submitDailyPurchase(
  document: DailyPurchaseDocument,
  actedBy: string,
  settings?: DailyPurchaseSettings | null,
): DailyPurchaseDocument {
  if (document.status === "Approved") throw new Error("Approved purchases cannot be submitted again.");
  if (document.status === "Submitted") throw new Error("This purchase has already been submitted.");
  const lines = document.lines.map(normalizePurchaseLine);
  const error = validatePurchaseLines(lines, settings);
  if (error) throw new Error(error);
  const stamp = nowIso();
  return {
    ...document,
    lines,
    subtotal: documentTotal(lines),
    status: "Submitted",
    submittedAt: stamp,
    updatedAt: stamp,
    rejectionReason: undefined,
    approvalHistory: [historyEntry("Submitted", actedBy), ...document.approvalHistory],
  };
}

export function rejectDailyPurchase(
  document: DailyPurchaseDocument,
  actedBy: string,
  reason: string,
): DailyPurchaseDocument {
  if (document.status !== "Submitted") throw new Error("Only submitted purchases can be rejected.");
  const trimmed = reason.trim();
  if (!trimmed) throw new Error("A rejection reason is required.");
  const stamp = nowIso();
  return {
    ...document,
    status: "Rejected",
    rejectedAt: stamp,
    rejectedBy: actedBy,
    rejectionReason: trimmed,
    updatedAt: stamp,
    approvalHistory: [historyEntry("Rejected", actedBy, trimmed), ...document.approvalHistory],
  };
}

export function approveDailyPurchase(
  document: DailyPurchaseDocument,
  actedBy: string,
  role: string,
  settings?: DailyPurchaseSettings | null,
): DailyPurchaseDocument {
  if (document.status === "Approved") throw new Error("This purchase is already approved.");
  if (document.status !== "Submitted") throw new Error("Only submitted purchases can be approved.");
  if (document.purchasedBy === actedBy && !canSelfApproveDailyPurchases(role)) {
    throw new Error("Users cannot approve their own daily purchases.");
  }
  if (!canApproveDailyPurchases(role, settings)) {
    throw new Error("You are not authorized to approve daily purchases.");
  }
  const lines = document.lines.map(normalizePurchaseLine);
  const stamp = nowIso();
  return {
    ...document,
    lines,
    subtotal: documentTotal(lines),
    status: "Approved",
    approvedAt: stamp,
    approvedBy: actedBy,
    updatedAt: stamp,
    rejectionReason: undefined,
    approvalHistory: [historyEntry("Approved", actedBy), ...document.approvalHistory],
  };
}

export function canEditDailyPurchase(document: DailyPurchaseDocument) {
  return document.status === "Draft" || document.status === "Rejected";
}

export function expenseRecordCategoryForPurchase(
  category: string,
): ExpenseRecord["category"] {
  if (category === "Regular Inventory") return "Purchase";
  if (category === "Cleaning Supplies" || category === "Kitchen Supplies" || category === "Office Supplies") {
    return "Supplies";
  }
  return "Other";
}

export function toStockUnit(unit: string): StockUnitType {
  return (STOCK_UNIT_TYPES as readonly string[]).includes(unit) ? (unit as StockUnitType) : "pcs";
}

/** Name key for matching a typed item to a stock item: case, spaces and punctuation ignored. */
export function stockItemNameKey(name: string) {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

/** The stock item a typed purchase line names, if one exists. */
export function findStockItemByName<T extends { name: string }>(items: readonly T[], name: string): T | undefined {
  const key = stockItemNameKey(name);
  if (!key) return undefined;
  return items.find((item) => stockItemNameKey(item.name) === key);
}

/**
 * Links every unlinked line that names an existing stock item to that item, so
 * the purchase posts to its stock (GRV) instead of an expense. Linked lines move
 * to a stock-tracked category; lines already linked are left as they are.
 */
export function linkPurchaseLinesToStock(
  lines: DailyPurchaseLine[],
  items: readonly StockManagedItem[],
  settings?: DailyPurchaseSettings | null,
): DailyPurchaseLine[] {
  const stockCategory =
    activePurchaseCategories(settings).find((row) => row.stockTracked)?.name ?? null;
  if (!stockCategory) return lines;
  return lines.map((line) => {
    if (line.itemId) {
      // A line linked to stock always counts as stock.
      if (isStockTrackedCategory(line.category, settings)) return line;
      if (!items.some((item) => item.id === line.itemId)) return line;
      return { ...line, category: stockCategory };
    }
    const item = findStockItemByName(items, line.itemName);
    if (!item) return line;
    return {
      ...line,
      itemId: item.id,
      itemName: item.name,
      category: isStockTrackedCategory(line.category, settings) ? line.category : stockCategory,
    };
  });
}

export function stockLinesOf(document: DailyPurchaseDocument, settings?: DailyPurchaseSettings | null) {
  return document.lines.filter((line) => isStockTrackedCategory(line.category, settings) && line.itemId);
}

export function expenseLinesOf(document: DailyPurchaseDocument, settings?: DailyPurchaseSettings | null) {
  return document.lines.filter((line) => isExpenseTrackedCategory(line.category, settings));
}

export function buildGrvFromDailyPurchase(
  document: DailyPurchaseDocument,
  items: StockManagedItem[],
  existingNumbers: string[] = [],
  settings?: DailyPurchaseSettings | null,
): GoodsReceivingVoucherDocument | null {
  const stockLines = stockLinesOf(document, settings);
  if (stockLines.length === 0) return null;
  const grvNumber = nextInventoryDocumentNumber("GRV", existingNumbers);
  return {
    id: uid("grv"),
    documentType: "Goods Receiving Voucher",
    documentNumber: grvNumber,
    grvNumber,
    status: "Draft",
    createdAt: nowIso(),
    createdBy: document.purchasedBy,
    notes: `Daily purchase ${document.documentNumber}`,
    approvalHistory: [historyEntry("Created", document.purchasedBy, document.documentNumber)],
    supplier: document.supplierName || "Daily purchase",
    destinationStore: document.destinationStore,
    receivingDate: document.purchaseDate,
    receivedBy: document.purchasedBy,
    purchaseOrderReference: document.documentNumber,
    lines: stockLines.map((line) => {
      const item = items.find((row) => row.id === line.itemId);
      return {
        id: uid("grv-line"),
        itemId: line.itemId!,
        itemName: item?.name ?? line.itemName,
        unit: toStockUnit(line.unit),
        orderedQuantity: line.quantity,
        receivedQuantity: line.quantity,
        unitCost: line.unitPrice,
      };
    }),
  };
}

export function buildExpenseRecordsFromDailyPurchase(
  document: DailyPurchaseDocument,
  settings?: DailyPurchaseSettings | null,
): ExpenseRecord[] {
  return expenseLinesOf(document, settings).map((line) => ({
    id: uid("exp"),
    date: document.purchaseDate,
    month: monthKey(document.purchaseDate),
    category: expenseRecordCategoryForPurchase(line.category),
    label: line.isFixedAsset || isEquipmentCategory(line.category, settings)
      ? `Equipment: ${line.itemName}`
      : `${line.category}: ${line.itemName}`,
    amount: line.totalAmount,
    source: "Purchase",
  }));
}

export function buildExpenseLedgerEntriesFromDailyPurchase(
  document: DailyPurchaseDocument,
  settings?: DailyPurchaseSettings | null,
): StockLedgerEntry[] {
  return expenseLinesOf(document, settings).map((line) => ({
    id: uid("sled"),
    type: "EXPENSE",
    date: document.purchaseDate,
    itemName: line.itemName,
    location: document.destinationStore,
    quantity: line.quantity,
    unit: toStockUnit(line.unit),
    unitPrice: line.unitPrice,
    totalCost: line.totalAmount,
    paymentMethod: isSupplierLoanFunding(document.fundingSource)
      ? `Supplier loan · ${document.paymentMethod}`
      : document.paymentMethod,
    paymentStatus: "Paid",
    supplierName: document.supplierName,
    enteredBy: document.purchasedBy,
    approvedBy: document.approvedBy,
    notes: isSupplierLoanFunding(document.fundingSource)
      ? `Supplier loan · ${document.supplierName || "supplier"} · ${document.documentNumber}`
      : document.notes,
    referenceNo: document.documentNumber,
    immutable: true,
  }));
}

export function applyPurchaseToAdvance(
  advance: StorekeeperCashAdvance,
  document: DailyPurchaseDocument,
): StorekeeperCashAdvance {
  if (advance.status === "Closed") throw new Error("This supplier loan is already closed.");
  if (!isSupplierLoanFunding(document.fundingSource) || document.cashAdvanceId !== advance.id) {
    throw new Error("Purchase is not linked to this supplier loan.");
  }
  if (advance.purchaseIds.includes(document.id)) return advance;
  const spentAmount = moneyAmount(advance.spentAmount + document.subtotal);
  const amount = moneyAmount(advance.amount + document.subtotal);
  const remainingBalance = moneyAmount(amount - advance.returnedAmount);
  return {
    ...advance,
    amount,
    spentAmount,
    remainingBalance,
    purchaseIds: [...advance.purchaseIds, document.id],
    status: remainingBalance === 0 ? "Reconciled" : "Open",
    updatedAt: nowIso(),
  };
}

/** Create a supplier loan from an approved credit purchase. */
export function createSupplierLoanFromPurchase(input: {
  document: DailyPurchaseDocument;
  actedBy: string;
  existingNumbers?: string[];
}): StorekeeperCashAdvance {
  const document = input.document;
  const supplierName = document.supplierName?.trim();
  if (!supplierName) throw new Error("Supplier is required for a supplier loan purchase.");
  if (!isSupplierLoanFunding(document.fundingSource)) {
    throw new Error("Only supplier loan purchases create a supplier loan.");
  }
  const amount = moneyAmount(document.subtotal);
  if (!(amount > 0)) throw new Error("Supplier loan amount must be greater than zero.");
  return {
    id: uid("loan"),
    documentNumber: nextInventoryDocumentNumber("LOAN", input.existingNumbers ?? []),
    issuedAt: nowIso(),
    issuedDate: document.purchaseDate,
    issuedBy: input.actedBy,
    storekeeper: document.purchasedBy,
    storekeeperUserId: document.purchasedByUserId,
    supplierName,
    destinationStore: document.destinationStore,
    amount,
    spentAmount: amount,
    returnedAmount: 0,
    reimbursedAmount: 0,
    remainingBalance: amount,
    status: "Open",
    notes: document.notes,
    purchaseIds: [document.id],
    updatedAt: nowIso(),
  };
}

/** @deprecated Prefer createSupplierLoanFromPurchase. */
export function issueCashAdvance(input: {
  issuedBy: string;
  storekeeper: string;
  storekeeperUserId?: string;
  destinationStore: CentralStockLocation;
  amount: number;
  notes?: string;
  existingNumbers?: string[];
  issuedDate?: string;
  supplierName?: string;
}): StorekeeperCashAdvance {
  const amount = moneyAmount(input.amount);
  if (!(amount > 0)) throw new Error("Supplier loan amount must be greater than zero.");
  const issuedDate = input.issuedDate || todayKey();
  return {
    id: uid("loan"),
    documentNumber: nextInventoryDocumentNumber("LOAN", input.existingNumbers ?? []),
    issuedAt: nowIso(),
    issuedDate,
    issuedBy: input.issuedBy,
    storekeeper: input.storekeeper,
    storekeeperUserId: input.storekeeperUserId,
    supplierName: input.supplierName?.trim() || undefined,
    destinationStore: input.destinationStore,
    amount,
    spentAmount: amount,
    returnedAmount: 0,
    reimbursedAmount: 0,
    remainingBalance: amount,
    status: "Open",
    notes: input.notes?.trim() || undefined,
    purchaseIds: [],
    updatedAt: nowIso(),
  };
}

/** Manager-approved repayment toward a supplier loan. */
export function recordSupplierLoanRepayment(
  loan: StorekeeperCashAdvance,
  amount: number,
  actedBy: string,
  role: string,
): StorekeeperCashAdvance {
  if (!canRepaySupplierLoan(role)) {
    throw new Error("Only managers can approve supplier loan repayments.");
  }
  if (loan.status === "Closed") throw new Error("This supplier loan is already closed.");
  const repaid = moneyAmount(amount);
  if (!(repaid > 0)) throw new Error("Repayment amount must be greater than zero.");
  if (repaid > loan.remainingBalance + 0.001) {
    throw new Error("Repayment exceeds the remaining supplier loan balance.");
  }
  const returnedAmount = moneyAmount(loan.returnedAmount + repaid);
  const remainingBalance = moneyAmount(loan.amount - returnedAmount);
  return {
    ...loan,
    returnedAmount,
    remainingBalance,
    status: remainingBalance === 0 ? "Reconciled" : "Open",
    closedBy: actedBy,
    updatedAt: nowIso(),
  };
}

export function returnAdvanceCash(
  advance: StorekeeperCashAdvance,
  amount: number,
  actedBy: string,
  role = "Branch Manager",
): StorekeeperCashAdvance {
  return recordSupplierLoanRepayment(advance, amount, actedBy, role);
}

export function reimburseCashAdvance(
  advance: StorekeeperCashAdvance,
  amount: number,
): StorekeeperCashAdvance {
  return recordSupplierLoanRepayment(advance, amount, advance.issuedBy, "Branch Manager");
}

export function closeCashAdvance(advance: StorekeeperCashAdvance, actedBy: string): StorekeeperCashAdvance {
  if (advance.status === "Closed") return advance;
  const remainingBalance = moneyAmount(advance.amount - advance.returnedAmount);
  if (remainingBalance !== 0) {
    throw new Error("Record full repayment before closing this supplier loan.");
  }
  return {
    ...advance,
    remainingBalance: 0,
    status: "Closed",
    closedAt: nowIso(),
    closedBy: actedBy,
    updatedAt: nowIso(),
  };
}

export function reconcileAdvanceTotals(advance: StorekeeperCashAdvance, purchases: DailyPurchaseDocument[]) {
  const linked = purchases.filter(
    (row) =>
      row.cashAdvanceId === advance.id &&
      row.status === "Approved" &&
      isSupplierLoanFunding(row.fundingSource),
  );
  const spentAmount = moneyAmount(linked.reduce((sum, row) => sum + row.subtotal, 0));
  const remainingBalance = moneyAmount(advance.amount - advance.returnedAmount);
  return {
    spentAmount,
    remainingBalance,
    purchaseCount: linked.length,
    balanced: remainingBalance === 0,
  };
}

export interface DailyPurchaseApprovalResult {
  purchase: DailyPurchaseDocument;
  grv: GoodsReceivingVoucherDocument | null;
  expenseRecords: ExpenseRecord[];
  ledgerEntries: StockLedgerEntry[];
  advance: StorekeeperCashAdvance | null;
}

export function applyDailyPurchaseApproval(input: {
  document: DailyPurchaseDocument;
  actedBy: string;
  role: string;
  items: StockManagedItem[];
  existingGrvNumbers?: string[];
  settings?: DailyPurchaseSettings | null;
  advance?: StorekeeperCashAdvance | null;
  existingLoanNumbers?: string[];
  pettyCashFunds?: PettyCashFund[];
  payments?: Array<{
    method: string;
    status: string;
    amount: number;
    reportDate?: string;
    paymentReceivedAt?: string;
    time?: string;
  }>;
  purchases?: DailyPurchaseDocument[];
}): DailyPurchaseApprovalResult {
  const fundingSource = normalizeFundingSource(input.document.fundingSource);
  // Lines typed by name that match an existing stock item post to that item's stock.
  input = {
    ...input,
    document: {
      ...input.document,
      lines: linkPurchaseLinesToStock(input.document.lines, input.items, input.settings),
    },
  };
  if (fundingSource === "Direct Payment") {
    assertDirectPaymentWithinPettyCash({
      document: { ...input.document, fundingSource },
      funds: input.pettyCashFunds ?? [],
      payments: input.payments ?? [],
      purchases: input.purchases ?? [],
    });
  }
  const purchase = approveDailyPurchase(
    { ...input.document, fundingSource },
    input.actedBy,
    input.role,
    input.settings,
  );
  if (purchase.grvId || (purchase.expenseIds && purchase.expenseIds.length > 0)) {
    throw new Error("This purchase has already been posted to inventory or expenses.");
  }
  const grv = buildGrvFromDailyPurchase(purchase, input.items, input.existingGrvNumbers, input.settings);
  const expenseRecords = buildExpenseRecordsFromDailyPurchase(purchase, input.settings);
  const ledgerEntries = buildExpenseLedgerEntriesFromDailyPurchase(purchase, input.settings);
  let advance = input.advance ?? null;
  let nextPurchase = purchase;
  if (isSupplierLoanFunding(purchase.fundingSource)) {
    if (purchase.cashAdvanceId && advance && advance.id === purchase.cashAdvanceId) {
      advance = applyPurchaseToAdvance(advance, purchase);
    } else {
      advance = createSupplierLoanFromPurchase({
        document: purchase,
        actedBy: input.actedBy,
        existingNumbers: input.existingLoanNumbers,
      });
      nextPurchase = { ...purchase, cashAdvanceId: advance.id };
    }
  }
  return {
    purchase: {
      ...nextPurchase,
      grvId: grv?.id,
      grvNumber: grv?.grvNumber,
      expenseIds: expenseRecords.map((row) => row.id),
    },
    grv,
    expenseRecords,
    ledgerEntries,
    advance,
  };
}

export function summarizeDailyPurchases(
  documents: DailyPurchaseDocument[],
  today = todayKey(),
): DailyPurchaseSummary {
  const month = monthKey(today);
  const counted = documents.filter((row) => row.status !== "Rejected");
  const todayDocs = counted.filter((row) => row.purchaseDate === today);
  const monthDocs = counted.filter((row) => monthKey(row.purchaseDate) === month);
  return {
    todayTotal: moneyAmount(todayDocs.reduce((sum, row) => sum + row.subtotal, 0)),
    itemCount: todayDocs.reduce((sum, row) => sum + row.lines.length, 0),
    miscellaneousTotal: moneyAmount(
      todayDocs.reduce(
        (sum, row) =>
          sum +
          row.lines
            .filter((line) => isMiscellaneousCategory(line.category))
            .reduce((lineSum, line) => lineSum + line.totalAmount, 0),
        0,
      ),
    ),
    monthTotal: moneyAmount(monthDocs.reduce((sum, row) => sum + row.subtotal, 0)),
  };
}

export function filterDailyPurchases(
  documents: DailyPurchaseDocument[],
  filters: {
    search?: string;
    fromDate?: string;
    toDate?: string;
    category?: string;
    status?: string;
    purchasedBy?: string;
  } = {},
) {
  const needle = filters.search?.trim().toLowerCase() ?? "";
  return documents.filter((row) => {
    if (filters.fromDate && row.purchaseDate < filters.fromDate) return false;
    if (filters.toDate && row.purchaseDate > filters.toDate) return false;
    if (filters.status && filters.status !== "ALL" && row.status !== filters.status) return false;
    if (filters.purchasedBy && filters.purchasedBy !== "ALL" && row.purchasedBy !== filters.purchasedBy) return false;
    if (filters.category && filters.category !== "ALL") {
      if (!row.lines.some((line) => line.category === filters.category)) return false;
    }
    if (!needle) return true;
    const haystack = [
      row.documentNumber,
      row.purchasedBy,
      row.supplierName,
      row.paymentMethod,
      row.status,
      ...row.lines.map((line) => `${line.itemName} ${line.category}`),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

function groupTotals<T extends string>(
  rows: Array<{ key: T; total: number }>,
): Array<{ key: T; total: number; count: number }> {
  const map = new Map<T, { key: T; total: number; count: number }>();
  for (const row of rows) {
    const current = map.get(row.key) ?? { key: row.key, total: 0, count: 0 };
    current.total = moneyAmount(current.total + row.total);
    current.count += 1;
    map.set(row.key, current);
  }
  return [...map.values()].sort((a, b) => b.total - a.total);
}

export function buildDailyPurchaseReport(
  documents: DailyPurchaseDocument[],
  fromDate: string,
  toDate: string,
): DailyPurchaseReport {
  const scoped = filterDailyPurchases(documents, { fromDate, toDate }).filter((row) => row.status !== "Rejected");
  const rows: DailyPurchaseReportRow[] = scoped.flatMap((doc) =>
    doc.lines.map((line) => ({
      id: `${doc.id}-${line.id}`,
      date: doc.purchaseDate,
      documentNumber: doc.documentNumber,
      item: line.itemName,
      category: line.category,
      quantity: line.quantity,
      unit: String(line.unit),
      unitPrice: line.unitPrice,
      total: line.totalAmount,
      purchasedBy: doc.purchasedBy,
      paymentMethod: doc.paymentMethod,
      fundingSource: doc.fundingSource,
      status: doc.status,
      supplier: doc.supplierName,
    })),
  );
  const approved = scoped.filter((row) => row.status === "Approved");
  return {
    fromDate,
    toDate,
    total: moneyAmount(scoped.reduce((sum, row) => sum + row.subtotal, 0)),
    approvedTotal: moneyAmount(approved.reduce((sum, row) => sum + row.subtotal, 0)),
    miscellaneousTotal: moneyAmount(
      rows.filter((row) => isMiscellaneousCategory(row.category)).reduce((sum, row) => sum + row.total, 0),
    ),
    itemCount: rows.length,
    byDay: groupTotals(scoped.map((row) => ({ key: row.purchaseDate, total: row.subtotal }))).map((row) => ({
      date: row.key,
      total: row.total,
      count: row.count,
    })),
    byMonth: groupTotals(scoped.map((row) => ({ key: monthKey(row.purchaseDate), total: row.subtotal }))).map((row) => ({
      month: row.key,
      total: row.total,
      count: row.count,
    })),
    byCategory: groupTotals(rows.map((row) => ({ key: row.category, total: row.total }))).map((row) => ({
      category: row.key,
      total: row.total,
      count: row.count,
    })),
    byStorekeeper: groupTotals(scoped.map((row) => ({ key: row.purchasedBy, total: row.subtotal }))).map((row) => ({
      storekeeper: row.key,
      total: row.total,
      count: row.count,
    })),
    byPaymentMethod: groupTotals(scoped.map((row) => ({ key: row.paymentMethod, total: row.subtotal }))).map((row) => ({
      paymentMethod: row.key,
      total: row.total,
      count: row.count,
    })),
    rows,
  };
}

function mergeDocumentsById<T extends { id: string; updatedAt?: string }>(remote: T[], local: T[]) {
  const map = new Map<string, T>();
  for (const row of local) map.set(row.id, row);
  for (const row of remote) {
    const current = map.get(row.id);
    if (!current || (row.updatedAt ?? "") >= (current.updatedAt ?? "")) map.set(row.id, row);
  }
  return [...map.values()].sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""));
}

export const STOCK_DAILY_PURCHASES_SEED: DailyPurchaseDocument[] = [];
export const STOCK_CASH_ADVANCES_SEED: StorekeeperCashAdvance[] = [];
export const STOCK_PETTY_CASH_FUNDS_SEED: PettyCashFund[] = [];
export const STOCK_PETTY_CASH_LEDGER_SEED: PettyCashLedgerEntry[] = [];
export const STOCK_DAILY_PURCHASE_SETTINGS_SEED: DailyPurchaseSettings[] = [defaultDailyPurchaseSettings()];

export function useDailyPurchasesModule() {
  const purchasesState = useModuleRecords<DailyPurchaseDocument>(
    STOCK_MODULE_KEYS.dailyPurchases,
    STOCK_DAILY_PURCHASES_SEED,
  );
  const advancesState = useModuleRecords<StorekeeperCashAdvance>(
    STOCK_MODULE_KEYS.cashAdvances,
    STOCK_CASH_ADVANCES_SEED,
  );
  const pettyCashFundsState = useModuleRecords<PettyCashFund>(
    STOCK_MODULE_KEYS.pettyCashFunds,
    STOCK_PETTY_CASH_FUNDS_SEED,
  );
  const pettyCashLedgerState = useModuleRecords<PettyCashLedgerEntry>(
    STOCK_MODULE_KEYS.pettyCashLedger,
    STOCK_PETTY_CASH_LEDGER_SEED,
  );
  const settingsState = useModuleRecords<DailyPurchaseSettings>(
    STOCK_MODULE_KEYS.dailyPurchaseSettings,
    STOCK_DAILY_PURCHASE_SETTINGS_SEED,
  );

  const settings = useMemo(
    () => normalizeDailyPurchaseSettings(settingsState.records[0]),
    [settingsState.records],
  );

  // Rows from the durable purchase tables. The module-records cache can be wiped
  // by a hydrate that finds the server's module copy empty; keeping these apart
  // and merging them into what we return stops balances from flashing to 0.
  const [durable, setDurable] = useState<{
    purchases: DailyPurchaseDocument[];
    advances: StorekeeperCashAdvance[];
    pettyCashFunds: PettyCashFund[];
    pettyCashLedger: PettyCashLedgerEntry[];
  }>({ purchases: [], advances: [], pettyCashFunds: [], pettyCashLedger: [] });

  useEffect(() => {
    let active = true;
    const load = () => void loadDailyPurchasesSnapshot().then((snapshot) => {
      if (!active || !snapshot) return;
      setDurable({
        purchases: snapshot.purchases,
        advances: snapshot.advances,
        pettyCashFunds: snapshot.pettyCashFunds,
        pettyCashLedger: snapshot.pettyCashLedger,
      });
      purchasesState.setRecordsLocalOnly((prev) => {
        const merged = snapshot.purchases.length > 0 ? mergeDocumentsById(snapshot.purchases, prev) : prev;
        const remoteIds = new Set(snapshot.purchases.map((row) => row.id));
        for (const row of merged) {
          if (!remoteIds.has(row.id)) syncDailyPurchaseRecord(row);
        }
        return merged;
      });
      advancesState.setRecordsLocalOnly((prev) => {
        const merged = snapshot.advances.length > 0 ? mergeDocumentsById(snapshot.advances, prev) : prev;
        const remoteIds = new Set(snapshot.advances.map((row) => row.id));
        for (const row of merged) {
          if (!remoteIds.has(row.id)) syncCashAdvanceRecord(row);
        }
        return merged;
      });
      pettyCashFundsState.setRecordsLocalOnly((prev) => {
        const merged = snapshot.pettyCashFunds.length > 0 ? mergeDocumentsById(snapshot.pettyCashFunds, prev) : prev;
        const remoteIds = new Set(snapshot.pettyCashFunds.map((row) => row.id));
        for (const row of merged) {
          if (!remoteIds.has(row.id)) syncPettyCashFundRecord(row);
        }
        return merged;
      });
      pettyCashLedgerState.setRecordsLocalOnly((prev) => {
        const merged = snapshot.pettyCashLedger.length > 0 ? mergeDocumentsById(snapshot.pettyCashLedger, prev) : prev;
        const remoteIds = new Set(snapshot.pettyCashLedger.map((row) => row.id));
        for (const row of merged) {
          if (!remoteIds.has(row.id)) syncPettyCashLedgerRecord(row);
        }
        return merged;
      });
      if (snapshot.settings) {
        settingsState.setRecordsLocalOnly([normalizeDailyPurchaseSettings(snapshot.settings)]);
      }
    });
    load();
    // Refresh when the tab comes back so other devices' purchases show up.
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [
    advancesState.setRecordsLocalOnly,
    pettyCashFundsState.setRecordsLocalOnly,
    pettyCashLedgerState.setRecordsLocalOnly,
    purchasesState.setRecordsLocalOnly,
    settingsState.setRecordsLocalOnly,
  ]);

  const savePurchase = useCallback((document: DailyPurchaseDocument) => {
    purchasesState.setRecords((prev) => [document, ...prev.filter((row) => row.id !== document.id)]);
    syncDailyPurchaseRecord(document);
  }, [purchasesState]);

  const saveAdvance = useCallback((document: StorekeeperCashAdvance) => {
    advancesState.setRecords((prev) => [document, ...prev.filter((row) => row.id !== document.id)]);
    syncCashAdvanceRecord(document);
  }, [advancesState]);

  const savePettyCash = useCallback((fund: PettyCashFund, entry: PettyCashLedgerEntry) => {
    pettyCashFundsState.setRecords((prev) => [fund, ...prev.filter((row) => row.id !== fund.id)]);
    pettyCashLedgerState.setRecords((prev) => [entry, ...prev.filter((row) => row.id !== entry.id)]);
    syncPettyCashFundRecord(fund);
    syncPettyCashLedgerRecord(entry);
  }, [pettyCashFundsState, pettyCashLedgerState]);

  const saveSettings = useCallback((next: DailyPurchaseSettings) => {
    const saved = normalizeDailyPurchaseSettings({ ...next, updatedAt: nowIso() });
    settingsState.setRecords([saved]);
    syncDailyPurchaseSettingsRecord(saved);
  }, [settingsState]);

  // Live module records win when newer; durable rows fill in anything missing.
  const purchases = useMemo(
    () => mergeDocumentsById(purchasesState.records, durable.purchases),
    [purchasesState.records, durable.purchases],
  );
  const advances = useMemo(
    () => mergeDocumentsById(advancesState.records, durable.advances),
    [advancesState.records, durable.advances],
  );
  const pettyCashFunds = useMemo(
    () => mergeDocumentsById(pettyCashFundsState.records, durable.pettyCashFunds),
    [pettyCashFundsState.records, durable.pettyCashFunds],
  );
  const pettyCashLedger = useMemo(
    () => mergeDocumentsById(pettyCashLedgerState.records, durable.pettyCashLedger),
    [pettyCashLedgerState.records, durable.pettyCashLedger],
  );

  return {
    purchases,
    advances,
    pettyCashFunds,
    pettyCashLedger,
    settings,
    loading:
      purchasesState.loading ||
      advancesState.loading ||
      pettyCashFundsState.loading ||
      pettyCashLedgerState.loading ||
      settingsState.loading,
    backendError:
      purchasesState.backendError ||
      advancesState.backendError ||
      pettyCashFundsState.backendError ||
      pettyCashLedgerState.backendError ||
      settingsState.backendError,
    savePurchase,
    saveAdvance,
    savePettyCash,
    saveSettings,
  };
}

/**
 * Purchase requests for the notification bell/inbox: only the purchase list and
 * approval settings (live via module records), not the whole purchases module.
 */
export function usePurchaseApprovalSource(role: string | undefined) {
  const purchasesState = useModuleRecords<DailyPurchaseDocument>(
    STOCK_MODULE_KEYS.dailyPurchases,
    STOCK_DAILY_PURCHASES_SEED,
  );
  const settingsState = useModuleRecords<DailyPurchaseSettings>(
    STOCK_MODULE_KEYS.dailyPurchaseSettings,
    STOCK_DAILY_PURCHASE_SETTINGS_SEED,
  );
  return useMemo(
    () => ({
      canApprove: Boolean(role) && canApproveDailyPurchases(role!, settingsState.records[0]),
      purchases: purchasesState.records,
    }),
    [role, purchasesState.records, settingsState.records],
  );
}
