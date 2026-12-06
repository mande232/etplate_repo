import {
  FINAL_ORDER_STATUSES,
  type Customer,
  type ExpenseRecord,
  type MenuItem,
  type Order,
  type PaymentLedgerEntry,
  type PaymentStatus,
  type PurchaseOrder,
  type Reservation,
  type SalesRecord,
  type SeatingArea,
  type StockItem,
  type StationTicketStatus,
  type Supplier,
  type Table,
} from "../demo-data";
import {
  DEFAULT_RESTAURANT_PROFILE,
  normalizeRestaurantProfile,
  type RestaurantProfile,
} from "../brand";
import type { GuestOrderRequest } from "../guest-ordering";
import { resolveOrderSnapshot } from "../order-snapshot.ts";
import {
  api,
  ApiError,
  getSessionUser,
  getTenantSlug,
  isBackendConfigured,
  normalizeTenantSlug,
  publicApi,
} from "./http.ts";
import {
  subscribeDbChanges,
  subscribeOpsEvents,
  subscribeRealtimeStatus,
  type RealtimeStatus,
} from "./realtime.ts";
import { orderLinesTotal, orderReportDayKey } from "../orders-ops";
import { paymentDateKey } from "../sales-analytics";

type MenuItemRow = {
  id: string;
  name_en: string;
  name_am: string;
  category: string;
  price: number | string;
  vip_price?: number | string | null;
  single_price?: number | string | null;
  double_price?: number | string | null;
  half_bottle_price?: number | string | null;
  vvip_price?: number | string | null;
  vvip_single_price?: number | string | null;
  vvip_double_price?: number | string | null;
  vvip_half_bottle_price?: number | string | null;
  cost: number | string;
  station: string;
  emoji: string;
  veg: boolean | null;
  pricing_mode?: string | null;
  unit_label?: string | null;
  default_qty?: number | string | null;
  qty_step?: number | string | null;
  stock_sku?: string | null;
};

type MenuCategoryRow = {
  name: string;
  position: number | null;
};

type TableRow = {
  id: string;
  label: string;
  seats: number;
  area: string;
  status: Table["status"];
  guests: number | null;
  server: string | null;
  server_id?: string | null;
  open_min: number | null;
  total: number | string | null;
};

/** Order staff-id columns and the Order field each maps to. Settled by the server. */
const ORDER_STAFF_ID_COLUMNS = [
  ["waiter_id", "waiterId"],
  ["ordered_by_waiter_id", "orderedByWaiterId"],
  ["entered_by_cashier_id", "enteredByCashierId"],
  ["receipt_generated_by_id", "receiptGeneratedById"],
  ["closed_by_cashier_id", "closedByCashierId"],
  ["waiter_transfer_requested_to_id", "waiterTransferRequestedToId"],
] as const satisfies readonly (readonly [string, keyof Order])[];

type OrderStaffIdColumn = (typeof ORDER_STAFF_ID_COLUMNS)[number][0];

function orderStaffIdsFromRow(row: Partial<Record<OrderStaffIdColumn, string | null>>) {
  const ids: Partial<Pick<Order, (typeof ORDER_STAFF_ID_COLUMNS)[number][1]>> = {};
  for (const [column, field] of ORDER_STAFF_ID_COLUMNS) {
    const value = row[column];
    if (typeof value === "string" && value) ids[field] = value;
  }
  return ids;
}

function orderStaffIdsToRow(order: Order) {
  const row: Partial<Record<OrderStaffIdColumn, string | null>> = {};
  for (const [column, field] of ORDER_STAFF_ID_COLUMNS) row[column] = order[field] ?? null;
  return row;
}

/** Apply the staff ids the server settled on save (`staffIds[orderId]`). Same object if unchanged. */
export function applyOrderStaffIds(order: Order, ids: Record<string, string | null> | undefined): Order {
  if (!ids) return order;
  let next: Order | null = null;
  for (const [column, field] of ORDER_STAFF_ID_COLUMNS) {
    if (!(column in ids)) continue;
    const value = ids[column] || undefined;
    if ((order[field] ?? undefined) === value) continue;
    next ??= { ...order };
    next[field] = value;
  }
  return next ?? order;
}

type OrderRow = Partial<Record<OrderStaffIdColumn, string | null>> & {
  id: string;
  version?: number | string | null;
  order_no: string;
  source: Order["source"];
  ref: string;
  customer_name: string | null;
  area: string;
  table_number: string;
  ordered_by_waiter: string;
  waiter: string;
  entered_by_cashier: string;
  server: string | null;
  items: unknown;
  station_tickets: unknown;
  sent_at: string;
  requested_at: string | null;
  cashier_accepted_at: string | null;
  station_sent_at: string | null;
  status: Order["status"];
  payment_status: PaymentStatus;
  opened_min: number;
  total: number | string;
  receipt: unknown;
  receipt_number: string | null;
  receipt_generated_at: string | null;
  receipt_generated_by: string | null;
  locked_for_editing: boolean | null;
  manager_authorized_changes_by: string | null;
  manager_authorized_changes_at: string | null;
  payment_received_at: string | null;
  closed_by_cashier: string | null;
  cancelled_at: string | null;
  void_requested_by: string | null;
  void_requested_at: string | null;
  void_reason: string | null;
  void_requested_lines?: unknown;
  cancelled_by: string | null;
  payment: unknown;
  return_requested_by?: string | null;
  return_requested_at?: string | null;
  return_reason?: string | null;
  return_requested_lines?: unknown;
  returned_at?: string | null;
  returned_by?: string | null;
  lines_updated_at?: string | null;
  cancel_reason?: string | null;
  stock_exception_outcome?: string | null;
  waiter_transfers?: unknown;
  waiter_transfer_requested_to?: string | null;
  waiter_transfer_requested_by?: string | null;
  waiter_transfer_requested_at?: string | null;
  table_cleared_at?: string | null;
  table_cleared_by?: string | null;
  bono_print_count?: number | string | null;
  bono_last_printed_at?: string | null;
  bono_last_printed_by?: string | null;
  bono_reprint_requested_by?: string | null;
  bono_reprint_requested_at?: string | null;
  created_at?: string;
  updated_at?: string;
};

type StockRow = {
  sku: string;
  name?: string | null;
  unit?: string | null;
  store?: string | null;
  on_hand?: number | string | null;
  reorder_qty?: number | string | null;
  value?: number | string | null;
  supplier?: string | null;
};

type SupplierRow = {
  id: string;
  name: string;
  contact: string | null;
  category: string;
  outstanding: number | string;
  status: string;
  store?: string | null;
};

type ReservationRow = {
  id: string;
  name: string;
  phone: string;
  time: string;
  party: number;
  table_ref: string;
  deposit: number | string;
  status: string;
};

type CustomerRow = {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  visits: number;
  spent: number | string;
  tier: string;
  last_visit: string;
  points: number;
  feedback: string | null;
};

type PaymentRow = {
  id: string;
  ref: string;
  method: PaymentLedgerEntry["method"];
  amount: number | string;
  table_ref: string | null;
  cashier: string | null;
  time: string | null;
  status: PaymentLedgerEntry["status"];
  order_id: string | null;
  collected_by_waiter: string | null;
  received_by_cashier: string | null;
  amount_received: number | string | null;
  change_amount: number | string | null;
  receipt_number: string | null;
  payment_received_at: string | null;
  closed_by_cashier: string | null;
  raw_payment?: unknown;
};

