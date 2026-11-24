import type { Order, SalesRecord } from "./demo-data.ts";
import { resolveDateRange as resolveCalendarDateRange } from "./date-time.ts";
import {
  displayPaymentStatus,
  parseOrderDayKey,
} from "./orders-ops.ts";
import type { ReportFiltersState } from "./reports-query.ts";

export type OpsOrderLifecycle =
  | "Open"
  | "Receipt Generated"
  | "Closed"
  | "Cancelled"
  | "Returned";

export type OpsPaymentLabel = "Paid" | "Unpaid" | "Partial" | "Voided";

export type OrdersByStatusRow = {
  id: string;
  orderNo: string;
  time: string;
  timeSort: string;
  table: string;
  waiter: string;
  cashier: string;
  itemCount: number;
  total: number;
  paid: number;
  balance: number;
  payment: OpsPaymentLabel;
  lifecycle: OpsOrderLifecycle;
  items: Array<{ name: string; qty: number; amount: number; station: string }>;
  stations: string[];
};

export type WaiterOrdersSummary = {
  waiter: string;
  openOrders: number;
  totalOrders: number;
  sales: number;
  paid: number;
  outstanding: number;
};

export type StationOrdersSummary = {
  station: string;
  openOrders: number;
  totalOrders: number;
  itemCount: number;
  sales: number;
};

export type OrdersStationItemRow = {
  id: string;
  product: string;
  category: string;
  station: string;
  qty: number;
  sales: number;
};

export type OrdersByStatusData = {
  fromDate: string;
  toDate: string;
  totalOrders: number;
  openCount: number;
  closedCount: number;
  totalValue: number;
  outstanding: number;
  lifecycleCounts: Record<OpsOrderLifecycle | "All", number>;
  paymentCounts: Record<OpsPaymentLabel | "All", number>;
  orders: OrdersByStatusRow[];
  byWaiter: WaiterOrdersSummary[];
  byStation: StationOrdersSummary[];
  items: OrdersStationItemRow[];
  itemsSoldQty: number;
  itemsSales: number;
  isEmpty: boolean;
};

export function operationalLifecycle(order: Order): OpsOrderLifecycle {
  const status = order.status;
  if (status === "CANCELLED") return "Cancelled";
  if (status === "RETURNED") return "Returned";
  if (status === "CLOSED") return "Closed";
  if (status === "RECEIPT_GENERATED" || status === ("PAYMENT_PENDING" as Order["status"])) {
    return "Receipt Generated";
  }
  // NEW and all active floor/kitchen states → Open
  return "Open";
}

export function operationalPaymentLabel(order: Order): OpsPaymentLabel {
  const status = displayPaymentStatus(order);
  if (status === "Paid") return "Paid";
  if (status === "Partially Paid") return "Partial";
  if (status === "Refunded") return "Voided";
  return "Unpaid";
}

function orderTotal(order: Order) {
  return Math.max(0, order.receipt?.grandTotal ?? order.total ?? 0);
}

function orderPaidAmount(order: Order) {
  const payment = operationalPaymentLabel(order);
  const total = orderTotal(order);
  if (payment === "Paid") return total;
  if (payment === "Partial") return Math.max(0, Math.min(total, order.payment?.amountReceived ?? 0));
  return 0;
}

/** One day per bill — same attribution as Daily Sales / Orders "Today". */
function orderInDateRange(order: Order, fromDate: string, toDate: string) {
  const day = parseOrderDayKey(order);
  if (!day) return false;
  return day >= fromDate && day <= toDate;
}

