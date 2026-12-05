import { isFinalOrderStatus, type Order, type SalesRecord } from "./demo-data.ts";
import { dateKey, dateKeyFromDateTime, salesRecordTimestamp } from "./sales-analytics.ts";
import { openBillsOwnedByWaiter } from "./waiter-bill-transfer.ts";
import { orderOwnedBy, staffMatches, type StaffRef } from "./waiter-identity.ts";
import type { StoredReceipt } from "./stored-receipts.ts";

export const WAITER_CLOSINGS_MODULE_KEY = "waiter-closings";

export type WaiterClosingLine = {
  name: string;
  qty: number;
  amount: number;
};

export type WaiterClosingOrderRow = {
  id: string;
  orderNo: string;
  area: string;
  tableNumber: string;
  status: string;
  paymentStatus: string;
  total: number;
  time: string;
  served: boolean;
  items: WaiterClosingLine[];
};

export type WaiterClosingTableRow = {
  area: string;
  tableNumber: string;
  orderCount: number;
  servedCount: number;
  total: number;
};

export type WaiterClosingSheet = {
  waiter: string;
  date: string;
  generatedAt: string;
  orders: WaiterClosingOrderRow[];
  tables: WaiterClosingTableRow[];
  items: WaiterClosingLine[];
  servedCount: number;
  closedCount: number;
  cancelledCount: number;
  returnedCount: number;
};

export type WaiterClosingRecord = {
  id: string;
  waiter: string;
  /** Profile id of the waiter; closings match on it when both sides have one. */
  waiterId?: string;
  date: string;
  closedAt: string;
  ordersCreated: number;
  openBillsAtClose: number;
  openBillValue: number;
  grossSales: number;
  collectedSales: number;
  voidsReturns: number;
  note?: string;
  sheet?: WaiterClosingSheet;
};

export type WaiterDaySummary = {
  waiter: string;
  waiterId?: string;
  date: string;
  ordersCreated: number;
  openBills: number;
  openBillValue: number;
  grossSales: number;
  collectedSales: number;
  collectedReceipts: number;
  voidsReturns: number;
  itemsSold: number;
};

/** Cancelled orders and partial-void slips: shown on the sheet, never counted as sales. */
export function isVoidedClosingOrder(order: Pick<WaiterClosingOrderRow, "status">) {
  return order.status === "CANCELLED" || order.status === "VOIDED";
}

function namesMatch(left?: string | null, right?: string | null) {
  return (left ?? "").trim().toLowerCase() === (right ?? "").trim().toLowerCase();
}

/** Display name of a waiter reference (name string or `{ id, name }`). */
function waiterLabel(waiter: StaffRef) {
  return (typeof waiter === "string" ? waiter : (waiter?.name ?? "")).trim();
}

function waiterId(waiter: StaffRef) {
  return typeof waiter === "object" && waiter ? waiter.id || undefined : undefined;
}

function orderBelongsToWaiter(order: Order, waiter: StaffRef) {
  return orderOwnedBy(order, waiter);
}

/** A closing record belongs to this waiter (by id when both have one, else exact name). */
function closingIsFor(row: { waiter: string; waiterId?: string }, waiter: StaffRef) {
  const id = waiterId(waiter);
  if (row.waiterId && id) return row.waiterId === id;
  return namesMatch(row.waiter, waiterLabel(waiter));
}

function orderDateKey(order: Order) {
  return (
    dateKeyFromDateTime(order.createdAtIso) ??
    dateKeyFromDateTime(order.cashierAcceptedAt) ??
    dateKeyFromDateTime(order.requestedAt) ??
    dateKeyFromDateTime(order.sentAt) ??
    dateKey()
  );
}

function orderTimestamp(order: Order) {
  return order.createdAtIso || order.cashierAcceptedAt || order.requestedAt || order.sentAt || "";
}

function orderIsServed(order: Order) {
  if (order.status === "CLOSED" || order.status === "RECEIPT_GENERATED") return true;
  if (order.paymentStatus === "Paid") return true;
  return order.status === "READY TO SERVE";
}

