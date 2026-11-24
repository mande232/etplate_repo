import type {
  DailyPurchaseDocument,
  DailyPurchaseSettings,
  PettyCashFund,
  PettyCashLedgerEntry,
  StorekeeperCashAdvance,
} from "../daily-purchases.ts";
import { api, isBackendConfigured } from "./http.ts";
import { syncInventoryDocument } from "./inventory-persistence.ts";

function logError(scope: string, error: unknown) {
  console.error(`Daily purchases sync failed (${scope})`, error);
}

async function putCatalogRow(name: string, row: Record<string, unknown>) {
  await api(`/catalog/${name}`, { method: "PUT", body: { rows: [row] } });
}

function purchaseToRow(document: DailyPurchaseDocument) {
  return {
    id: document.id,
    document_number: document.documentNumber,
    purchase_date: document.purchaseDate,
    supplier_name: document.supplierName ?? null,
    purchased_by: document.purchasedBy,
    purchased_by_user_id: document.purchasedByUserId ?? null,
    destination_store: document.destinationStore,
    payment_method: document.paymentMethod,
    funding_source: document.fundingSource,
    cash_advance_id: document.cashAdvanceId ?? null,
    receipt_attachment_name: document.receiptAttachmentName ?? null,
    notes: document.notes ?? null,
    status: document.status,
    subtotal: document.subtotal,
    grv_id: document.grvId ?? null,
    grv_number: document.grvNumber ?? null,
    stock_received_at: document.stockReceivedAt ?? null,
    stock_received_by: document.stockReceivedBy ?? null,
    payload: document,
    approval_history: document.approvalHistory ?? [],
    created_at: document.createdAt,
    updated_at: document.updatedAt,
    submitted_at: document.submittedAt ?? null,
    approved_at: document.approvedAt ?? null,
    approved_by: document.approvedBy ?? null,
    rejected_at: document.rejectedAt ?? null,
    rejected_by: document.rejectedBy ?? null,
    rejection_reason: document.rejectionReason ?? null,
    active: true,
  };
}

function advanceToRow(advance: StorekeeperCashAdvance) {
  return {
    id: advance.id,
    document_number: advance.documentNumber,
    issued_date: advance.issuedDate,
    issued_at: advance.issuedAt,
    issued_by: advance.issuedBy,
    storekeeper: advance.storekeeper,
    storekeeper_user_id: advance.storekeeperUserId ?? null,
    destination_store: advance.destinationStore,
    amount: advance.amount,
    spent_amount: advance.spentAmount,
    returned_amount: advance.returnedAmount,
    reimbursed_amount: advance.reimbursedAmount,
    remaining_balance: advance.remainingBalance,
    status: advance.status,
    notes: advance.notes ?? null,
    purchase_ids: advance.purchaseIds,
    payload: advance,
    closed_at: advance.closedAt ?? null,
    closed_by: advance.closedBy ?? null,
    updated_at: new Date().toISOString(),
    active: true,
  };
}

function pettyCashFundToRow(fund: PettyCashFund) {
  return {
    id: fund.id,
    destination_store: fund.destinationStore,
    purchaser: fund.purchaser,
    purchaser_user_id: fund.purchaserUserId ?? null,
    started_on: fund.startedOn,
    balance: fund.balance,
    currency: fund.currency,
    payload: fund,
    created_at: fund.createdAt,
    updated_at: fund.updatedAt,
    created_by: fund.createdBy,
    active: true,
  };
}

function pettyCashLedgerToRow(entry: PettyCashLedgerEntry) {
  return {
    id: entry.id,
    fund_id: entry.fundId,
    entry_type: entry.type,
    amount: entry.amount,
    balance_after: entry.balanceAfter,
    entry_date: entry.date,
    notes: entry.notes ?? null,
    payload: entry,
    created_by: entry.createdBy,
    created_at: entry.createdAt,
    updated_at: entry.updatedAt ?? entry.createdAt,
    active: true,
  };
}

function documentFromPayload<T>(payload: unknown, fallback?: T): T | null {
  if (payload && typeof payload === "object") return payload as T;
  return fallback ?? null;
}

function mergeById<T extends { id: string; updatedAt?: string }>(primary: T[], secondary: T[]) {
  const map = new Map<string, T>();
  for (const row of secondary) map.set(row.id, row);
  for (const row of primary) {
    const current = map.get(row.id);
    if (!current || (row.updatedAt ?? "") >= (current.updatedAt ?? "")) map.set(row.id, row);
  }
  return [...map.values()];
}

export async function upsertDailyPurchaseRecord(document: DailyPurchaseDocument) {
  if (!isBackendConfigured) return;
  await putCatalogRow("daily-purchases", purchaseToRow(document));
  syncInventoryDocument({
    id: document.id,
    documentType: "Daily Store Purchase",
    documentNumber: document.documentNumber,
    status: document.status,
    createdBy: document.purchasedBy,
    createdAt: document.createdAt,
    location: document.destinationStore,
    payload: document,
    approvalHistory: document.approvalHistory,
    postedAt: document.status === "Approved" ? document.approvedAt : undefined,
  });
}

export async function upsertCashAdvanceRecord(advance: StorekeeperCashAdvance) {
  if (!isBackendConfigured) return;
  await putCatalogRow("cash-advances", advanceToRow(advance));
  syncInventoryDocument({
    id: advance.id,
    documentType: "Supplier Purchase Loan",
    documentNumber: advance.documentNumber,
    status: advance.status,
    createdBy: advance.issuedBy,
    createdAt: advance.issuedAt,
    location: advance.destinationStore,
    payload: advance,
    postedAt: advance.status === "Closed" ? advance.closedAt : undefined,
  });
}