function shiftDateKey(date: string, days: number) {
  const base = new Date(`${date}T12:00:00`);
  if (Number.isNaN(base.getTime())) return date;
  base.setDate(base.getDate() + days);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, "0");
  const d = String(base.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function shiftOrdersReportDate(fromDate: string, toDate: string, deltaDays: number) {
  return {
    fromDate: shiftDateKey(fromDate, deltaDays),
    toDate: shiftDateKey(toDate, deltaDays),
  };
}

function formatClockLabel(value?: string) {
  if (!value?.trim()) return "—";
  if (value.includes("T")) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
    }
  }
  const match = value.match(/(\d{1,2}:\d{2}\s*[AP]M)/i) ?? value.match(/(\d{1,2}:\d{2})/);
  return match?.[1] ?? value;
}

function sortRank(row: OrdersByStatusRow) {
  const openUnpaid = row.lifecycle === "Open" && row.payment === "Unpaid" ? 0 : 99;
  const openPartial = row.lifecycle === "Open" && row.payment === "Partial" ? 1 : 99;
  const receipt = row.lifecycle === "Receipt Generated" ? 2 : 99;
  const closed = row.lifecycle === "Closed" ? 3 : 99;
  const cancelled = row.lifecycle === "Cancelled" || row.lifecycle === "Returned" ? 4 : 99;
  return Math.min(openUnpaid, openPartial, receipt, closed, cancelled);
}

function isOperationalRow(row: OrdersByStatusRow) {
  return row.lifecycle !== "Cancelled" && row.lifecycle !== "Returned" && row.payment !== "Voided";
}

function resolveReportRange(filters: ReportFiltersState) {
  // Custom keeps the exact picked dates. Presets re-resolve to the real calendar.
  if (filters.preset === "custom" && filters.fromDate && filters.toDate) {
    return {
      fromDate: filters.fromDate,
      toDate: filters.toDate < filters.fromDate ? filters.fromDate : filters.toDate,
    };
  }
  const resolved = resolveCalendarDateRange(filters.preset, filters.fromDate, filters.toDate);
  return { fromDate: resolved.fromDate, toDate: resolved.toDate };
}

function categoryLookup(salesRecords: readonly SalesRecord[] = []) {
  const byProduct = new Map<string, string>();
  const byProductStation = new Map<string, string>();
  for (const row of salesRecords) {
    const name = row.productName?.trim();
    const category = row.category?.trim();
    if (!name || !category) continue;
    byProduct.set(name.toLowerCase(), category);
    byProductStation.set(`${name.toLowerCase()}|${row.station}`, category);
  }
  return { byProduct, byProductStation };
}