export function waiterDayOrders(
  orders: readonly Order[],
  waiter: StaffRef,
  date = dateKey(),
  afterIso?: string,
) {
  const name = waiterLabel(waiter);
  const cutoff = afterIso ? Date.parse(afterIso) : Number.NaN;
  return orders
    .filter((order) => orderBelongsToWaiter(order, waiter) && orderDateKey(order) === date)
    .filter((order) => {
      if (!Number.isFinite(cutoff)) return true;
      const stamp = Date.parse(orderTimestamp(order));
      if (!Number.isFinite(stamp)) return false;
      return stamp > cutoff;
    })
    .sort((a, b) => orderTimestamp(a).localeCompare(orderTimestamp(b)));
}

export function lastWaiterClosingToday(
  closings: readonly WaiterClosingRecord[],
  waiter: StaffRef,
  date = dateKey(),
) {
  return todayWaiterClosing(closings, waiter, date);
}

/** Dashboard bills belong to the selected day, even before any cash-up exists. */
export function waiterDayOpenBills(
  orders: readonly Order[],
  waiter: StaffRef,
  date = dateKey(),
  afterIso?: string,
) {
  return openBillsOwnedByWaiter(
    orders.filter((order) => orderDateKey(order) === date),
    waiter,
    { afterIso },
  );
}

function salesInWaiterSession(
  salesRecords: readonly SalesRecord[],
  waiter: StaffRef,
  date: string,
  afterIso?: string,
) {
  return salesRecords.filter((row) => {
    if (row.date !== date || !staffMatches(row.waiterId, row.waiter, waiter) || row.qty <= 0 || row.revenue <= 0) {
      return false;
    }
    if (!afterIso) return true;
    // Same cutoff rules as cashier/dashboard buildDashboardTodaySlice.
    return salesRecordTimestamp(row) > afterIso;
  });
}