type SalesRow = {
  id: string;
  data: unknown;
};

type ExpenseRow = {
  id: string;
  data: unknown;
};

type PurchaseOrderRow = {
  id: string;
  supplier: string;
  sku: string;
  item: string;
  qty: number | string;
  unit: string;
  unit_cost: number | string;
  total: number | string;
  status: string;
  date: string;
  store?: string | null;
};

type GuestOrderRow = {
  id: string;
  table_number: string;
  area: string;
  waiter: string;
  status: GuestOrderRequest["status"];
  note: string | null;
  created_at_text: string;
  total: number | string;
  items: unknown;
};

type ModuleRecordRow = {
  record_id: string;
  data: unknown;
};

export type BackendSnapshot = {
  menuItems: MenuItem[];
  menuCategories: string[];
  tables: Table[];
  orders: Order[];
  deletedOrderIds: string[];
  stations: string[];
  stock: StockItem[];
  suppliers: Supplier[];
  reservations: Reservation[];
  customers: Customer[];
  payments: PaymentLedgerEntry[];
  salesRecords: SalesRecord[];
  expenseRecords: ExpenseRecord[];
  purchaseOrders: PurchaseOrder[];
  guestOrderRequests: GuestOrderRequest[];
  restaurantProfile: RestaurantProfile;
};