export async function upsertDailyPurchaseSettingsRecord(settings: DailyPurchaseSettings) {
  if (!isBackendConfigured) return;
  await putCatalogRow("daily-purchase-settings", {
    id: "daily-purchase-settings",
    require_approval: settings.requireApproval,
    approver_roles: settings.approverRoles,
    categories: settings.categories,
    updated_by: settings.updatedBy,
  });
}

export function syncDailyPurchaseRecord(document: DailyPurchaseDocument) {
  if (!isBackendConfigured) return;
  void upsertDailyPurchaseRecord(document).catch((error) => logError("purchase", error));
}

export function syncCashAdvanceRecord(advance: StorekeeperCashAdvance) {
  if (!isBackendConfigured) return;
  void upsertCashAdvanceRecord(advance).catch((error) => logError("advance", error));
}

export function syncDailyPurchaseSettingsRecord(settings: DailyPurchaseSettings) {
  if (!isBackendConfigured) return;
  void upsertDailyPurchaseSettingsRecord(settings).catch((error) => logError("settings", error));
}

export async function upsertPettyCashFundRecord(fund: PettyCashFund) {
  if (!isBackendConfigured) return;
  await putCatalogRow("petty-cash-funds", pettyCashFundToRow(fund));
}

export async function upsertPettyCashLedgerRecord(entry: PettyCashLedgerEntry) {
  if (!isBackendConfigured) return;
  await putCatalogRow("petty-cash-ledger", pettyCashLedgerToRow(entry));
}

export function syncPettyCashFundRecord(fund: PettyCashFund) {
  if (!isBackendConfigured) return;
  void upsertPettyCashFundRecord(fund).catch((error) => logError("petty-cash-fund", error));
}

export function syncPettyCashLedgerRecord(entry: PettyCashLedgerEntry) {
  if (!isBackendConfigured) return;
  void upsertPettyCashLedgerRecord(entry).catch((error) => logError("petty-cash-ledger", error));
}

type PayloadRow = { payload: unknown };

/** Older purchase documents were kept only as inventory documents. */
async function loadFromInventoryDocuments() {
  try {
    const { rows } = await api<{ rows: (PayloadRow & { document_type: string })[] }>(
      "/inventory/documents",
      { query: { types: "Daily Store Purchase,Supplier Purchase Loan,Storekeeper Cash Advance" } },
    );
    const ofType = <T>(...types: string[]) =>
      rows
        .filter((row) => types.includes(row.document_type))
        .flatMap((row) => documentFromPayload<T>(row.payload) ?? []);
    return {
      purchases: ofType<DailyPurchaseDocument>("Daily Store Purchase"),
      advances: ofType<StorekeeperCashAdvance>("Supplier Purchase Loan", "Storekeeper Cash Advance"),
    };
  } catch {
    return { purchases: [], advances: [] };
  }
}

export async function loadDailyPurchasesSnapshot(): Promise<{
  purchases: DailyPurchaseDocument[];
  advances: StorekeeperCashAdvance[];
  pettyCashFunds: PettyCashFund[];
  pettyCashLedger: PettyCashLedgerEntry[];
  settings: DailyPurchaseSettings | null;
} | null> {
  if (!isBackendConfigured) return null;

  const rowsOf = async <T>(name: string) => {
    try {
      const { rows } = await api<{ rows: T[] }>(`/catalog/${name}`);
      return rows;
    } catch (error) {
      logError(`load ${name}`, error);
      return [] as T[];
    }
  };
  const payloads = <T>(rows: PayloadRow[]) =>
    rows.flatMap((row) => documentFromPayload<T>(row.payload) ?? []);

  const [purchaseRows, advanceRows, fundRows, ledgerRows, settingsRows, legacy] = await Promise.all([
    rowsOf<PayloadRow>("daily-purchases"),
    rowsOf<PayloadRow>("cash-advances"),
    rowsOf<PayloadRow>("petty-cash-funds"),
    rowsOf<PayloadRow>("petty-cash-ledger"),
    rowsOf<Record<string, unknown>>("daily-purchase-settings"),
    loadFromInventoryDocuments(),
  ]);

  const purchasesFromTable = payloads<DailyPurchaseDocument>(purchaseRows);
  const advancesFromTable = payloads<StorekeeperCashAdvance>(advanceRows);
  const pettyCashFunds = payloads<PettyCashFund>(fundRows);
  const pettyCashLedger = payloads<PettyCashLedgerEntry>(ledgerRows);
  const purchasesFromDocs = legacy.purchases;

  const purchases = mergeById(purchasesFromTable, purchasesFromDocs);
  const advances = mergeById(advancesFromTable, legacy.advances);

  const settingsRow = (settingsRows.find((row) => row.id === "daily-purchase-settings") ?? null) as
    | {
        require_approval?: boolean;
        approver_roles?: string[];
        categories?: DailyPurchaseSettings["categories"];
        updated_at?: string;
        updated_by?: string;
      }
    | null;
  const settings = settingsRow
    ? {
        id: "daily-purchase-settings" as const,
        requireApproval: settingsRow.require_approval !== false,
        approverRoles: settingsRow.approver_roles ?? [],
        categories: settingsRow.categories ?? [],
        updatedAt: settingsRow.updated_at ?? new Date().toISOString(),
        updatedBy: settingsRow.updated_by ?? "System",
      }
    : null;

  return { purchases, advances, pettyCashFunds, pettyCashLedger, settings };
}