export function buildWaiterClosingSheet(
  orders: readonly Order[],
  waiter: StaffRef,
  date = dateKey(),
  afterIso?: string,
  salesRecords: readonly SalesRecord[] = [],
  storedReceipts: readonly StoredReceipt[] = [],
): WaiterClosingSheet {
  const name = waiterLabel(waiter);
  const dayOrders = waiterDayOrders(orders, waiter, date, afterIso);
  const openBills = waiterDayOpenBills(orders, waiter, date, afterIso);
  const collectedSales = salesInWaiterSession(salesRecords, waiter, date, afterIso);

  // Prefer paid sales lines for the receipt body; fall back to day orders when sales are empty.
  const orderRows: WaiterClosingOrderRow[] = (() => {
    if (collectedSales.length > 0) {
      const byOrder = new Map<string, WaiterClosingOrderRow>();
      for (const sale of collectedSales) {
        const orderId = sale.orderId || sale.receiptNumber || `${sale.area}-${sale.tableNumber}-${sale.time}`;
        const current = byOrder.get(orderId) ?? {
          id: orderId,
          orderNo: sale.orderNo || sale.receiptNumber,
          area: sale.area,
          tableNumber: sale.tableNumber,
          status: "CLOSED",
          paymentStatus: "Paid",
          total: 0,
          time: sale.time,
          served: true,
          items: [],
        };
        current.total += sale.revenue;
        current.items.push({
          name: sale.productName,
          qty: sale.qty,
          amount: sale.revenue,
        });
        byOrder.set(orderId, current);
      }

      // Keep still-open bills and cancelled orders on the sheet.
      const cancelledOrders = dayOrders.filter((order) => order.status === "CANCELLED");
      for (const order of [...openBills, ...cancelledOrders]) {
        if (byOrder.has(order.id) && order.status !== "CANCELLED") continue;
        byOrder.set(order.id, {
          id: order.id,
          orderNo: order.orderNo,
          area: order.area,
          tableNumber: order.tableNumber,
          status: order.status,
          paymentStatus: order.paymentStatus,
          total: order.total,
          time: orderTimestamp(order),
          served: false,
          items: order.items.map((line) => ({
            name: line.name,
            qty: line.qty,
            amount: (line.unitPrice ?? 0) * line.qty,
          })),
        });
      }

      return [...byOrder.values()].sort((a, b) => a.time.localeCompare(b.time));
    }

    const merged = new Map<string, Order>();
    for (const order of [...dayOrders, ...openBills]) merged.set(order.id, order);
    return [...merged.values()]
      .sort((a, b) => orderTimestamp(a).localeCompare(orderTimestamp(b)))
      .map((order) => ({
        id: order.id,
        orderNo: order.orderNo,
        area: order.area,
        tableNumber: order.tableNumber,
        status: order.status,
        paymentStatus: order.paymentStatus,
        total: order.total,
        time: orderTimestamp(order),
        served: orderIsServed(order),
        items: order.items.map((line) => ({
          name: line.name,
          qty: line.qty,
          amount: (line.unitPrice ?? 0) * line.qty,
        })),
      }));
  })();

  // Partial voids leave the bill open; the removed lines only live in a stored
  // "VOID-" receipt. A full cancel also writes one, but that order is already a
  // CANCELLED row above, so skip its receipt to avoid listing it twice.
  const cutoff = afterIso ? Date.parse(afterIso) : Number.NaN;
  const cancelledRowIds = new Set(
    orderRows.filter((row) => row.status === "CANCELLED").map((row) => row.id),
  );
  for (const stored of storedReceipts) {
    const receipt = stored.receipt;
    const isVoidSlip =
      receipt.receiptNumber.startsWith("VOID-") || /^Void:/i.test(stored.returnReason ?? "");
    if (!isVoidSlip || !namesMatch(stored.waiter, name)) continue;
    const isFullCancelSlip =
      receipt.orderStatusAtGeneration === "CANCELLED" || !receipt.receiptNumber.startsWith("VOID-");
    if (isFullCancelSlip && cancelledRowIds.has(stored.orderId)) continue;
    const time = receipt.generatedAt || stored.updatedAt;
    if (dateKeyFromDateTime(time) !== date) continue;
    if (Number.isFinite(cutoff) && !(Date.parse(time) > cutoff)) continue;
    orderRows.push({
      id: `void:${stored.id}`,
      orderNo: stored.orderNo,
      area: stored.area,
      tableNumber: stored.tableNumber,
      status: "VOIDED",
      paymentStatus: stored.paymentStatus,
      total: receipt.grandTotal,
      time,
      served: false,
      items: stored.items.map((line) => ({
        name: line.name,
        qty: line.qty,
        amount: line.unitPrice * line.qty,
      })),
    });
  }
  orderRows.sort((a, b) => a.time.localeCompare(b.time));

  const tablesMap = new Map<string, WaiterClosingTableRow>();
  for (const row of orderRows) {
    if (isVoidedClosingOrder(row)) continue;
    const key = `${row.area}::${row.tableNumber}`;
    const current = tablesMap.get(key) ?? {
      area: row.area,
      tableNumber: row.tableNumber,
      orderCount: 0,
      servedCount: 0,
      total: 0,
    };
    current.orderCount += 1;
    if (row.served) current.servedCount += 1;
    current.total += row.total;
    tablesMap.set(key, current);
  }

  const itemsMap = new Map<string, WaiterClosingLine>();
  for (const row of orderRows) {
    if (isVoidedClosingOrder(row)) continue;
    for (const line of row.items) {
      const key = line.name.trim().toLowerCase();
      const current = itemsMap.get(key) ?? { name: line.name, qty: 0, amount: 0 };
      current.qty += line.qty;
      current.amount += line.amount;
      itemsMap.set(key, current);
    }
  }

  return {
    waiter: name,
    date,
    generatedAt: new Date().toISOString(),
    orders: orderRows,
    tables: [...tablesMap.values()].sort(
      (a, b) => a.area.localeCompare(b.area) || a.tableNumber.localeCompare(b.tableNumber, undefined, { numeric: true }),
    ),
    items: [...itemsMap.values()].sort((a, b) => b.amount - a.amount),
    servedCount: orderRows.filter((row) => row.served).length,
    closedCount: orderRows.filter((row) => row.status === "CLOSED").length,
    cancelledCount: orderRows.filter((row) => row.status === "CANCELLED").length,
    returnedCount: orderRows.filter((row) => row.status === "RETURNED").length,
  };
}