function numberFrom(value: number | string | null | undefined, fallback = 0) {
  if (typeof value === "number") return Number.isFinite(value) ? value : fallback;
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

function arrayFrom<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function nullable<T>(value: T | undefined): T | null {
  return value ?? null;
}

function paymentsFromClosedOrders(orders: Order[]): PaymentLedgerEntry[] {
  const rows: PaymentLedgerEntry[] = [];
  for (const order of orders) {
    const payment = order.payment;
    if (!payment) continue;
    if (order.status !== "CLOSED" && order.paymentStatus !== "Paid") continue;
    rows.push({
      id: `ordpay-${order.id}`,
      ref: payment.receiptNumber || order.receiptNumber || order.orderNo,
      method: payment.method,
      amount: numberFrom(payment.totalAmount ?? order.total),
      table: `${order.area} ${order.tableNumber}`.trim(),
      cashier: payment.receivedByCashier || order.closedByCashier || "",
      time: payment.paymentReceivedAt || payment.closedAt || "",
      status: "Settled",
      orderId: order.id,
      collectedByWaiter: payment.collectedByWaiter || order.waiter,
      receivedByCashier: payment.receivedByCashier,
      amountReceived: payment.amountReceived,
      changeAmount: payment.changeAmount,
      tipAmount: payment.tipAmount,
      receiptNumber: payment.receiptNumber || order.receiptNumber,
      paymentReceivedAt: payment.paymentReceivedAt,
      closedByCashier: payment.closedByCashier || order.closedByCashier,
      reportDate: payment.reportDate ?? orderReportDayKey(order) ?? undefined,
    });
  }
  return rows;
}

function mergePaymentLedgers(fromTable: PaymentLedgerEntry[], fromOrders: PaymentLedgerEntry[]) {
  const byOrderId = new Set(fromTable.map((row) => row.orderId).filter(Boolean));
  const extra = fromOrders.filter((row) => !row.orderId || !byOrderId.has(row.orderId));
  return dedupeById([...fromTable, ...extra]);
}

function textFrom(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function unitLabelFromRow(row: MenuItemRow) {
  const category = row.category.trim();
  const id = row.id.trim().toLowerCase();
  const station = row.station.trim().toLowerCase();

  if (id === "derek-enjera" || id === "foyel") return "Piece";
  if (id === "telba-juice") return "Glass";
  if (row.pricing_mode === "kg" || category === "Meat" || station.includes("butcher")) return "kg";
  if (["Breakfast", "Vegetarian", "Mains", "Starters"].includes(category)) return "Plate";
  if (["Drinks", "Beer", "Soft Drinks", "Water", "Other Drinks", "Spirits"].includes(category))
    return "Bottle";
  return undefined;
}

function menuItemFromRow(row: MenuItemRow): MenuItem {
  const category = textFrom(row.category).trim();
  const station = textFrom(row.station, "Kitchen").trim() || "Kitchen";
  const pricingMode = row.pricing_mode === "kg" ? "kg" : "unit";
  const storedUnitLabel = row.unit_label?.trim() || undefined;
  // Only treat stock_sku as valid if it looks like a managed stock item id (starts with "stk-")
  // or is explicitly set to a non-empty value that differs from the menu item id.
  // Old seed data set stock_sku = menu item id, which never matches StockManagedItem ids.
  const rawSku = row.stock_sku?.trim() || undefined;
  const stockSku = rawSku && rawSku !== row.id && rawSku.startsWith("stk-") ? rawSku : undefined;
  const categoryLower = category.toLowerCase();
  const isSpirits = categoryLower === "spirits" || categoryLower === "whisky";
  const vipFromRow =
    row.vip_price === null || row.vip_price === undefined ? undefined : numberFrom(row.vip_price);
  const singleFromRow =
    row.single_price === null || row.single_price === undefined ? undefined : numberFrom(row.single_price);
  const doubleFromRow =
    row.double_price === null || row.double_price === undefined ? undefined : numberFrom(row.double_price);
  const halfFromRow =
    row.half_bottle_price === null || row.half_bottle_price === undefined
      ? undefined
      : numberFrom(row.half_bottle_price);
  const migratedDouble = isSpirits && doubleFromRow == null && vipFromRow != null && vipFromRow > 0 ? vipFromRow : undefined;
  const migratedSingle =
    isSpirits && singleFromRow == null && migratedDouble != null
      ? Math.round((migratedDouble / 2) * 100) / 100
      : undefined;
  const bottlePrice = numberFrom(row.price);
  const optionalPrice = (value: number | string | null | undefined) =>
    value === null || value === undefined ? undefined : numberFrom(value);
  const migratedHalf =
    isSpirits && halfFromRow == null && bottlePrice > 0
      ? Math.round((bottlePrice / 2) * 100) / 100
      : undefined;
  return {
    id: row.id,
    name_en: textFrom(row.name_en),
    name_am: textFrom(row.name_am),
    category,
    price: bottlePrice,
    vipPrice: isSpirits ? undefined : vipFromRow,
    singlePrice: singleFromRow ?? migratedSingle,
    doublePrice: doubleFromRow ?? migratedDouble,
    halfBottlePrice: halfFromRow ?? migratedHalf,
    vvipPrice: optionalPrice(row.vvip_price),
    vvipSinglePrice: isSpirits ? optionalPrice(row.vvip_single_price) : undefined,
    vvipDoublePrice: isSpirits ? optionalPrice(row.vvip_double_price) : undefined,
    vvipHalfBottlePrice: isSpirits ? optionalPrice(row.vvip_half_bottle_price) : undefined,
    cost: numberFrom(row.cost),
    station,
    emoji: textFrom(row.emoji),
    veg: Boolean(row.veg),
    pricingMode,
    unitLabel: storedUnitLabel ?? unitLabelFromRow(row),
    defaultQty: numberFrom(row.default_qty ?? (pricingMode === "kg" ? 1 : 1)),
    qtyStep: numberFrom(row.qty_step ?? (pricingMode === "kg" ? 0.25 : 1)),
    stockSku,
  };
}

function menuItemToRow(item: MenuItem, options?: { includeUnitLabel?: boolean }) {
  const row: Record<string, unknown> = {
    id: item.id,
    name_en: item.name_en,
    name_am: item.name_am ?? "",
    category: item.category,
    price: item.price,
    vip_price: item.vipPrice ?? null,
    single_price: item.singlePrice ?? null,
    double_price: item.doublePrice ?? null,
    half_bottle_price: item.halfBottlePrice ?? null,
    vvip_price: item.vvipPrice ?? null,
    vvip_single_price: item.vvipSinglePrice ?? null,
    vvip_double_price: item.vvipDoublePrice ?? null,
    vvip_half_bottle_price: item.vvipHalfBottlePrice ?? null,
    cost: item.cost,
    station: item.station,
    emoji: item.emoji ?? "",
    veg: Boolean(item.veg),
    pricing_mode: item.pricingMode === "kg" ? "kg" : "unit",
    default_qty: item.defaultQty ?? 1,
    qty_step: item.qtyStep ?? 1,
    stock_sku: item.stockSku ?? "",
    active: true,
    updated_at: new Date().toISOString(),
  };
  if (options?.includeUnitLabel !== false) {
    row.unit_label = item.unitLabel ?? null;
  }
  return row;
}

function menuCategoriesFromRows(rows: MenuCategoryRow[]) {
  return rows
    .map((row) => row.name?.trim())
    .filter((name): name is string => Boolean(name))
    .filter(
      (name, index, list) =>
        list.findIndex((item) => item.toLowerCase() === name.toLowerCase()) === index,
    );
}

function tableFromRow(row: TableRow): Table {
  return {
    id: row.id,
    label: row.label,
    seats: row.seats,
    area: row.area,
    status: row.status,
    guests: row.guests ?? undefined,
    server: row.server ?? undefined,
    serverId: row.server_id ?? undefined,
    openMin: row.open_min ?? undefined,
    total: row.total === null ? undefined : numberFrom(row.total),
  };
}

function tableToRow(table: Table) {
  return {
    id: table.id,
    label: table.label,
    seats: table.seats,
    area: table.area,
    status: table.status,
    guests: nullable(table.guests),
    server: nullable(table.server),
    server_id: nullable(table.serverId),
    open_min: nullable(table.openMin),
    total: nullable(table.total),
    active: true,
    updated_at: new Date().toISOString(),
  };
}

function orderFromRow(row: OrderRow): Order {
  return {
    id: row.id,
    version: row.version == null ? undefined : numberFrom(row.version),
    orderNo: row.order_no,
    source: row.source,
    ref: row.ref,
    customerName: row.customer_name ?? undefined,
    area: row.area as SeatingArea,
    tableNumber: row.table_number,
    orderedByWaiter: row.ordered_by_waiter,
    waiter: row.waiter,
    enteredByCashier: row.entered_by_cashier,
    ...orderStaffIdsFromRow(row),
    server: row.server ?? undefined,
    items: arrayFrom(row.items),
    stationTickets: arrayFrom(row.station_tickets),
    sentAt: row.sent_at,
    requestedAt: row.requested_at ?? undefined,
    cashierAcceptedAt: row.cashier_accepted_at ?? undefined,
    stationSentAt: row.station_sent_at ?? undefined,
    status: row.status,
    paymentStatus: row.payment_status,
    openedMin: row.opened_min,
    // Heals orders saved with a drifted total: the lines are the source of truth.
    total: orderLinesTotal(arrayFrom(row.items)) ?? numberFrom(row.total),
    receipt:
      row.receipt && typeof row.receipt === "object"
        ? (row.receipt as Order["receipt"])
        : undefined,
    receiptNumber: row.receipt_number ?? undefined,
    receiptGeneratedAt: row.receipt_generated_at ?? undefined,
    receiptGeneratedBy: row.receipt_generated_by ?? undefined,
    lockedForEditing: row.locked_for_editing ?? undefined,
    managerAuthorizedChangesBy: row.manager_authorized_changes_by ?? undefined,
    managerAuthorizedChangesAt: row.manager_authorized_changes_at ?? undefined,
    paymentReceivedAt: row.payment_received_at ?? undefined,
    closedByCashier: row.closed_by_cashier ?? undefined,
    cancelledAt: row.cancelled_at ?? undefined,
    cancelledBy: row.cancelled_by ?? undefined,
    voidRequestedBy: row.void_requested_by ?? undefined,
    voidRequestedAt: row.void_requested_at ?? undefined,
    voidReason: row.void_reason ?? undefined,
    voidRequestedLines: Array.isArray(row.void_requested_lines)
      ? (row.void_requested_lines as Order["voidRequestedLines"])
      : undefined,
    returnRequestedBy: row.return_requested_by ?? undefined,
    returnRequestedAt: row.return_requested_at ?? undefined,
    returnReason: row.return_reason ?? undefined,
    returnRequestedLines: Array.isArray(row.return_requested_lines)
      ? (row.return_requested_lines as Order["returnRequestedLines"])
      : undefined,
    returnedAt: row.returned_at ?? undefined,
    returnedBy: row.returned_by ?? undefined,
    linesUpdatedAt: row.lines_updated_at ?? undefined,
    cancelReason: row.cancel_reason ?? undefined,
    stockExceptionOutcome: (row.stock_exception_outcome as Order["stockExceptionOutcome"]) ?? undefined,
    payment:
      row.payment && typeof row.payment === "object"
        ? (row.payment as Order["payment"])
        : undefined,
    waiterTransfers: Array.isArray(row.waiter_transfers)
      ? (row.waiter_transfers as Order["waiterTransfers"])
      : undefined,
    waiterTransferRequestedTo: row.waiter_transfer_requested_to ?? undefined,
    waiterTransferRequestedBy: row.waiter_transfer_requested_by ?? undefined,
    waiterTransferRequestedAt: row.waiter_transfer_requested_at ?? undefined,
    tableClearedAt: row.table_cleared_at ?? undefined,
    tableClearedBy: row.table_cleared_by ?? undefined,
    bonoPrintCount: row.bono_print_count == null ? undefined : numberFrom(row.bono_print_count),
    bonoLastPrintedAt: row.bono_last_printed_at ?? undefined,
    bonoLastPrintedBy: row.bono_last_printed_by ?? undefined,
    bonoReprintRequestedBy: row.bono_reprint_requested_by ?? undefined,
    bonoReprintRequestedAt: row.bono_reprint_requested_at ?? undefined,
    createdAtIso: row.created_at ?? undefined,
  };
}

function orderToRow(order: Order) {
  return {
    id: order.id,
    order_no: order.orderNo,
    source: order.source,
    ref: order.ref,
    customer_name: nullable(order.customerName),
    area: order.area,
    table_number: order.tableNumber,
    ordered_by_waiter: order.orderedByWaiter,
    waiter: order.waiter,
    entered_by_cashier: order.enteredByCashier,
    ...orderStaffIdsToRow(order),
    server: nullable(order.server),
    items: order.items,
    station_tickets: order.stationTickets,
    sent_at: order.sentAt,
    requested_at: nullable(order.requestedAt),
    cashier_accepted_at: nullable(order.cashierAcceptedAt),
    station_sent_at: nullable(order.stationSentAt),
    status: order.status,
    payment_status: order.paymentStatus,
    opened_min: order.openedMin,
    total: orderLinesTotal(order.items) ?? order.total,
    receipt: order.receipt ?? null,
    receipt_number: nullable(order.receiptNumber),
    receipt_generated_at: nullable(order.receiptGeneratedAt),
    receipt_generated_by: nullable(order.receiptGeneratedBy),
    locked_for_editing: nullable(order.lockedForEditing),
    manager_authorized_changes_by: nullable(order.managerAuthorizedChangesBy),
    manager_authorized_changes_at: nullable(order.managerAuthorizedChangesAt),
    payment_received_at: nullable(order.paymentReceivedAt),
    closed_by_cashier: nullable(order.closedByCashier),
    cancelled_at: nullable(order.cancelledAt),
    cancelled_by: nullable(order.cancelledBy),
    void_requested_by: nullable(order.voidRequestedBy),
    void_requested_at: nullable(order.voidRequestedAt),
    void_reason: nullable(order.voidReason),
    void_requested_lines: order.voidRequestedLines ?? [],
    return_requested_by: nullable(order.returnRequestedBy),
    return_requested_at: nullable(order.returnRequestedAt),
    return_reason: nullable(order.returnReason),
    return_requested_lines: order.returnRequestedLines ?? [],
    returned_at: nullable(order.returnedAt),
    returned_by: nullable(order.returnedBy),
    lines_updated_at: nullable(order.linesUpdatedAt),
    cancel_reason: nullable(order.cancelReason),
    stock_exception_outcome: nullable(order.stockExceptionOutcome),
    payment: order.payment ?? null,
    waiter_transfers: order.waiterTransfers ?? [],
    waiter_transfer_requested_to: nullable(order.waiterTransferRequestedTo),
    waiter_transfer_requested_by: nullable(order.waiterTransferRequestedBy),
    waiter_transfer_requested_at: nullable(order.waiterTransferRequestedAt),
    table_cleared_at: nullable(order.tableClearedAt),
    table_cleared_by: nullable(order.tableClearedBy),
    bono_print_count: order.bonoPrintCount ?? 0,
    bono_last_printed_at: nullable(order.bonoLastPrintedAt),
    bono_last_printed_by: nullable(order.bonoLastPrintedBy),
    bono_reprint_requested_by: nullable(order.bonoReprintRequestedBy),
    bono_reprint_requested_at: nullable(order.bonoReprintRequestedAt),
    updated_at: new Date().toISOString(),
  };
}

function stockFromRow(row: StockRow): StockItem {
  return {
    sku: row.sku,
    name: row.name?.trim() || row.sku,
    unit: row.unit ?? "",
    store: row.store ?? "",
    onHand: numberFrom(row.on_hand),
    reorder: numberFrom(row.reorder_qty),
    value: numberFrom(row.value),
    supplier: row.supplier ?? "",
  };
}

function stockToRow(item: StockItem) {
  return {
    sku: item.sku,
    name: item.name,
    unit: item.unit,
    store: item.store,
    on_hand: item.onHand,
    reorder_qty: item.reorder,
    value: item.value,
    supplier: item.supplier,
    active: true,
    updated_at: new Date().toISOString(),
  };
}

function supplierFromRow(row: SupplierRow): Supplier {
  return {
    id: row.id,
    name: row.name,
    contact: row.contact ?? "",
    category: row.category,
    outstanding: numberFrom(row.outstanding),
    status: row.status,
    store: row.store === "Store 2" ? "Store 2" : "Store 1",
  };
}

function supplierToRow(supplier: Supplier) {
  return {
    id: supplier.id,
    name: supplier.name,
    contact: supplier.contact,
    category: supplier.category,
    outstanding: supplier.outstanding,
    status: supplier.status,
    store: supplier.store === "Store 2" ? "Store 2" : "Store 1",
    active: true,
    updated_at: new Date().toISOString(),
  };
}

function reservationFromRow(row: ReservationRow): Reservation {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    time: row.time,
    party: row.party,
    table: row.table_ref,
    deposit: numberFrom(row.deposit),
    status: row.status,
  };
}

function reservationToRow(reservation: Reservation) {
  return {
    id: reservation.id,
    name: reservation.name,
    phone: reservation.phone,
    time: reservation.time,
    party: reservation.party,
    table_ref: reservation.table,
    deposit: reservation.deposit,
    status: reservation.status,
    active: true,
    updated_at: new Date().toISOString(),
  };
}

function customerFromRow(row: CustomerRow): Customer {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email ?? "",
    visits: row.visits,
    spent: numberFrom(row.spent),
    tier: row.tier,
    lastVisit: row.last_visit,
    points: row.points,
    feedback: row.feedback ?? "",
  };
}