export function buildOrdersByStatusReport(input: {
  orders: readonly Order[];
  filters: ReportFiltersState;
  lifecycleFilter?: OpsOrderLifecycle | "All";
  paymentFilter?: OpsPaymentLabel | "All";
  waiterFilter?: string;
  stationFilter?: string;
  search?: string;
  salesRecords?: readonly SalesRecord[];
}): OrdersByStatusData {
  const { filters } = input;
  const { fromDate, toDate } = resolveReportRange(filters);
  const lifecycleFilter = input.lifecycleFilter ?? "All";
  const paymentFilter = input.paymentFilter ?? "All";
  const waiterFilter = input.waiterFilter ?? "All";
  const stationFilter = input.stationFilter ?? "All";
  const search = (input.search ?? filters.search ?? "").trim().toLowerCase();

  const seen = new Set<string>();
  const scoped = input.orders.filter((order) => {
    if (seen.has(order.id)) return false;
    seen.add(order.id);
    // Not yet accepted — do not inflate day totals.
    if (order.status === "PENDING_CASHIER") return false;
    if (!orderInDateRange(order, fromDate, toDate)) return false;
    if (filters.waiter !== "All") {
      const waiter = order.waiter || order.orderedByWaiter || "";
      if (waiter !== filters.waiter) return false;
    }
    if (filters.cashier !== "All") {
      const cashier =
        order.payment?.receivedByCashier ||
        order.enteredByCashier ||
        order.receiptGeneratedBy ||
        "";
      if (cashier !== filters.cashier) return false;
    }
    if (filters.area !== "All" && order.area !== filters.area) return false;
    if (filters.table !== "All" && order.tableNumber !== filters.table) return false;
    if (filters.station !== "All") {
      const hasStation = order.items.some((item) => (item.station || "Unassigned") === filters.station);
      if (!hasStation) return false;
    }
    return true;
  });

  const rows: OrdersByStatusRow[] = scoped.map((order) => {
    const total = orderTotal(order);
    const paid = orderPaidAmount(order);
    const payment = operationalPaymentLabel(order);
    // Always paid + balance = total for operational rows (KPI == table sums).
    const balance = payment === "Paid" || payment === "Voided" ? 0 : Math.max(0, total - paid);
    const timeRaw =
      order.createdAtIso ??
      order.receiptGeneratedAt ??
      order.sentAt ??
      order.paymentReceivedAt ??
      "";
    return {
      id: order.id,
      orderNo: order.orderNo,
      time: formatClockLabel(timeRaw),
      timeSort: timeRaw,
      table: `${order.area} ${order.tableNumber}`,
      waiter: order.waiter || order.orderedByWaiter || "—",
      cashier:
        order.payment?.receivedByCashier ||
        order.enteredByCashier ||
        order.receiptGeneratedBy ||
        "—",
      itemCount: order.items.reduce((sum, item) => sum + item.qty, 0),
      total,
      paid,
      balance,
      payment,
      lifecycle: operationalLifecycle(order),
      items: order.items.map((item) => ({
        name: item.name,
        qty: item.qty,
        amount: (item.unitPrice ?? 0) * item.qty,
        station: item.station || "Unassigned",
      })),
      stations: [...new Set(order.items.map((item) => item.station || "Unassigned"))],
    };
  });

  const lifecycleCounts: Record<OpsOrderLifecycle | "All", number> = {
    All: rows.length,
    Open: 0,
    "Receipt Generated": 0,
    Closed: 0,
    Cancelled: 0,
    Returned: 0,
  };
  const paymentCounts: Record<OpsPaymentLabel | "All", number> = {
    All: rows.length,
    Paid: 0,
    Unpaid: 0,
    Partial: 0,
    Voided: 0,
  };

  for (const row of rows) {
    lifecycleCounts[row.lifecycle] += 1;
    paymentCounts[row.payment] += 1;
  }

  let visible = rows;
  if (lifecycleFilter !== "All") {
    visible = visible.filter((row) => row.lifecycle === lifecycleFilter);
  }
  if (paymentFilter !== "All") {
    visible = visible.filter((row) => row.payment === paymentFilter);
  }
  if (waiterFilter !== "All") {
    visible = visible.filter((row) => row.waiter === waiterFilter);
  }
  if (stationFilter !== "All") {
    visible = visible.filter((row) => row.stations.includes(stationFilter));
  }
  if (search) {
    visible = visible.filter(
      (row) =>
        row.orderNo.toLowerCase().includes(search) ||
        row.table.toLowerCase().includes(search) ||
        row.waiter.toLowerCase().includes(search) ||
        row.cashier.toLowerCase().includes(search) ||
        row.stations.some((station) => station.toLowerCase().includes(search)),
    );
  }

  visible = [...visible].sort((a, b) => {
    const rank = sortRank(a) - sortRank(b);
    if (rank !== 0) return rank;
    return b.timeSort.localeCompare(a.timeSort) || b.orderNo.localeCompare(a.orderNo);
  });

  // KPI population: active bills only (no cancelled / returned / voided refunds).
  const valueRows = rows.filter(isOperationalRow);

  const byWaiterMap = new Map<string, WaiterOrdersSummary>();
  for (const row of valueRows) {
    const waiter = row.waiter || "Unassigned";
    const current = byWaiterMap.get(waiter) ?? {
      waiter,
      openOrders: 0,
      totalOrders: 0,
      sales: 0,
      paid: 0,
      outstanding: 0,
    };
    current.totalOrders += 1;
    current.sales += row.total;
    current.paid += row.paid;
    current.outstanding += row.balance;
    if (row.lifecycle === "Open" || row.lifecycle === "Receipt Generated") {
      current.openOrders += 1;
    }
    byWaiterMap.set(waiter, current);
  }

  const byWaiter = [...byWaiterMap.values()].sort(
    (a, b) => b.outstanding - a.outstanding || b.openOrders - a.openOrders || a.waiter.localeCompare(b.waiter),
  );

  const byStationMap = new Map<string, StationOrdersSummary & { orderIds: Set<string> }>();
  for (const row of valueRows) {
    const isOpen = row.lifecycle === "Open" || row.lifecycle === "Receipt Generated";
    for (const item of row.items) {
      const station = item.station || "Unassigned";
      const current = byStationMap.get(station) ?? {
        station,
        openOrders: 0,
        totalOrders: 0,
        itemCount: 0,
        sales: 0,
        orderIds: new Set<string>(),
      };
      if (!current.orderIds.has(row.id)) {
        current.orderIds.add(row.id);
        current.totalOrders += 1;
        if (isOpen) current.openOrders += 1;
      }
      current.itemCount += item.qty;
      current.sales += item.amount;
      byStationMap.set(station, current);
    }
  }

  const byStation = [...byStationMap.values()]
    .map(({ orderIds: _orderIds, ...row }) => ({
      ...row,
      sales: Number(row.sales.toFixed(2)),
    }))
    .sort((a, b) => b.sales - a.sales || b.totalOrders - a.totalOrders || a.station.localeCompare(b.station));

  const categories = categoryLookup(input.salesRecords);
  const itemMap = new Map<string, OrdersStationItemRow>();
  const itemSource = stationFilter === "All"
    ? valueRows
    : valueRows.filter((row) => row.stations.includes(stationFilter));
  for (const row of itemSource) {
    for (const item of row.items) {
      if (stationFilter !== "All" && item.station !== stationFilter) continue;
      const category =
        categories.byProductStation.get(`${item.name.toLowerCase()}|${item.station}`) ??
        categories.byProduct.get(item.name.toLowerCase()) ??
        "Uncategorized";
      if (filters.category !== "All" && category !== filters.category) continue;
      const key = `${item.name.toLowerCase()}|${category}|${item.station}`;
      const current = itemMap.get(key) ?? {
        id: key,
        product: item.name,
        category,
        station: item.station,
        qty: 0,
        sales: 0,
      };
      current.qty += item.qty;
      current.sales += item.amount;
      itemMap.set(key, current);
    }
  }
  const items = [...itemMap.values()]
    .map((row) => ({ ...row, sales: Number(row.sales.toFixed(2)) }))
    .sort((a, b) => b.qty - a.qty || b.sales - a.sales || a.product.localeCompare(b.product));
  const itemsSoldQty = items.reduce((sum, row) => sum + row.qty, 0);
  const itemsSales = items.reduce((sum, row) => sum + row.sales, 0);

  const openCount =
    valueRows.filter((row) => row.lifecycle === "Open" || row.lifecycle === "Receipt Generated")
      .length;
  const closedCount = valueRows.filter((row) => row.lifecycle === "Closed").length;
  const outstanding = valueRows.reduce((sum, row) => sum + row.balance, 0);
  const totalValue = valueRows.reduce((sum, row) => sum + row.total, 0);

  return {
    fromDate,
    toDate,
    // Match Total Value population — cancelled/returned do not inflate the headline count.
    totalOrders: valueRows.length,
    openCount,
    closedCount,
    totalValue: Number(totalValue.toFixed(2)),
    outstanding: Number(outstanding.toFixed(2)),
    lifecycleCounts,
    paymentCounts,
    orders: visible,
    byWaiter,
    byStation,
    items,
    itemsSoldQty: Number(itemsSoldQty.toFixed(3)),
    itemsSales: Number(itemsSales.toFixed(2)),
    isEmpty: rows.length === 0,
  };
}