/** A bill that still counts toward sales and has not been paid. */
export function isUnpaidLiveOrder(order: Order) {
  if (order.status === "CANCELLED" || order.status === "RETURNED") return false;
  if (order.payment) return false;
  return order.paymentStatus !== "Paid" && order.paymentStatus !== "Refunded";
}

export function summarizeWaiterDay(
  orders: readonly Order[],
  salesRecords: readonly SalesRecord[],
  waiter: StaffRef,
  date = dateKey(),
  afterIso?: string,
): WaiterDaySummary {
  const name = waiterLabel(waiter);
  const dayOrders = waiterDayOrders(orders, waiter, date, afterIso);
  const openBills = waiterDayOpenBills(orders, waiter, date, afterIso);
  const collected = salesInWaiterSession(salesRecords, waiter, date, afterIso);
  const voidsReturns = dayOrders
    .filter((order) => order.status === "CANCELLED" || order.status === "RETURNED")
    .reduce((sum, order) => sum + order.total, 0);
  // Gross = money still to collect on today's live bills. Cancelled / returned
  // orders and anything already paid are left out (paid shows as "Collected").
  const grossSales = dayOrders
    .filter(isUnpaidLiveOrder)
    .reduce((sum, order) => sum + (order.total ?? 0), 0);
  const collectedSales = collected.reduce((sum, row) => sum + row.revenue, 0);
  const collectedReceipts = new Set(collected.map((row) => row.receiptNumber)).size;
  const itemsSold = collected.reduce((sum, row) => sum + row.qty, 0);

  return {
    waiter: name,
    waiterId: waiterId(waiter),
    date,
    ordersCreated: dayOrders.length,
    openBills: openBills.length,
    openBillValue: openBills.reduce((sum, order) => sum + order.total, 0),
    grossSales,
    collectedSales,
    collectedReceipts,
    voidsReturns,
    itemsSold,
  };
}

export function waiterClosingBlockers(orders: readonly Order[], waiter: StaffRef) {
  return openBillsOwnedByWaiter(orders, waiter).map((order) => ({
    orderId: order.id,
    orderNo: order.orderNo,
    area: order.area,
    tableNumber: order.tableNumber,
    total: order.total,
    paymentStatus: order.paymentStatus,
  }));
}

export function hasWaiterClosedToday(
  closings: readonly WaiterClosingRecord[],
  waiter: StaffRef,
  date = dateKey(),
) {
  return closings.some((row) => row.date === date && closingIsFor(row, waiter));
}

export function todayWaiterClosing(
  closings: readonly WaiterClosingRecord[],
  waiter: StaffRef,
  date = dateKey(),
) {
  const matches = closings.filter((row) => row.date === date && closingIsFor(row, waiter));
  if (matches.length === 0) return null;
  return matches.sort((a, b) => b.closedAt.localeCompare(a.closedAt))[0] ?? null;
}

export function buildWaiterClosingRecord(
  summary: WaiterDaySummary,
  note?: string,
  sheet?: WaiterClosingSheet,
): WaiterClosingRecord {
  const closedAt = new Date().toISOString();
  return {
    // Keyed by profile id when known: two waiters may share a name.
    id: `wc-${summary.date}-${summary.waiterId ?? summary.waiter.trim().toLowerCase().replace(/\s+/g, "-")}`,
    waiter: summary.waiter,
    waiterId: summary.waiterId,
    date: summary.date,
    closedAt,
    ordersCreated: summary.ordersCreated,
    openBillsAtClose: summary.openBills,
    openBillValue: summary.openBillValue,
    grossSales: summary.grossSales,
    collectedSales: summary.collectedSales,
    voidsReturns: summary.voidsReturns,
    note: note?.trim() || undefined,
    sheet: sheet
      ? { ...sheet, generatedAt: closedAt }
      : undefined,
  };
}