function customerToRow(customer: Customer) {
  return {
    id: customer.id,
    name: customer.name,
    phone: customer.phone,
    email: nullable(customer.email),
    visits: customer.visits,
    spent: customer.spent,
    tier: customer.tier,
    last_visit: customer.lastVisit,
    points: customer.points,
    feedback: customer.feedback,
    active: true,
    updated_at: new Date().toISOString(),
  };
}

function paymentFromRow(row: PaymentRow): PaymentLedgerEntry {
  const raw =
    row.raw_payment && typeof row.raw_payment === "object"
      ? (row.raw_payment as Partial<PaymentLedgerEntry>)
      : null;
  const reportDate =
    typeof raw?.reportDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.reportDate.trim())
      ? raw.reportDate.trim()
      : undefined;
  return {
    id: row.id,
    ref: row.ref,
    method: row.method,
    amount: numberFrom(row.amount),
    table: row.table_ref ?? "",
    cashier: row.cashier ?? "",
    time: row.time ?? "",
    status: row.status,
    orderId: row.order_id ?? undefined,
    collectedByWaiter: row.collected_by_waiter ?? undefined,
    receivedByCashier: row.received_by_cashier ?? undefined,
    amountReceived: row.amount_received === null ? undefined : numberFrom(row.amount_received),
    changeAmount: row.change_amount === null ? undefined : numberFrom(row.change_amount),
    tipAmount: typeof raw?.tipAmount === "number" ? raw.tipAmount : undefined,
    receiptNumber: row.receipt_number ?? undefined,
    paymentReceivedAt: row.payment_received_at ?? undefined,
    closedByCashier: row.closed_by_cashier ?? undefined,
    reportDate,
  };
}

function paymentToRow(payment: PaymentLedgerEntry) {
  return {
    id: payment.id,
    order_id: nullable(payment.orderId),
    ref: payment.ref,
    method: payment.method,
    amount: payment.amount,
    table_ref: payment.table,
    cashier: payment.cashier,
    time: payment.time,
    status: payment.status,
    collected_by_waiter: nullable(payment.collectedByWaiter),
    received_by_cashier: nullable(payment.receivedByCashier),
    amount_received: nullable(payment.amountReceived),
    change_amount: nullable(payment.changeAmount),
    receipt_number: nullable(payment.receiptNumber),
    payment_received_at: nullable(payment.paymentReceivedAt),
    closed_by_cashier: nullable(payment.closedByCashier),
    raw_payment: payment,
  };
}

function purchaseOrderFromRow(row: PurchaseOrderRow): PurchaseOrder {
  return {
    id: row.id,
    supplier: row.supplier,
    sku: row.sku,
    item: row.item,
    qty: numberFrom(row.qty),
    unit: row.unit,
    unitCost: numberFrom(row.unit_cost),
    total: numberFrom(row.total),
    status: row.status,
    date: row.date,
    store: row.store === "Store 2" ? "Store 2" : "Store 1",
  };
}

function purchaseOrderToRow(po: PurchaseOrder) {
  return {
    id: po.id,
    supplier: po.supplier,
    sku: po.sku,
    item: po.item,
    qty: po.qty,
    unit: po.unit,
    unit_cost: po.unitCost,
    total: po.total,
    status: po.status,
    date: po.date,
    store: po.store === "Store 2" ? "Store 2" : "Store 1",
    active: true,
    updated_at: new Date().toISOString(),
  };
}

function guestOrderFromRow(row: GuestOrderRow): GuestOrderRequest {
  return {
    id: row.id,
    tableNumber: row.table_number,
    area: row.area,
    waiter: row.waiter,
    status: row.status,
    note: row.note ?? "",
    createdAt: row.created_at_text,
    total: numberFrom(row.total),
    items: arrayFrom(row.items),
  };
}

function guestOrderToRow(request: GuestOrderRequest) {
  return {
    id: request.id,
    table_number: request.tableNumber,
    area: request.area,
    waiter: request.waiter,
    status: request.status,
    note: request.note,
    created_at_text: request.createdAt,
    total: request.total,
    items: request.items,
    updated_at: new Date().toISOString(),
  };
}

function recordDataFromRow<T extends { id: string }>(row: SalesRow | ExpenseRow): T | null {
  if (!row.data || typeof row.data !== "object") return null;
  return { id: row.id, ...(row.data as object) } as T;
}

function recordDataToRow<T extends { id: string }>(record: T) {
  return {
    id: record.id,
    data: record,
    updated_at: new Date().toISOString(),
  };
}

function restaurantProfileFromRow(row: ModuleRecordRow | null | undefined): RestaurantProfile {
  if (!row?.data || typeof row.data !== "object") {
    // No profile saved yet: use the name the platform registered the restaurant under.
    const name = getSessionUser()?.tenantName?.trim();
    return name ? normalizeRestaurantProfile({ name, shortName: name }) : DEFAULT_RESTAURANT_PROFILE;
  }
  return normalizeRestaurantProfile(row.data as Partial<RestaurantProfile>);
}

// ── API access ─────────────────────────────────────────────────────────────
// Every read and write goes through the EthioPlate API (server/); rows keep
// the table shape the mappers above already use.

/** Closed orders stay in the live snapshot this long (Orders history uses paging). */
const SNAPSHOT_CLOSED_DAYS = 30;
/** Dashboard / POS today-sales window. Full history is fetched by date on Reports. */
const SNAPSHOT_LEDGER_MS = 7 * 24 * 60 * 60 * 1000;
const ORDER_BATCH = 200;
const PAYMENT_BATCH = 500;
const CATALOG_BATCH = 2000;

type Row = Record<string, unknown>;

function chunks<T>(items: T[], size: number) {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

async function catalogRows<T>(name: string, window?: { since: string; until?: string }) {
  const { rows } = await api<{ rows: T[] }>(`/catalog/${name}`, { query: window });
  return rows;
}

async function putCatalog(name: string, rows: Row[], options?: { replace?: boolean }) {
  if (options?.replace) {
    return api<{ saved: string[]; deactivated: number }>(`/catalog/${name}`, {
      method: "PUT",
      body: { rows, replace: true },
    });
  }
  for (const batch of chunks(rows, CATALOG_BATCH)) {
    await api(`/catalog/${name}`, { method: "PUT", body: { rows: batch } });
  }
}

async function deactivateCatalog(name: string, keys: string[]) {
  if (keys.length === 0) return;
  await api(`/catalog/${name}/deactivate`, { method: "POST", body: { keys } });
}

/** All pages of a paged API list. */
async function allPages<T>(
  path: string,
  query: Record<string, string | number | undefined>,
  pageSize: number,
) {
  const rows: T[] = [];
  for (let page = 1; ; page += 1) {
    const res = await api<{ rows: T[]; pageCount: number }>(path, {
      query: { ...query, page, pageSize },
    });
    rows.push(...res.rows);
    if (page >= res.pageCount) return rows;
  }
}

function logSnapshotError(label: string, error: unknown) {
  console.error(`Backend ${label} failed to load`, error);
}

async function loadRestaurantProfileRecord() {
  const { rows } = await api<{ rows: ModuleRecordRow[] }>("/modules/records", {
    query: { keys: "settings" },
  });
  return rows.find((row) => row.record_id === "restaurant_profile") ?? null;
}

export async function loadBackendSnapshot(options?: {
  only?: readonly string[];
  knownOrderIds?: readonly string[];
}): Promise<Partial<BackendSnapshot> | null> {
  if (!isBackendConfigured) return null;
  const only = options?.only;
  const include = (table: string) => !only || only.includes(table);
  const ledgerWindow = { since: new Date(Date.now() - SNAPSHOT_LEDGER_MS).toISOString() };
  const snapshot: Partial<BackendSnapshot> = {};

  // Each section loads on its own: a failed section is left out (never replaced
  // by an empty list) so a partial outage cannot wipe local data.
  const load = async <T>(table: string, label: string, run: () => Promise<T>, apply: (value: T) => void) => {
    if (!include(table)) return;
    try {
      apply(await run());
    } catch (error) {
      logSnapshotError(label, error);
    }
  };

  await Promise.all([
    load("menu_items", "menu items", () => catalogRows<MenuItemRow>("menu-items"), (rows) => {
      snapshot.menuItems = rows.map(menuItemFromRow);
    }),
    load("menu_categories", "menu categories", () => catalogRows<MenuCategoryRow>("menu-categories"), (rows) => {
      snapshot.menuCategories = menuCategoriesFromRows(rows);
    }),
    load("dining_tables", "tables", () => catalogRows<TableRow>("dining-tables"), (rows) => {
      snapshot.tables = rows.map(tableFromRow);
    }),
    load(
      "orders",
      "orders",
      async () => {
        const { rows } = await api<{ rows: OrderRow[] }>("/orders/live", {
          query: { closedSinceDays: SNAPSHOT_CLOSED_DAYS },
        });
        return resolveOrderSnapshot(rows, options?.knownOrderIds ?? [], async (ids) => {
          const result = await api<{ rows: OrderRow[] }>("/orders/lookup", {
            method: "POST", body: { ids },
          });
          return result.rows;
        });
      },
      ({ rows, deletedIds }) => {
        snapshot.orders = rows.map(orderFromRow);
        snapshot.deletedOrderIds = deletedIds;
      },
    ),
    load("production_stations", "stations", () => catalogRows<{ name: string }>("stations"), (rows) => {
      snapshot.stations = rows.map((row) => row.name);
    }),
    load("stock_items", "stock items", () => catalogRows<StockRow>("stock-items"), (rows) => {
      snapshot.stock = rows.map(stockFromRow);
    }),
    load("suppliers", "suppliers", () => catalogRows<SupplierRow>("suppliers"), (rows) => {
      snapshot.suppliers = rows.map(supplierFromRow);
    }),
    load("reservations", "reservations", () => catalogRows<ReservationRow>("reservations"), (rows) => {
      snapshot.reservations = rows.map(reservationFromRow);
    }),
    load("customers", "customers", () => catalogRows<CustomerRow>("customers"), (rows) => {
      snapshot.customers = rows.map(customerFromRow);
    }),
    load(
      "payments_ledger",
      "payments",
      () => allPages<PaymentRow>("/payments", ledgerWindow, 1000),
      (rows) => {
        snapshot.payments = rows.map(paymentFromRow);
      },
    ),
    load("sales_records", "sales", () => catalogRows<SalesRow>("sales-records", ledgerWindow), (rows) => {
      snapshot.salesRecords = rows.flatMap((row) => recordDataFromRow<SalesRecord>(row) ?? []);
    }),
    load("expense_records", "expenses", () => catalogRows<ExpenseRow>("expense-records", ledgerWindow), (rows) => {
      snapshot.expenseRecords = rows.flatMap((row) => recordDataFromRow<ExpenseRecord>(row) ?? []);
    }),
    load(
      "purchase_orders",
      "purchase orders",
      () => catalogRows<PurchaseOrderRow>("purchase-orders", ledgerWindow),
      (rows) => {
        snapshot.purchaseOrders = rows.map(purchaseOrderFromRow);
      },
    ),
    load(
      "guest_order_requests",
      "guest orders",
      () => catalogRows<GuestOrderRow>("guest-orders", ledgerWindow),
      (rows) => {
        snapshot.guestOrderRequests = rows.map(guestOrderFromRow);
      },
    ),
    load("module_records", "restaurant profile", loadRestaurantProfileRecord, (row) => {
      snapshot.restaurantProfile = restaurantProfileFromRow(row);
    }),
  ]);

  return snapshot;
}

type PublicMenu = {
  menuItems: MenuItemRow[];
  stations: string[];
  table: TableRow | null;
};

/**
 * Guest QR pages name their restaurant in the link (`/m/T1?r=addis-grill`), so a
 * customer's phone never needs a remembered code and never changes a staff
 * device's choice.
 */
let guestTenantSlug: string | null = null;
export function setGuestTenantSlug(slug: string | null | undefined) {
  guestTenantSlug = normalizeTenantSlug(slug) || null;
}
const publicTenantSlug = () => guestTenantSlug ?? getTenantSlug();

export type RestaurantLookup = { slug: string; name: string; profile: RestaurantProfile };

/**
 * Public restaurant details for a code (sign-in screen, guest menu); null when no
 * active restaurant uses it. Without a saved profile, the platform's name is used.
 */
export async function lookupRestaurant(slug: string): Promise<RestaurantLookup | null> {
  const code = normalizeTenantSlug(slug);
  if (!code || !isBackendConfigured) return null;
  try {
    const res = await publicApi<{ profile: unknown; restaurant?: { slug: string; name: string } }>(
      `/public/${encodeURIComponent(code)}/profile`,
    );
    const name = res.restaurant?.name ?? code;
    const profile = res.profile
      ? restaurantProfileFromRow({ record_id: "restaurant_profile", data: res.profile } as ModuleRecordRow)
      : normalizeRestaurantProfile({ name, shortName: name });
    return { slug: res.restaurant?.slug ?? code, name, profile };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function loadGuestOrderingSnapshot(
  tableNumber: string,
): Promise<{ menuItems: MenuItem[]; table: Table | null; stations: string[] } | null> {
  if (!isBackendConfigured) return null;
  const menu = await publicApi<PublicMenu>(`/public/${encodeURIComponent(publicTenantSlug())}/menu`, {
    query: { table: tableNumber },
  });
  return {
    menuItems: menu.menuItems.map(menuItemFromRow),
    table: menu.table ? tableFromRow(menu.table) : null,
    stations: menu.stations,
  };
}

/** Public: used by the login screen and the guest menu before anyone signs in. */
export async function loadBackendRestaurantProfile(): Promise<RestaurantProfile | null> {
  return (await lookupRestaurant(publicTenantSlug()))?.profile ?? null;
}

export async function syncBackendMenuItems(items: MenuItem[]) {
  const stations = Array.from(
    new Set(items.map((item) => item.station?.trim()).filter((name): name is string => Boolean(name))),
  );
  // Menu items reference their station, so make sure each one exists first.
  if (stations.length > 0) {
    await putCatalog("stations", stations.map((name, position) => ({ name, position, active: true })));
  }
  if (items.length === 0) return;
  try {
    await putCatalog("menu-items", items.map((item) => menuItemToRow(item)));
  } catch (batchError) {
    // One bad historical row must not block newly created items.
    if (items.length === 1) throw batchError;
    const failures: string[] = [];
    for (const item of items) {
      try {
        await putCatalog("menu-items", [menuItemToRow(item)]);
      } catch (itemError) {
        failures.push(`${item.id}: ${itemError instanceof Error ? itemError.message : String(itemError)}`);
      }
    }
    if (failures.length === items.length) throw batchError;
    if (failures.length > 0) console.warn("Some menu items failed to sync", failures);
  }
}

export async function upsertBackendMenuItem(item: MenuItem) {
  await syncBackendMenuItems([item]);
}

export async function syncBackendMenuCategories(categories: string[]) {
  const clean = categories
    .map((category) => category.trim())
    .filter(Boolean)
    .filter(
      (category, index, list) =>
        list.findIndex((item) => item.toLowerCase() === category.toLowerCase()) === index,
    );
  // The full list: categories not in it are deactivated (an empty list clears them).
  await putCatalog(
    "menu-categories",
    clean.map((name, position) => ({ name, position, active: true })),
    { replace: true },
  );
}

export async function deleteBackendMenuItem(id: string) {
  await deactivateCatalog("menu-items", [id]);
}

export async function syncBackendTables(tables: Table[]) {
  // An empty local floor is a hydrate miss, not "delete every seat".
  if (tables.length === 0) return;
  try {
    await putCatalog("dining-tables", tables.map(tableToRow), { replace: true });
  } catch (batchError) {
    if (tables.length === 1) throw batchError;
    // Save what can be saved; removed seats are deactivated on the next full sync.
    const failures: string[] = [];
    for (const table of tables) {
      try {
        await putCatalog("dining-tables", [tableToRow(table)]);
      } catch (error) {
        failures.push(`${table.id}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    if (failures.length === tables.length) throw batchError;
    if (failures.length > 0) console.warn("Some dining tables failed to sync", failures);
  }
}

/** Upsert tables without deactivating other active seats (safe for waiter assignment). */
export async function upsertBackendTables(tables: Table[]) {
  if (tables.length === 0) return;
  await putCatalog("dining-tables", tables.map(tableToRow));
}

export async function upsertBackendTable(table: Table) {
  await putCatalog("dining-tables", [tableToRow(table)]);
}

export async function deleteBackendTable(id: string) {
  await deactivateCatalog("dining-tables", [id]);
}

export type OrderSaveOutcome = {
  saved: string[];
  /** New server version of each saved order. */
  versions: Record<string, number>;
  /** Server-assigned numbers of orders created by this save. */
  orderNos: Record<string, string>;
  /** Orders changed on another device since `baseVersion`: current server copies, not written. */
  conflicts: Order[];
  /** Orders deleted on the server; drop them locally. */
  gone: string[];
  /**
   * Not written: this user may not change them (another waiter's bill, or staff the
   * restaurant does not have). The server's copy, or null for a refused new order.
   */
  forbidden: { id: string; order: Order | null }[];
  /** Staff ids the server settled on each saved order. */
  staffIds: Record<string, Record<string, string | null>>;
};

type OrderSaveResponse = {
  forbidden?: (OrderRow | { id: string })[];
  staffIds?: Record<string, Record<string, string | null>>;
  saved?: string[];
  versions?: Record<string, number>;
  orderNos?: Record<string, string>;
  conflicts?: OrderRow[];
  gone?: string[];
};

/**
 * Saves orders with optimistic concurrency. `baseVersion(order)` is the server
 * version the local edit started from (0 for a new order). An order that was
 * changed elsewhere in the meantime is not written; it comes back in
 * `conflicts` so the caller can merge and save again.
 */
export async function syncBackendOrders(
  orders: Order[],
  baseVersion: (order: Order) => number | undefined = (order) => order.version,
): Promise<OrderSaveOutcome> {
  const outcome: OrderSaveOutcome = {
    saved: [],
    versions: {},
    orderNos: {},
    conflicts: [],
    gone: [],
    forbidden: [],
    staffIds: {},
  };
  const rows = orders.map((order) => {
    const version = baseVersion(order);
    return version === undefined ? orderToRow(order) : { ...orderToRow(order), version };
  });
  for (const batch of chunks(rows, ORDER_BATCH)) {
    const result = await api<OrderSaveResponse>("/orders", { method: "PUT", body: { rows: batch } });
    outcome.saved.push(...(result?.saved ?? []));
    Object.assign(outcome.versions, result?.versions ?? {});
    Object.assign(outcome.orderNos, result?.orderNos ?? {});
    outcome.conflicts.push(...(result?.conflicts ?? []).map(orderFromRow));
    outcome.gone.push(...(result?.gone ?? []));
    Object.assign(outcome.staffIds, result?.staffIds ?? {});
    for (const row of result?.forbidden ?? []) {
      outcome.forbidden.push({ id: row.id, order: "order_no" in row ? orderFromRow(row) : null });
    }
  }
  return outcome;
}

function shiftDateKey(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  const utc = new Date(Date.UTC(year, (month ?? 1) - 1, (day ?? 1) + days));
  const y = utc.getUTCFullYear();
  const m = String(utc.getUTCMonth() + 1).padStart(2, "0");
  const d = String(utc.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function ethiopiaDayBounds(fromDate: string, toDate: string) {
  return {
    fromIso: `${fromDate}T00:00:00+03:00`,
    toIso: `${toDate}T23:59:59.999+03:00`,
  };
}

function dedupeById<T extends { id: string }>(rows: T[]) {
  const byId = new Map<string, T>();
  for (const row of rows) byId.set(row.id, row);
  return [...byId.values()];
}

/**
 * Server-side page of order history. With a date range the API returns orders
 * active within the range padded by a day each side; rows are narrowed here by
 * their report day.
 */
export async function fetchOrdersPage(input: {
  page: number;
  pageSize: number;
  status?: Order["status"];
  statuses?: Order["status"][];
  fromDate?: string;
  toDate?: string;
}) {
  const page = Math.max(1, input.page);
  const pageSize = Math.max(1, Math.min(100, input.pageSize));
  const statuses = input.statuses?.length ? input.statuses : input.status ? [input.status] : [];
  const res = await api<{ rows: OrderRow[]; total: number }>("/orders", {
    query: {
      page,
      pageSize,
      status: statuses.length ? statuses.join(",") : undefined,
      from: input.fromDate && input.toDate ? input.fromDate : undefined,
      to: input.fromDate && input.toDate ? input.toDate : undefined,
    },
  });
  const mapped = res.rows.map(orderFromRow);
  const rows =
    input.fromDate && input.toDate
      ? mapped.filter((row) => {
          const day = orderReportDayKey(row);
          return Boolean(day && day >= input.fromDate! && day <= input.toDate!);
        })
      : mapped;
  const total = res.total;
  return {
    rows,
    page,
    pageSize,
    total,
    pageCount: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function deleteBackendOrder(id: string) {
  await api(`/orders/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function syncBackendStations(stations: string[]) {
  await putCatalog(
    "stations",
    stations.map((name, position) => ({ name, position, active: true })),
    { replace: true },
  );
}

export async function syncBackendStock(items: StockItem[]) {
  if (items.length === 0) return;
  await putCatalog("stock-items", items.map(stockToRow));
}

export async function syncBackendSuppliers(items: Supplier[]) {
  if (items.length === 0) return;
  await putCatalog("suppliers", items.map(supplierToRow));
}

export async function deleteBackendSupplier(id: string) {
  await deactivateCatalog("suppliers", [id]);
}

export async function syncBackendReservations(items: Reservation[]) {
  if (items.length === 0) return;
  await putCatalog("reservations", items.map(reservationToRow));
}

export async function deleteBackendReservation(id: string) {
  await deactivateCatalog("reservations", [id]);
}

export async function syncBackendCustomers(items: Customer[]) {
  if (items.length === 0) return;
  await putCatalog("customers", items.map(customerToRow));
}

export async function syncBackendPayments(items: PaymentLedgerEntry[]) {
  for (const batch of chunks(items.map(paymentToRow), PAYMENT_BATCH)) {
    await api("/payments", { method: "PUT", body: { rows: batch } });
  }
}

export async function syncBackendSalesRecords(items: SalesRecord[]) {
  if (items.length === 0) return;
  await putCatalog("sales-records", items.map(recordDataToRow));
}

export async function syncBackendExpenseRecords(items: ExpenseRecord[]) {
  if (items.length === 0) return;
  await putCatalog("expense-records", items.map(recordDataToRow));
}

export async function syncBackendPurchaseOrders(items: PurchaseOrder[]) {
  if (items.length === 0) return;
  await putCatalog("purchase-orders", items.map(purchaseOrderToRow));
}

export async function syncBackendGuestOrders(items: GuestOrderRequest[]) {
  if (items.length === 0) return;
  await putCatalog("guest-orders", items.map(guestOrderToRow));
}

export async function syncBackendRestaurantProfile(profile: RestaurantProfile) {
  // Only this record is sent, so other settings records are left as they are.
  await api("/modules/settings/records", {
    method: "PUT",
    body: { records: [{ ...normalizeRestaurantProfile(profile), id: "restaurant_profile" }] },
  });
}

const GUEST_TOKENS_KEY = "bl_guest_order_tokens";

function readGuestTokens(): Record<string, string> {
  try {
    return JSON.parse(window.localStorage.getItem(GUEST_TOKENS_KEY) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

function rememberGuestToken(id: string, token: string) {
  try {
    window.localStorage.setItem(GUEST_TOKENS_KEY, JSON.stringify({ ...readGuestTokens(), [id]: token }));
  } catch {
    // Private mode: the guest can still order, but not edit it after a reload.
  }
}

/**
 * Staff write guest orders like any other row. A guest (no session) uses the
 * public endpoint, which hands out a token on creation that is required to
 * change the request later from this device.
 */
export async function upsertBackendGuestOrder(request: GuestOrderRequest) {
  if (getSessionUser()) {
    await putCatalog("guest-orders", [guestOrderToRow(request)]);
    return;
  }
  const token = readGuestTokens()[request.id];
  const res = await publicApi<{ guestToken?: string }>(
    `/public/${encodeURIComponent(publicTenantSlug())}/guest-orders`,
    {
      method: "POST",
      body: { row: guestOrderToRow(request) },
      headers: token ? { "x-guest-token": token } : undefined,
    },
  );
  if (res.guestToken) rememberGuestToken(request.id, res.guestToken);
}

/** Staff status change; the whole row is sent (upserts need every required column). */
export async function updateBackendGuestOrderStatus(request: GuestOrderRequest) {
  await putCatalog("guest-orders", [guestOrderToRow(request)]);
}

export type BackendRealtimeStatus = RealtimeStatus;

export type BackendRealtimeChange = {
  table: string;
  event: string;
  menuItem?: MenuItem;
  tableRow?: Table;
  order?: Order;
  payment?: PaymentLedgerEntry;
  salesRecord?: SalesRecord;
  guestOrder?: GuestOrderRequest;
  menuCategoryName?: string;
  deletedId?: string;
};

export function mapBackendRealtimeChange(table: string, event: string, raw: unknown): BackendRealtimeChange {
  const row = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : null;
  const deletedId = typeof row?.id === "string" ? row.id : undefined;
  // Soft deletes arrive as updates with active = false; to every list they are
  // removals, never rows to show (treating them as upserts brought deleted
  // menu items back on screen).
  if (event === "DELETE" || row?.active === false) {
    return {
      table,
      event: "DELETE",
      deletedId,
      menuCategoryName: typeof row?.name === "string" ? row.name : undefined,
    };
  }
  if (!row) return { table, event };
  if (table === "menu_items") return { table, event, menuItem: menuItemFromRow(row as unknown as MenuItemRow) };
  if (table === "dining_tables") return { table, event, tableRow: tableFromRow(row as unknown as TableRow) };
  if (table === "orders") return { table, event, order: orderFromRow(row as unknown as OrderRow) };
  if (table === "payments_ledger") return { table, event, payment: paymentFromRow(row as unknown as PaymentRow) };
  if (table === "sales_records") {
    return { table, event, salesRecord: recordDataFromRow<SalesRecord>(row as unknown as SalesRow) ?? undefined };
  }
  if (table === "menu_categories") {
    return { table, event, menuCategoryName: typeof row.name === "string" ? row.name : undefined };
  }
  if (table === "guest_order_requests") {
    return { table, event, guestOrder: guestOrderFromRow(row as unknown as GuestOrderRow) };
  }
  return { table, event };
}

/** Tables the floor / POS listens to; other catalogs load on boot and on screen refresh. */
const REALTIME_HOT_TABLES = new Set([
  "orders",
  "dining_tables",
  "menu_items",
  "menu_categories",
  "payments_ledger",
  "sales_records",
  "guest_order_requests",
]);

/**
 * Tables the store loads (see loadBackendSnapshot) but that are not pushed row
 * by row: an INVALIDATE refetches just that table.
 */
const REALTIME_REFETCH_TABLES = new Set([
  "production_stations",
  "stock_items",
  "suppliers",
  "reservations",
  "customers",
  "expense_records",
  "purchase_orders",
]);

export function subscribeToBackendChanges(
  onChange: (change: BackendRealtimeChange) => void,
  onStatusChange?: (status: BackendRealtimeStatus) => void,
) {
  if (!isBackendConfigured) {
    onStatusChange?.("disabled");
    return null;
  }
  const offChanges = subscribeDbChanges((change) => {
    // RESYNC (after a reconnect) and INVALIDATE carry no rows: the store refetches.
    if (change.event === "RESYNC") return onChange({ table: "*", event: "RESYNC" });
    if (change.event === "INVALIDATE") {
      if (REALTIME_REFETCH_TABLES.has(change.table)) onChange({ table: change.table, event: "INVALIDATE" });
      return;
    }
    if (!REALTIME_HOT_TABLES.has(change.table)) return;
    // Hard deletes carry only the key; the mapper reads it as `id` / `name`.
    const raw =
      change.event === "DELETE"
        ? { id: change.key, name: change.key }
        : change.row;
    onChange(mapBackendRealtimeChange(change.table, change.event, raw));
  });
  const offOps = subscribeOpsEvents(() => onChange({ table: "orders", event: "BROADCAST" }));
  const offStatus = onStatusChange ? subscribeRealtimeStatus(onStatusChange) : () => undefined;
  return {
    unsubscribe: () => {
      offChanges();
      offOps();
      offStatus();
    },
  };
}

const REPORT_HISTORY_CACHE_MS = 30_000;

type ReportHistory = {
  payments: PaymentLedgerEntry[];
  salesRecords: SalesRecord[];
  expenseRecords: ExpenseRecord[];
  orders: Order[];
};

const reportHistoryCache = new Map<string, { at: number; data: ReportHistory }>();
const reportHistoryInflight = new Map<string, Promise<ReportHistory>>();

async function loadReportHistory(fromDate: string, toDate: string): Promise<ReportHistory> {
  // Pad so late evening UTC / next-morning Addis writes still land in the business day.
  const padFrom = shiftDateKey(fromDate, -1);
  const padTo = shiftDateKey(toDate, 2);
  const { fromIso, toIso } = ethiopiaDayBounds(padFrom, padTo);
  const window = { since: fromIso, until: toIso };
  const [paymentRows, salesRows, expenseRows, orderRows] = await Promise.all([
    allPages<PaymentRow>("/payments", window, 1000),
    catalogRows<SalesRow>("sales-records", window),
    catalogRows<ExpenseRow>("expense-records", window),
    // The orders API pads its range by a day each side itself.
    allPages<OrderRow>("/orders", { from: fromDate, to: shiftDateKey(toDate, 1) }, 500),
  ]);

  const inRange = (day: string | null | undefined) => Boolean(day && day >= fromDate && day <= toDate);
  const orders = dedupeById(orderRows.map(orderFromRow)).filter((row) => inRange(orderReportDayKey(row)));
  const fromTable = dedupeById(paymentRows.map(paymentFromRow)).filter((row) => inRange(paymentDateKey(row)));

  return {
    payments: mergePaymentLedgers(fromTable, paymentsFromClosedOrders(orders)).filter((row) =>
      inRange(paymentDateKey(row)),
    ),
    salesRecords: dedupeById(salesRows.flatMap((row) => recordDataFromRow<SalesRecord>(row) ?? [])).filter((row) =>
      inRange(row.date),
    ),
    expenseRecords: dedupeById(
      expenseRows.flatMap((row) => recordDataFromRow<ExpenseRecord>(row) ?? []),
    ).filter((row) => inRange(row.date)),
    orders,
  };
}

/** Date-range ledger for reports — does not use the small POS snapshot caps. */
export async function fetchReportHistory(fromDate: string, toDate: string) {
  const key = `${fromDate}:${toDate}`;
  const cached = reportHistoryCache.get(key);
  if (cached && Date.now() - cached.at < REPORT_HISTORY_CACHE_MS) return cached.data;
  const inflight = reportHistoryInflight.get(key);
  if (inflight) return inflight;
  const pending = loadReportHistory(fromDate, toDate).then(
    (data) => {
      reportHistoryCache.set(key, { at: Date.now(), data });
      reportHistoryInflight.delete(key);
      return data;
    },
    (error) => {
      reportHistoryInflight.delete(key);
      throw error;
    },
  );
  reportHistoryInflight.set(key, pending);
  return pending;
}
