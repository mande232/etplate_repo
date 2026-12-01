import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a8 as Receipt, a9 as CirclePlus, F as FileText, p as Icons, aa as ArrowRightLeft, R as RotateCcw, O as Lock, ab as BellRing, G as ChevronRight, X, a7 as ArrowRight, ac as Package, ad as Truck, e as ClipboardList, i as ChartColumn, k as Plus, n as LayoutGrid, ae as TrendingUp, af as ChartNoAxesColumn, ag as CreditCard, J as ChevronLeft } from "../_libs/lucide-react.mjs";
import { u as useAuth, a as useLang, c as useStore, p as useStockManagementModule, F as useHideMoney, d as useModuleRecords, E as EMPTY_MODULE_RECORDS, G as resolveBranchDashboardPeriodStart, H as latestDashboardCutoff, I as buildDashboardTodaySlice, A as openBillsOwnedByWaiter, z as dateKey, J as filterSalesAfterDashboardPeriod, K as assignedWaiterMatches, L as isFinalOrderStatus, P as PageHeader, M as MoneyVisibilityToggle, N as Stat, O as Card, Q as Chip, T as canRequestReturnOrder, Z as resolveUserAssignedLocations, _ as filterSalesForOperationalLocations, $ as summarizeSales, a0 as groupSalesByProduct, a1 as isOrderToday, a2 as groupSalesByStation, a3 as orderLineName, a4 as BRANCHES, U as formatDashboardMoney, V as showError, W as showSuccess, Y as isOpenBillInCurrentServicePeriod, a5 as paymentDateKey, a6 as filterSalesByDate, a7 as filterExpensesByDate, a8 as filterPaymentsAfterDashboardPeriod, a9 as filterPaymentsByDate, aa as summarizeSalesWithPayments, ab as groupSalesByHour, ac as groupPaymentsByHour, C as salesRecordTimestamp, X as formatETB, D as dateKeyFromDateTime } from "./router-Dl6hUJaj.mjs";
import { i as isOperationalDashboardRole, g as getNotificationsForUser, s as stationsForRole, b as barScopeFromUser, o as orderMatchesBarScope } from "./notifications-D3V552Aa.mjs";
import "../_libs/sonner.mjs";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, b as Cell } from "../_libs/recharts.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/react-day-picker.mjs";
import "../_libs/date-fns__tz.mjs";
import "../_libs/date-fns.mjs";
import "../_libs/lodash.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const WAITER_CLOSINGS_MODULE_KEY = "waiter-closings";
function namesMatch(left, right) {
  return (left ?? "").trim().toLowerCase() === (right ?? "").trim().toLowerCase();
}
function orderBelongsToWaiter(order, waiter) {
  return namesMatch(order.orderedByWaiter, waiter) || namesMatch(order.waiter, waiter);
}
function orderDateKey(order) {
  return dateKeyFromDateTime(order.createdAtIso) ?? dateKeyFromDateTime(order.cashierAcceptedAt) ?? dateKeyFromDateTime(order.requestedAt) ?? dateKeyFromDateTime(order.sentAt) ?? dateKey();
}
function orderTimestamp(order) {
  return order.createdAtIso || order.cashierAcceptedAt || order.requestedAt || order.sentAt || "";
}
function orderIsServed(order) {
  if (order.status === "CLOSED" || order.status === "RECEIPT_GENERATED") return true;
  if (order.paymentStatus === "Paid") return true;
  return order.status === "READY TO SERVE";
}
function waiterDayOrders(orders, waiter, date = dateKey(), afterIso) {
  const name = waiter.trim();
  const cutoff = afterIso ? Date.parse(afterIso) : Number.NaN;
  return orders.filter((order) => orderBelongsToWaiter(order, name) && orderDateKey(order) === date).filter((order) => {
    if (!Number.isFinite(cutoff)) return true;
    const stamp = Date.parse(orderTimestamp(order));
    if (!Number.isFinite(stamp)) return false;
    return stamp > cutoff;
  }).sort((a, b) => orderTimestamp(a).localeCompare(orderTimestamp(b)));
}
function salesInWaiterSession(salesRecords, waiter, date, afterIso) {
  return salesRecords.filter((row) => {
    if (row.date !== date || !namesMatch(row.waiter, waiter) || row.qty <= 0 || row.revenue <= 0) {
      return false;
    }
    if (!afterIso) return true;
    return salesRecordTimestamp(row) > afterIso;
  });
}
function buildWaiterClosingSheet(orders, waiter, date = dateKey(), afterIso, salesRecords = []) {
  const name = waiter.trim();
  const dayOrders = waiterDayOrders(orders, name, date, afterIso);
  const openBills = openBillsOwnedByWaiter(orders, name, { afterIso });
  const collectedSales = salesInWaiterSession(salesRecords, name, date, afterIso);
  const orderRows = (() => {
    if (collectedSales.length > 0) {
      const byOrder = /* @__PURE__ */ new Map();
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
          items: []
        };
        current.total += sale.revenue;
        current.items.push({
          name: sale.productName,
          qty: sale.qty,
          amount: sale.revenue
        });
        byOrder.set(orderId, current);
      }
      for (const order of openBills) {
        if (byOrder.has(order.id)) continue;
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
            amount: (line.unitPrice ?? 0) * line.qty
          }))
        });
      }
      return [...byOrder.values()].sort((a, b) => a.time.localeCompare(b.time));
    }
    const merged = /* @__PURE__ */ new Map();
    for (const order of [...dayOrders, ...openBills]) merged.set(order.id, order);
    return [...merged.values()].sort((a, b) => orderTimestamp(a).localeCompare(orderTimestamp(b))).map((order) => ({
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
        amount: (line.unitPrice ?? 0) * line.qty
      }))
    }));
  })();
  const tablesMap = /* @__PURE__ */ new Map();
  for (const row of orderRows) {
    const key = `${row.area}::${row.tableNumber}`;
    const current = tablesMap.get(key) ?? {
      area: row.area,
      tableNumber: row.tableNumber,
      orderCount: 0,
      servedCount: 0,
      total: 0
    };
    current.orderCount += 1;
    if (row.served) current.servedCount += 1;
    current.total += row.total;
    tablesMap.set(key, current);
  }
  const itemsMap = /* @__PURE__ */ new Map();
  for (const row of orderRows) {
    if (row.status === "CANCELLED") continue;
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
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    orders: orderRows,
    tables: [...tablesMap.values()].sort(
      (a, b) => a.area.localeCompare(b.area) || a.tableNumber.localeCompare(b.tableNumber, void 0, { numeric: true })
    ),
    items: [...itemsMap.values()].sort((a, b) => b.amount - a.amount),
    servedCount: orderRows.filter((row) => row.served).length,
    closedCount: orderRows.filter((row) => row.status === "CLOSED").length,
    cancelledCount: orderRows.filter((row) => row.status === "CANCELLED").length,
    returnedCount: orderRows.filter((row) => row.status === "RETURNED").length
  };
}
function summarizeWaiterDay(orders, salesRecords, waiter, date = dateKey(), afterIso) {
  const name = waiter.trim();
  const dayOrders = waiterDayOrders(orders, name, date, afterIso);
  const openBills = openBillsOwnedByWaiter(orders, name, { afterIso });
  const collected = salesInWaiterSession(salesRecords, name, date, afterIso);
  const voidsReturns = dayOrders.filter((order) => order.status === "CANCELLED" || order.status === "RETURNED").reduce((sum, order) => sum + order.total, 0);
  const grossSales = dayOrders.reduce((sum, order) => sum + order.total, 0);
  const collectedSales = collected.reduce((sum, row) => sum + row.revenue, 0);
  const collectedReceipts = new Set(collected.map((row) => row.receiptNumber)).size;
  const itemsSold = collected.reduce((sum, row) => sum + row.qty, 0);
  return {
    waiter: name,
    date,
    ordersCreated: dayOrders.length,
    openBills: openBills.length,
    openBillValue: openBills.reduce((sum, order) => sum + order.total, 0),
    grossSales,
    collectedSales,
    collectedReceipts,
    voidsReturns,
    itemsSold
  };
}
function waiterClosingBlockers(orders, waiter) {
  return openBillsOwnedByWaiter(orders, waiter).map((order) => ({
    orderId: order.id,
    orderNo: order.orderNo,
    area: order.area,
    tableNumber: order.tableNumber,
    total: order.total,
    paymentStatus: order.paymentStatus
  }));
}
function hasWaiterClosedToday(closings, waiter, date = dateKey()) {
  return closings.some((row) => row.date === date && namesMatch(row.waiter, waiter));
}
function todayWaiterClosing(closings, waiter, date = dateKey()) {
  const matches = closings.filter((row) => row.date === date && namesMatch(row.waiter, waiter));
  if (matches.length === 0) return null;
  return matches.sort((a, b) => b.closedAt.localeCompare(a.closedAt))[0] ?? null;
}
function buildWaiterClosingRecord(summary, note, sheet) {
  const closedAt = (/* @__PURE__ */ new Date()).toISOString();
  return {
    id: `wc-${summary.date}-${summary.waiter.trim().toLowerCase().replace(/\s+/g, "-")}`,
    waiter: summary.waiter,
    date: summary.date,
    closedAt,
    ordersCreated: summary.ordersCreated,
    openBillsAtClose: summary.openBills,
    openBillValue: summary.openBillValue,
    grossSales: summary.grossSales,
    collectedSales: summary.collectedSales,
    voidsReturns: summary.voidsReturns,
    note: note?.trim() || void 0,
    sheet: sheet ? { ...sheet, generatedAt: closedAt } : void 0
  };
}
const EMPTY_POS_SEARCH$2 = {
  table: void 0,
  area: void 0,
  waiter: void 0,
  orderId: void 0,
  mode: void 0
};
function topSoldByWaiter(sales, waiter, limit = 5) {
  const rows = /* @__PURE__ */ new Map();
  for (const row of sales) {
    if (row.waiter.trim().toLowerCase() !== waiter.trim().toLowerCase()) continue;
    const key = row.productId || row.productName;
    const current = rows.get(key) ?? { name: row.productName, qty: 0, revenue: 0 };
    current.qty += row.qty;
    current.revenue += row.revenue;
    rows.set(key, current);
  }
  return Array.from(rows.values()).sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}
function orderStatusTone(order) {
  if (order.paymentStatus === "Paid") return "teff";
  if (order.status === "PENDING_CASHIER") return "ember";
  if (order.paymentStatus === "Partially Paid") return "gold";
  return "muted";
}
function formatQty(qty) {
  return Number.isInteger(qty) ? String(qty) : qty.toLocaleString(void 0, { maximumFractionDigits: 3 });
}
function tableLabel(area, tableNumber) {
  const table = tableNumber.trim();
  const zone = area.trim();
  if (!zone || zone.toLowerCase() === table.toLowerCase()) return table || zone;
  return `${zone} ${table}`.trim();
}
function ModalShell({
  children,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "absolute inset-0", "aria-label": "Close", onClick: onClose }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-xl sm:rounded-xl", children })
  ] });
}
function WaiterClosingBillModal({
  restaurantName,
  branchName,
  waiterName,
  summary,
  sheet,
  frozen,
  hideMoney,
  onClose
}) {
  const lang = useLang();
  const t = (en, am) => lang === "am" ? am : en;
  const money = (value) => hideMoney ? "*****" : formatETB(value);
  const heading = restaurantName.trim() || "Ethio Plate";
  const tableGroups = sheet.tables.map((table) => {
    const label = tableLabel(table.area, table.tableNumber);
    const orders = sheet.orders.filter(
      (order) => order.area === table.area && order.tableNumber === table.tableNumber
    );
    const items = /* @__PURE__ */ new Map();
    for (const order of orders) {
      for (const line of order.items) {
        const key = line.name.trim().toLowerCase();
        const current = items.get(key) ?? { name: line.name, qty: 0, amount: 0 };
        current.qty += line.qty;
        current.amount += line.amount;
        items.set(key, current);
      }
    }
    return { key: `${table.area}-${table.tableNumber}`, label, total: table.total, items: [...items.values()] };
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { onClose, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: frozen ? t("Closed day sheet", "የተዘጋ የቀን ሉህ") : t("Day sales sheet", "የቀን ሽያጭ ሉህ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          waiterName,
          " · ",
          sheet.date
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-4 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: heading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: branchName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm font-medium", children: frozen ? t("Closed", "ተዘግቷል") : t("Live", "ቀጥታ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-surface-2 px-3 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Collected", "የተሰበሰበ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-lg font-semibold", children: money(summary.collectedSales) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-surface-2 px-3 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Open bills", "ክፍት ሂሳቦች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-lg font-semibold", children: money(summary.openBillValue) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: summary.openBills })
        ] })
      ] }),
      tableGroups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-sm text-muted-foreground", children: t("No sales yet.", "ገና ሽያጭ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 space-y-4", children: tableGroups.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between gap-2 border-b border-border pb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base font-semibold", children: group.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-base font-semibold", children: money(group.total) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 space-y-1.5", children: group.items.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0", children: [
            formatQty(line.qty),
            " ",
            line.name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-mono", children: money(line.amount) })
        ] }, line.name)) })
      ] }, group.key)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: onClose,
        className: "h-11 w-full rounded-xl border border-border text-sm font-semibold hover:bg-surface-2",
        children: t("Close", "ዝጋ")
      }
    ) })
  ] });
}
function WaiterDashboard() {
  const { user, users } = useAuth();
  const lang = useLang();
  const t = (en, am) => lang === "am" ? am : en;
  const store = useStore();
  const stockModule = useStockManagementModule();
  const { hidden: hideMoney, toggle: toggleHideMoney } = useHideMoney();
  const { records: waiterClosings, setRecords: setWaiterClosings } = useModuleRecords(WAITER_CLOSINGS_MODULE_KEY, EMPTY_MODULE_RECORDS);
  const [closingNote, setClosingNote] = reactExports.useState("");
  const [closingBusy, setClosingBusy] = reactExports.useState(false);
  const [transferOpen, setTransferOpen] = reactExports.useState(false);
  const [transferTo, setTransferTo] = reactExports.useState("");
  const [transferSelectedIds, setTransferSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [transferBusy, setTransferBusy] = reactExports.useState(false);
  const [closingBillOpen, setClosingBillOpen] = reactExports.useState(false);
  const [returnOrder, setReturnOrder] = reactExports.useState(null);
  const [returnReason, setReturnReason] = reactExports.useState("");
  const [returnBusy, setReturnBusy] = reactExports.useState(false);
  const todayClosing = reactExports.useMemo(() => {
    if (!user) return null;
    return todayWaiterClosing(waiterClosings, user.name);
  }, [user, waiterClosings]);
  const closedToday = Boolean(user && hasWaiterClosedToday(waiterClosings, user.name));
  const branchPeriodStart = reactExports.useMemo(
    () => resolveBranchDashboardPeriodStart(stockModule.closings),
    [stockModule.closings]
  );
  const sessionAfter = latestDashboardCutoff(
    branchPeriodStart,
    closedToday ? todayClosing?.closedAt : void 0
  );
  const waiterSalesSlice = reactExports.useMemo(() => {
    if (!user) {
      return buildDashboardTodaySlice([], [], [], stockModule.closings);
    }
    const mine = store.salesRecords.filter(
      (row) => row.qty > 0 && row.revenue > 0 && row.waiter.trim().toLowerCase() === user.name.trim().toLowerCase()
    );
    return buildDashboardTodaySlice(mine, [], [], stockModule.closings);
  }, [stockModule.closings, store.salesRecords, user]);
  const waiterDay = reactExports.useMemo(() => {
    if (!user) return null;
    const summary = summarizeWaiterDay(
      store.orders,
      store.salesRecords,
      user.name,
      void 0,
      sessionAfter
    );
    return {
      ...summary,
      date: waiterSalesSlice.today,
      collectedSales: waiterSalesSlice.summary.revenue,
      collectedReceipts: waiterSalesSlice.summary.receipts,
      itemsSold: waiterSalesSlice.summary.qty
    };
  }, [store.orders, store.salesRecords, user, sessionAfter, waiterSalesSlice]);
  const liveSheet = reactExports.useMemo(() => {
    if (!user || !waiterDay) return null;
    return buildWaiterClosingSheet(
      store.orders,
      user.name,
      waiterDay.date,
      sessionAfter,
      store.salesRecords
    );
  }, [store.orders, store.salesRecords, user, waiterDay, sessionAfter]);
  const displaySheet = reactExports.useMemo(() => {
    if (closedToday && todayClosing?.sheet) return todayClosing.sheet;
    if (closedToday && user && waiterDay) {
      return buildWaiterClosingSheet(store.orders, user.name, waiterDay.date, void 0, store.salesRecords);
    }
    return liveSheet;
  }, [closedToday, todayClosing, liveSheet, store.orders, store.salesRecords, user, waiterDay]);
  const openBills = reactExports.useMemo(() => {
    if (!user) return [];
    return openBillsOwnedByWaiter(store.orders, user.name, { afterIso: sessionAfter });
  }, [store.orders, user, sessionAfter]);
  const mySalesToday = reactExports.useMemo(() => {
    if (!user) return [];
    const mine = store.salesRecords.filter(
      (row) => row.qty > 0 && row.revenue > 0 && row.date === (waiterSalesSlice.today || dateKey()) && row.waiter.trim().toLowerCase() === user.name.trim().toLowerCase()
    );
    const cutoff = sessionAfter ?? waiterSalesSlice.periodStart;
    return filterSalesAfterDashboardPeriod(mine, cutoff);
  }, [store.salesRecords, user, waiterSalesSlice, sessionAfter]);
  const modalSummary = reactExports.useMemo(() => {
    if (!waiterDay) return null;
    if (closedToday && todayClosing) {
      return {
        waiter: todayClosing.waiter,
        date: todayClosing.date,
        ordersCreated: todayClosing.ordersCreated,
        openBills: todayClosing.openBillsAtClose,
        openBillValue: todayClosing.openBillValue,
        grossSales: todayClosing.grossSales,
        collectedSales: todayClosing.collectedSales,
        collectedReceipts: todayClosing.sheet?.servedCount ?? waiterDay.collectedReceipts,
        voidsReturns: todayClosing.voidsReturns,
        itemsSold: todayClosing.sheet?.items.reduce((sum, line) => sum + line.qty, 0) ?? waiterDay.itemsSold
      };
    }
    return waiterDay;
  }, [closedToday, todayClosing, waiterDay]);
  const topItems = reactExports.useMemo(
    () => user ? topSoldByWaiter(mySalesToday, user.name) : [],
    [mySalesToday, user]
  );
  const otherWaiters = reactExports.useMemo(() => {
    if (!user) return [];
    return users.filter((staff) => staff.role === "Waiter" && !assignedWaiterMatches(staff.name, user)).map((staff) => staff.name).sort((a, b) => a.localeCompare(b));
  }, [user, users]);
  if (!user || !waiterDay) return null;
  const money = (value) => formatDashboardMoney(value, hideMoney);
  const firstName = user.name.split(" ")[0] ?? user.name;
  const notifications = getNotificationsForUser(
    user,
    store.orders,
    stockModule.balances,
    stockModule.requests,
    stockModule.transfers,
    store.menuStations,
    store.menuItems,
    lang
  );
  const alertCount = notifications.filter((item) => item.tone === "ember").length;
  const readyCount = store.orders.filter(
    (order) => !isFinalOrderStatus(order.status) && (assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)) && order.stationTickets.some((ticket) => ticket.status === "READY")
  ).length;
  const quickLinks = [
    {
      to: "/app/tables",
      label: "Tables",
      labelAm: "ጠረጴዛዎች",
      icon: "LayoutGrid"
    },
    {
      to: "/app/orders",
      label: "Orders",
      labelAm: "ትዕዛዞች",
      icon: "ClipboardList",
      badge: openBills.length || void 0
    },
    {
      to: "/app/staff-sales",
      label: "My sales",
      labelAm: "ሽያጬ",
      icon: "Wallet"
    },
    {
      to: "/app/notifications",
      label: "Alerts",
      labelAm: "ማሳወቂያ",
      icon: "BellRing",
      badge: alertCount || void 0,
      tone: alertCount > 0 ? "ember" : "default"
    },
    {
      to: "/app/qr-scanner",
      label: "QR scan",
      labelAm: "QR ስካን",
      icon: "ScanQrCode"
    },
    {
      to: "/app/reservations",
      label: "Reservations",
      labelAm: "ቦታ ማስያዝ",
      icon: "CalendarClock"
    }
  ];
  function submitWaiterClosing() {
    const blockers = waiterClosingBlockers(store.orders, user.name);
    if (blockers.length > 0) {
      showError(
        t(
          "Transfer or settle open bills before closing.",
          "ከመዝጋት በፊት ክፍት ሂሳቦችን ያስተላልፉ ወይም ይክፈሉ።"
        )
      );
      return;
    }
    if (closedToday) {
      showError(t("Already closed for today.", "ለዛሬ አስቀድሞ ተዘግቷል።"));
      return;
    }
    setClosingBusy(true);
    try {
      const sheet = buildWaiterClosingSheet(
        store.orders,
        user.name,
        waiterDay.date,
        void 0,
        store.salesRecords
      );
      const record = buildWaiterClosingRecord(waiterDay, closingNote, sheet);
      setWaiterClosings((prev) => {
        const without = prev.filter((row) => row.id !== record.id);
        return [record, ...without];
      });
      setClosingNote("");
      showSuccess(t("Daily closing saved.", "ዕለታዊ መዝጊያ ተቀምጧል።"));
    } finally {
      setClosingBusy(false);
    }
  }
  function openBillTransfer() {
    setTransferTo(otherWaiters[0] ?? "");
    setTransferSelectedIds(new Set(openBills.map((order) => order.id)));
    setTransferOpen(true);
  }
  function toggleTransferOrder(orderId) {
    setTransferSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(orderId)) next.delete(orderId);
      else next.add(orderId);
      return next;
    });
  }
  function submitBillTransfer() {
    if (!transferTo.trim()) {
      showError(t("Select a waiter.", "አስተናጋጅ ይምረጡ።"));
      return;
    }
    const selected = [...transferSelectedIds];
    if (selected.length === 0) {
      showError(t("Select at least one bill.", "ቢያንስ አንድ ሂሳብ ይምረጡ።"));
      return;
    }
    setTransferBusy(true);
    try {
      const result = store.requestWaiterBillTransfer(user.name, transferTo, user.name, selected);
      if (!result.ok) {
        showError(result.error ?? t("Could not request transfer.", "ማስተላለፍ መጠየቅ አልተቻለም።"));
        return;
      }
      showSuccess(
        t(
          `${result.requested} bill(s) sent for cashier/manager approval.`,
          `${result.requested} ሂሳብ ለካሸር/ሥራ አስኪያጅ ማፅደቂያ ተልኳል።`
        )
      );
      setTransferOpen(false);
    } finally {
      setTransferBusy(false);
    }
  }
  function openReturn(order) {
    if (!canRequestReturnOrder(order)) return;
    setReturnOrder(order);
    setReturnReason("");
  }
  function submitReturn() {
    if (!user || !returnOrder) return;
    if (!returnReason.trim()) {
      showError(t("Enter a return reason.", "የመልስ ምክንያት ያስገቡ።"));
      return;
    }
    setReturnBusy(true);
    try {
      const returnLines = returnOrder.items.map((line, index) => ({ index, qty: line.qty }));
      store.requestReturnOrder(returnOrder.id, user.name, returnReason.trim(), returnLines);
      showSuccess(t("Return request sent to manager.", "የመልስ ጥያቄ ለሥራ አስኪያጅ ተልኳል።"));
      setReturnOrder(null);
      setReturnReason("");
    } finally {
      setReturnBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-3 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: `${t("Good evening", "እንኳን ደህና ዋሉ")}, ${firstName}`,
        subtitle: user.branch,
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MoneyVisibilityToggle, { hidden: hideMoney, onToggle: toggleHideMoney, t }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setClosingBillOpen(true),
              className: "inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-surface-2 sm:w-auto",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-4" }),
                t("Day sales sheet", "የቀን ሽያጭ ሉህ")
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/app/pos",
              search: EMPTY_POS_SEARCH$2,
              className: "inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-ember px-3 text-sm font-medium text-ember-foreground shadow-[var(--shadow-glow)] sm:w-auto",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "size-4" }),
                t("New order / POS", "አዲስ ትዕዛዝ / POS")
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Stat,
        {
          label: t("Collected", "የተሰበሰበ"),
          value: money(waiterDay.collectedSales),
          tone: "ember",
          icon: "Wallet"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Stat,
        {
          label: t("Open bills", "ክፍት ሂሳቦች"),
          value: `${waiterDay.openBills} · ${money(waiterDay.openBillValue)}`,
          tone: "gold",
          icon: "Receipt",
          to: "/app/pos",
          search: EMPTY_POS_SEARCH$2
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Stat,
        {
          label: t("Orders", "ትዕዛዞች"),
          value: String(waiterDay.ordersCreated),
          hint: `${waiterDay.itemsSold} ${t("items", "እቃዎች")}`,
          tone: "teff",
          icon: "ClipboardList",
          to: "/app/orders"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setClosingBillOpen(true),
          className: "surface-card group min-w-0 overflow-hidden !p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-ember/35 hover:shadow-[var(--shadow-lift)] sm:!p-3",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wide text-muted-foreground sm:text-xs", children: t("Day sales sheet", "የቀን ሽያጭ ሉህ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 font-display text-lg font-semibold sm:text-xl", children: closedToday ? t("Closed", "ተዘግቷል") : t("Live", "ቀጥታ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-[11px] text-muted-foreground sm:text-xs", children: readyCount > 0 ? `${readyCount} ${t("ready", "ዝግጁ")}` : t("Open receipt", "ደረሰኝ ክፈት") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-7 shrink-0 place-items-center rounded-lg bg-ember/10 text-ember sm:size-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "size-3.5 sm:size-4" }) })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-sm font-semibold", children: t("Quick access", "ፈጣን መዳረሻ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 sm:grid-cols-6", children: quickLinks.map((link) => {
        const Icon = Icons[link.icon];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: link.to,
            className: `relative flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-center transition hover:bg-surface-2 sm:min-h-[4.5rem] ${link.tone === "ember" ? "border-ember/30 bg-ember/10 text-ember" : "border-border bg-card"}`,
            children: [
              link.badge ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-1.5 top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-ember px-1.5 text-[10px] font-semibold text-ember-foreground", children: link.badge }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 sm:size-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium leading-tight sm:text-xs", children: t(link.label, link.labelAm) })
            ]
          },
          link.to
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-2 lg:items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("My open bills", "የእኔ ክፍት ሂሳቦች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            openBills.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: openBillTransfer,
                className: "inline-flex h-8 items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-medium hover:bg-surface-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "size-3.5" }),
                  t("Transfer", "አስተላልፍ")
                ]
              }
            ) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: openBills.length > 0 ? "gold" : "muted", children: openBills.length })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
          openBills.slice(0, 8).map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 px-3 py-3 sm:px-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/app/pos",
                    search: { ...EMPTY_POS_SEARCH$2, orderId: order.id },
                    className: "flex min-w-0 flex-1 items-center gap-3 transition hover:opacity-90",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 font-display text-sm font-semibold", children: order.tableNumber }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-mono text-sm font-semibold", children: order.orderNo }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: orderStatusTone(order), children: order.paymentStatus }),
                          order.returnRequestedBy ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Return pending", "መልስ እየጠበቀ") }) : null
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 truncate text-xs text-muted-foreground", children: [
                          order.area,
                          order.stationTickets.some((ticket) => ticket.status === "READY") ? ` · ${t("Ready", "ዝግጁ")}` : ""
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: money(order.total) }) })
                    ]
                  }
                ),
                canRequestReturnOrder(order) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => openReturn(order),
                    className: "inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-medium hover:bg-surface-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-3.5" }),
                      t("Return", "መልስ")
                    ]
                  }
                ) : null
              ]
            },
            order.id
          )),
          openBills.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-8 text-center text-sm text-muted-foreground sm:px-4", children: t("No open bills.", "ክፍት ሂሳብ የለም።") })
        ] }),
        openBills.length > 8 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/orders",
            className: "flex h-10 items-center justify-center rounded-lg text-sm font-medium text-ember hover:bg-ember/5",
            children: t("View all orders", "ሁሉንም ትዕዛዞች ይመልከቱ")
          }
        ) }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 !p-0 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("My sales today", "የዛሬ ሽያጬ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/staff-sales", className: "text-xs font-medium text-ember hover:underline", children: t("Details", "ዝርዝር") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 p-3 sm:p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-surface-2 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Collected", "የተሰበሰበ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 break-words font-mono text-sm font-semibold", children: money(waiterDay.collectedSales) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-surface-2 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Receipts", "ደረሰኞች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-sm font-semibold", children: waiterDay.collectedReceipts })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-surface-2 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Gross ordered", "ጠቅላላ ትዕዛዝ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 break-words font-mono text-sm font-semibold", children: money(waiterDay.grossSales) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-surface-2 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Voids / returns", "ሰርዞች / መልሶች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 break-words font-mono text-sm font-semibold", children: money(waiterDay.voidsReturns) })
            ] })
          ] }),
          topItems.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border px-3 py-2 sm:px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground", children: t("Top items", "ከፍተኛ እቃዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: topItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 truncate", children: item.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 font-mono text-xs text-muted-foreground", children: [
                item.qty,
                " · ",
                money(item.revenue)
              ] })
            ] }, item.name)) })
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Daily closing", "ዕለታዊ መዝጊያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setClosingBillOpen(true),
                  className: "text-xs font-medium text-ember hover:underline",
                  children: t("Sheet", "ሉህ")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: closedToday ? "teff" : "gold", children: closedToday ? t("Closed", "ተዘግቷል") : t("Pending", "እየጠበቀ") })
            ] })
          ] }),
          closedToday && todayClosing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Closed at", "የተዘጋበት ሰዓት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: new Date(todayClosing.closedAt).toLocaleTimeString() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Collected sales", "የተሰበሰበ ሽያጭ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: money(todayClosing.collectedSales) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Orders", "ትዕዛዞች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: todayClosing.ordersCreated })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            waiterDay.openBills > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t(
              `${waiterDay.openBills} open bill(s)`,
              `${waiterDay.openBills} ክፍት ሂሳብ(ዎች)`
            ) }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: closingNote,
                onChange: (event) => setClosingNote(event.target.value),
                placeholder: t("Optional note", "አማራጭ ማስታወሻ"),
                className: "h-11 w-full rounded-xl border border-border bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-2 min-[380px]:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: openBillTransfer,
                  disabled: waiterDay.openBills === 0 || otherWaiters.length === 0,
                  className: "inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-border px-3 text-sm font-medium hover:bg-surface-2 disabled:opacity-40",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "size-4" }),
                    t("Transfer bills", "ሂሳቦችን አስተላልፍ")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: submitWaiterClosing,
                  disabled: closingBusy || waiterDay.openBills > 0,
                  className: "inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-ember px-3 text-sm font-semibold text-ember-foreground disabled:opacity-40",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-4" }),
                    t("Close my day", "ቀኔን ዝጋ")
                  ]
                }
              )
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("My alerts", "የእኔ ማሳወቂያዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/notifications", className: "text-xs font-medium text-ember hover:underline", children: t("All", "ሁሉም") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
        notifications.slice(0, 4).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: item.href,
            className: "flex items-start gap-3 px-3 py-3 transition hover:bg-surface-2 active:bg-accent sm:px-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-ember/10 text-ember", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, { className: "size-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: item.tone, children: item.orderNo })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "mt-1 size-4 shrink-0 text-muted-foreground" })
            ]
          },
          item.id
        )),
        notifications.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-8 text-center text-sm text-muted-foreground sm:px-4", children: t("No alerts.", "ማሳወቂያ የለም።") })
      ] })
    ] }),
    transferOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card w-full max-w-md space-y-4 !p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Transfer open bills", "ክፍት ሂሳቦችን አስተላልፍ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setTransferOpen(false),
            className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2",
            "aria-label": t("Close", "ዝጋ"),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t(
        "This sends a transfer request to the cashier or manager. Bills stay with you until they approve.",
        "ይህ የማስተላለፊያ ጥያቄ ለካሸር ወይም ሥራ አስኪያጅ ይልካል። እስኪያፀድቁ ድረስ ሂሳቦቹ ከእርስዎ ጋር ይቆያሉ።"
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
        t("From", "ከ"),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: user.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("To waiter", "ወደ አስተናጋጅ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: transferTo,
            onChange: (event) => setTransferTo(event.target.value),
            className: "mt-1 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm",
            children: otherWaiters.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("No other waiters", "ሌላ አስተናጋጅ የለም") }) : otherWaiters.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-48 space-y-1 overflow-y-auto rounded-xl border border-border p-2", children: openBills.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-4 text-center text-sm text-muted-foreground", children: t("No open bills.", "ክፍት ሂሳብ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center justify-between gap-2 px-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("Select bills to transfer", "የሚተላለፉ ሂሳቦችን ይምረጡ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-[11px] font-semibold text-ember",
              onClick: () => {
                if (transferSelectedIds.size === openBills.length) {
                  setTransferSelectedIds(/* @__PURE__ */ new Set());
                } else {
                  setTransferSelectedIds(new Set(openBills.map((order) => order.id)));
                }
              },
              children: transferSelectedIds.size === openBills.length ? t("Clear", "አጽዳ") : t("Select all", "ሁሉንም ምረጥ")
            }
          )
        ] }),
        openBills.map((order) => {
          const checked = transferSelectedIds.has(order.id);
          const pending = Boolean(order.waiterTransferRequestedTo);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              className: `flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-surface-2 ${pending ? "opacity-60" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked,
                    disabled: pending,
                    onChange: () => toggleTransferOrder(order.id),
                    className: "size-4"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate font-mono", children: [
                  order.orderNo,
                  " · ",
                  order.tableNumber,
                  pending ? ` · ${t("Pending", "እየጠበቀ")} → ${order.waiterTransferRequestedTo}` : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: money(order.total) })
              ]
            },
            order.id
          );
        })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setTransferOpen(false),
            className: "h-11 flex-1 rounded-xl border border-border text-sm font-medium hover:bg-surface-2",
            children: t("Cancel", "ሰርዝ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: submitBillTransfer,
            disabled: transferBusy || !transferTo || transferSelectedIds.size === 0,
            className: "h-11 flex-1 rounded-xl bg-ember text-sm font-semibold text-ember-foreground disabled:opacity-40",
            children: [
              t("Request transfer", "ማስተላለፍ ጠይቅ"),
              transferSelectedIds.size > 0 ? ` (${transferSelectedIds.size})` : ""
            ]
          }
        )
      ] })
    ] }) }) : null,
    returnOrder ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card w-full max-w-md space-y-4 !p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-lg font-semibold", children: [
          t("Return order", "ትዕዛዝ መልስ"),
          " · ",
          returnOrder.orderNo
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setReturnOrder(null),
            className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2",
            "aria-label": t("Close", "ዝጋ"),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t(
        "This sends a return request to the manager. The bill stays until they approve.",
        "ይህ የመልስ ጥያቄ ለሥራ አስኪያጅ ይልካል። እስኪያፀድቁ ድረስ ሂሳቡ ይቆያል።"
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Reason", "ምክንያት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: returnReason,
            onChange: (event) => setReturnReason(event.target.value),
            rows: 3,
            className: "mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40",
            placeholder: t("Why is this order being returned?", "ይህ ትዕዛዝ ለምን ይመለሳል?")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setReturnOrder(null),
            className: "h-11 flex-1 rounded-xl border border-border text-sm font-medium hover:bg-surface-2",
            children: t("Cancel", "ሰርዝ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: submitReturn,
            disabled: returnBusy || !returnReason.trim(),
            className: "h-11 flex-1 rounded-xl bg-ember text-sm font-semibold text-ember-foreground disabled:opacity-40",
            children: t("Request return", "መልስ ጠይቅ")
          }
        )
      ] })
    ] }) }) : null,
    closingBillOpen && modalSummary ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      WaiterClosingBillModal,
      {
        restaurantName: store.restaurantProfile?.name ?? "",
        branchName: user.branch,
        waiterName: user.name,
        summary: modalSummary,
        sheet: displaySheet ?? buildWaiterClosingSheet(
          store.orders,
          user.name,
          waiterDay.date,
          sessionAfter,
          store.salesRecords
        ),
        frozen: closedToday,
        hideMoney,
        onClose: () => setClosingBillOpen(false)
      }
    ) : null
  ] });
}
const EMPTY_POS_SEARCH$1 = {
  table: void 0,
  area: void 0,
  waiter: void 0,
  orderId: void 0,
  mode: void 0
};
function CashierDashboard() {
  const { user } = useAuth();
  const lang = useLang();
  const t = (en, am) => lang === "am" ? am : en;
  const store = useStore();
  const stockModule = useStockManagementModule();
  const { hidden: hideMoney, toggle: toggleHideMoney } = useHideMoney();
  const summary = reactExports.useMemo(
    () => buildDashboardTodaySlice(
      store.salesRecords,
      store.expenseRecords,
      store.payments,
      stockModule.closings
    ).summary,
    [stockModule.closings, store.expenseRecords, store.payments, store.salesRecords]
  );
  if (!user) return null;
  const money = (value) => formatDashboardMoney(value, hideMoney);
  const firstName = user.name.split(" ")[0] ?? user.name;
  const servicePeriodStart = resolveBranchDashboardPeriodStart(stockModule.closings);
  const openOrders = store.orders.filter(
    (order) => !isFinalOrderStatus(order.status) && isOpenBillInCurrentServicePeriod(order, { periodStart: servicePeriodStart })
  );
  const unpaidOrders = openOrders.filter((order) => order.paymentStatus !== "Paid");
  const pendingCashier = openOrders.filter((order) => order.status === "PENDING_CASHIER");
  const notifications = getNotificationsForUser(
    user,
    store.orders,
    stockModule.balances,
    stockModule.requests,
    stockModule.transfers,
    store.menuStations,
    store.menuItems,
    lang
  );
  const alertCount = notifications.filter((item) => item.tone === "ember").length;
  const quickLinks = [
    { to: "/app/orders", label: "Orders", labelAm: "ትዕዛዞች", icon: "ClipboardList", badge: openOrders.length || void 0 },
    { to: "/app/tables", label: "Tables", labelAm: "ጠረጴዛ", icon: "LayoutGrid" },
    { to: "/app/payments", label: "Payments", labelAm: "ክፍያ", icon: "Wallet" },
    { to: "/app/receipts", label: "Receipts", labelAm: "ደረሰኝ", icon: "Receipt" },
    { to: "/app/kds", label: "Stations", labelAm: "ጣቢያ", icon: "ChefHat" },
    {
      to: "/app/notifications",
      label: "Alerts",
      labelAm: "ማሳወቂያ",
      icon: "BellRing",
      badge: alertCount || void 0
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto min-w-0 max-w-3xl space-y-3 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold leading-tight tracking-normal", children: firstName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: user.branch })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MoneyVisibilityToggle,
        {
          hidden: hideMoney,
          onToggle: toggleHideMoney,
          t,
          className: "!w-auto shrink-0"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/app/pos",
        search: EMPTY_POS_SEARCH$1,
        className: "flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-ember px-4 text-base font-semibold text-ember-foreground shadow-[var(--shadow-glow)] transition active:scale-[0.99]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-5" }),
          t("Open POS", "POS ክፈት")
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Sales", "ሽያጭ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 break-words font-mono text-base font-semibold", children: money(summary.revenue) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/app/pos",
          search: EMPTY_POS_SEARCH$1,
          className: "rounded-2xl border border-border bg-card p-3 transition hover:bg-surface-2 active:scale-[0.99]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Unpaid", "ያልተከፈለ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-semibold leading-none", children: unpaidOrders.length })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/app/orders",
          className: "rounded-2xl border border-border bg-card p-3 transition hover:bg-surface-2 active:scale-[0.99]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Open", "ክፍት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-semibold leading-none", children: openOrders.length })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/app/pos",
          search: EMPTY_POS_SEARCH$1,
          className: "rounded-2xl border border-border bg-card p-3 transition hover:bg-surface-2 active:scale-[0.99]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Pending", "በመጠባበቅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-semibold leading-none", children: pendingCashier.length })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: quickLinks.map((link) => {
      const Icon = Icons[link.icon];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: link.to,
          className: "relative flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-2xl border border-border bg-card px-2 py-3 text-center transition active:scale-[0.98]",
          children: [
            link.badge ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-1.5 top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-ember px-1.5 text-[10px] font-semibold text-ember-foreground", children: link.badge }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium leading-tight", children: t(link.label, link.labelAm) })
          ]
        },
        link.to
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Unpaid bills", "ያልተከፈሉ ሂሳቦች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: unpaidOrders.length > 0 ? "gold" : "muted", children: unpaidOrders.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
        unpaidOrders.slice(0, 8).map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/app/pos",
            search: { ...EMPTY_POS_SEARCH$1, orderId: order.id },
            className: "flex items-center gap-3 px-3 py-3 transition hover:bg-surface-2 active:bg-accent",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2 font-display text-sm font-semibold", children: order.tableNumber }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-mono text-sm font-semibold", children: order.orderNo }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs text-muted-foreground", children: [
                  order.area,
                  order.waiter ? ` · ${order.waiter}` : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: money(order.total) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: order.status === "PENDING_CASHIER" ? "ember" : "muted", children: order.paymentStatus })
              ] })
            ]
          },
          order.id
        )),
        unpaidOrders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-8 text-center text-sm text-muted-foreground", children: t("No unpaid bills.", "ያልተከፈለ ሂሳብ የለም።") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Alerts", "ማሳወቂያዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/notifications", className: "text-xs font-medium text-ember", children: t("All", "ሁሉም") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
        notifications.slice(0, 4).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: item.href,
            className: "flex items-center gap-3 px-3 py-3 transition hover:bg-surface-2 active:bg-accent",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-9 shrink-0 place-items-center rounded-lg bg-ember/10 text-ember", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, { className: "size-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-semibold", children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs text-muted-foreground", children: [
                  item.orderNo,
                  item.tableNumber ? ` · ${item.area} ${item.tableNumber}` : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4 shrink-0 text-muted-foreground" })
            ]
          },
          item.id
        )),
        notifications.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-8 text-center text-sm text-muted-foreground", children: t("No alerts.", "ማሳወቂያ የለም።") })
      ] })
    ] })
  ] });
}
const EMPTY_POS_SEARCH = {
  table: void 0,
  area: void 0,
  waiter: void 0,
  orderId: void 0,
  mode: void 0
};
function useLazyVisible(rootMargin = "100px") {
  const ref = reactExports.useRef(null);
  const [visible, setVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, {
      rootMargin
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);
  return {
    ref,
    visible
  };
}
function LazySection({
  children,
  className
}) {
  const {
    ref,
    visible
  } = useLazyVisible();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className, children: visible ? children : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-28 rounded-xl bg-surface-2 animate-pulse" }) });
}
function groupSalesByStaff(records) {
  const rows = /* @__PURE__ */ new Map();
  records.forEach((record) => {
    const name = record.waiter.trim() || "Unassigned";
    const current = rows.get(name) ?? {
      name,
      revenue: 0,
      qty: 0
    };
    current.revenue += record.revenue;
    current.qty += record.qty;
    rows.set(name, current);
  });
  return Array.from(rows.values()).sort((a, b) => b.revenue - a.revenue);
}
function CashierHome() {
  const [isMobile, setIsMobile] = reactExports.useState(() => typeof window !== "undefined" ? window.matchMedia("(max-width: 1023px)").matches : true);
  reactExports.useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const onChange = () => setIsMobile(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return isMobile ? /* @__PURE__ */ jsxRuntimeExports.jsx(CashierDashboard, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(MainDashboard, {});
}
function Dashboard() {
  const {
    user
  } = useAuth();
  if (user && user.role === "Waiter") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(WaiterDashboard, {});
  }
  if (user && user.role === "Cashier") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CashierHome, {});
  }
  if (user && isOperationalDashboardRole(user.role)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(OperationsDashboard, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(MainDashboard, {});
}
function MainDashboard() {
  const {
    user
  } = useAuth();
  const lang = useLang();
  const t = (en, am) => lang === "am" ? am : en;
  const store = useStore();
  const stockModule = useStockManagementModule();
  const [dashTab, setDashTab] = reactExports.useState("all");
  const {
    hidden: hideMoney,
    toggle: toggleHideMoney
  } = useHideMoney();
  const money = (value) => formatDashboardMoney(value, hideMoney);
  if (!user) return null;
  const todaySlice = buildDashboardTodaySlice(store.salesRecords, store.expenseRecords, store.payments, stockModule.closings);
  const dailySales = todaySlice.sales;
  const dailySummary = todaySlice.summary;
  const todayOrders = store.orders.filter((order) => isOrderToday(order));
  const topItems = groupSalesByProduct(dailySales);
  const topStations = groupSalesByStation(dailySales);
  const topStaff = groupSalesByStaff(dailySales);
  const orderCount = todayOrders.length || dailySummary.receipts || 1;
  const averageOrderValue = dailySummary.revenue / orderCount;
  const firstName = user?.name.split(" ")[0] ?? t("there", "እዚህ");
  const activeOrders = store.orders.filter((order) => !isFinalOrderStatus(order.status));
  const showSales = dashTab === "all" || dashTab === "sales";
  const showStock = dashTab === "all" || dashTab === "stock";
  const showFloor = dashTab === "all" || dashTab === "floor";
  const tabs = [{
    id: "all",
    label: t("All", "ሁሉም"),
    icon: LayoutGrid
  }, {
    id: "sales",
    label: t("Sales", "ሽያጭ"),
    icon: TrendingUp
  }, {
    id: "stock",
    label: t("Stock", "ክምችት"),
    icon: Package
  }, {
    id: "floor",
    label: t("Floor", "ወለል"),
    icon: ClipboardList
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: `${t("Good evening", " እንደምን ዋሉ")}, ${firstName}`, action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full flex-col gap-2 sm:w-auto sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MoneyVisibilityToggle, { hidden: hideMoney, onToggle: toggleHideMoney, t }),
      user.role !== "Cashier" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/reports", className: "inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-surface-2 sm:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "size-4" }),
        t("Reports", "ሪፖርቶች")
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: EMPTY_POS_SEARCH, className: "inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-ember px-3 text-sm font-medium text-ember-foreground shadow-[var(--shadow-glow)] transition-transform active:scale-[0.98] sm:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        t("New Order", "አዲስ ትዕዛዝ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: tabs.map((tab) => {
      const Icon = tab.icon;
      const active = dashTab === tab.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setDashTab(tab.id), className: `inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-all ${active ? "border-ember bg-ember text-ember-foreground shadow-[var(--shadow-soft)]" : "border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-3.5" }),
        tab.label
      ] }, tab.id);
    }) }),
    showSales ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Today's Sales", "የዛሬ ሽያጭ"), value: money(dailySummary.revenue), tone: "ember", icon: "TrendingUp", to: user.role === "Cashier" ? "/app/payments" : "/app/reports" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Orders", "ትዕዛዞች"), value: String(todayOrders.length), tone: "teff", icon: "ShoppingBag", to: "/app/orders" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Profit", "ትርፍ"), value: money(dailySummary.profit), tone: "gold", icon: "BadgeDollarSign", to: user.role === "Cashier" ? "/app/payments" : "/app/reports" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("AOV", "አማካኝ የትዕዛዝ ዋጋ"), value: money(averageOrderValue), icon: "Receipt", to: "/app/payments" })
    ] }) : null,
    showStock ? /* @__PURE__ */ jsxRuntimeExports.jsx(LazySection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Inventory Value", "የክምችት ዋጋ"), value: money(stockModule.dashboard.totalInventoryValue), tone: "ember", icon: "Wallet", to: "/app/stock-management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Low Stock Items", "ዝቅተኛ ክምችት"), value: String(stockModule.dashboard.lowStockItems.length), tone: "gold", icon: "AlertTriangle", to: "/app/stock-management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Negative Stock", "አሉታዊ ክምችት"), value: String(stockModule.dashboard.negativeStockItems.length), tone: "destructive", icon: "CircleAlert", to: "/app/stock-management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Today's Purchases", "ዛሬ ግዢዎች"), value: money(stockModule.dashboard.todayPurchases), tone: "teff", icon: "PackagePlus", to: "/app/stock-management" })
    ] }) }) : null,
    showStock ? /* @__PURE__ */ jsxRuntimeExports.jsx(LazySection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 xl:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Low stock alerts", "ዝቅተኛ ክምችት ማስጠንቀቂያ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/stock-management", search: {
            workspace: "all"
          }, className: "shrink-0 text-[11px] font-medium text-ember hover:underline", children: t("Manage stock →", "ክምችት ያስተዳድሩ →") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          stockModule.dashboard.lowStockItems.slice(0, 6).map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/stock-management", search: {
            workspace: "all"
          }, className: "flex items-center justify-between gap-2 rounded-lg bg-surface-2 px-2.5 py-2 transition-all hover:bg-accent active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-medium text-sm", children: row.itemName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                row.location,
                " · ",
                row.category
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-sm font-semibold", children: [
                row.quantity,
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-normal text-muted-foreground", children: row.unit })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                t("Reorder", "ዳግም ትዕዛዝ"),
                ": ",
                row.reorderLevel
              ] })
            ] })
          ] }, `${row.itemId}-${row.location}`)),
          stockModule.dashboard.lowStockItems.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-16 place-items-center rounded-lg bg-surface-2 text-sm text-muted-foreground", children: t("No low stock.", "ዝቅተኛ ክምችት የለም።") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Top selling stock", "ምርጥ የሚሸጡ ክምችቶች") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: stockModule.dashboard.topSellingItems.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          stockModule.dashboard.topSellingItems.slice(0, 6).map((row, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/stock-management", search: {
            workspace: "all"
          }, className: "flex items-center gap-2 rounded-lg bg-surface-2 px-2.5 py-2 transition-all hover:bg-accent active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-6 shrink-0 place-items-center rounded-md bg-card text-[11px] font-semibold", children: index + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: row.itemName }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 font-mono text-sm font-semibold", children: row.quantity })
          ] }, row.itemName)),
          stockModule.dashboard.topSellingItems.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-16 place-items-center rounded-lg bg-surface-2 text-sm text-muted-foreground", children: t("No data.", "ውሂብ የለም።") })
        ] })
      ] })
    ] }) }) : null,
    showSales ? /* @__PURE__ */ jsxRuntimeExports.jsx(LazySection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RevenueChart, { t, hideMoney }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2.5 font-display text-base font-semibold", children: t("Quick actions", "ፈጣን እርምጃዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: EMPTY_POS_SEARCH, className: "flex items-center gap-2.5 rounded-lg bg-ember p-2.5 text-ember-foreground transition-all hover:opacity-90 active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-8 shrink-0 place-items-center rounded-md bg-white/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("New Order", "አዲስ ትዕዛዝ") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "flex items-center gap-2.5 rounded-lg bg-surface-2 p-2.5 transition-all hover:bg-accent active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-8 shrink-0 place-items-center rounded-md bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("Orders", "ትዕዛዞች") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/stock-management", search: {
            workspace: "all"
          }, className: "flex items-center gap-2.5 rounded-lg bg-surface-2 p-2.5 transition-all hover:bg-accent active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-8 shrink-0 place-items-center rounded-md bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "size-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("Stock", "ክምችት") })
          ] }),
          user.role !== "Cashier" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/reports", className: "flex items-center gap-2.5 rounded-lg bg-surface-2 p-2.5 transition-all hover:bg-accent active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-8 shrink-0 place-items-center rounded-md bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "size-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("Reports", "ሪፖርቶች") })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/payments", className: "flex items-center gap-2.5 rounded-lg bg-surface-2 p-2.5 transition-all hover:bg-accent active:scale-[0.99] sm:col-span-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-8 shrink-0 place-items-center rounded-md bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "size-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("Payments", "ክፍያዎች") })
          ] })
        ] })
      ] })
    ] }) }) : null,
    showSales ? /* @__PURE__ */ jsxRuntimeExports.jsx(LazySection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 border-ember/20 bg-gradient-to-br from-ember/5 via-card to-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Top sold stations", "ምርጥ የተሸጡ ጣቢያዎች") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "ember", children: topStations.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: topStations.slice(0, 5).map((station, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 rounded-lg bg-surface-2 px-2 py-1.5 transition-colors hover:bg-accent sm:bg-transparent sm:hover:bg-surface-2 sm:p-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-6 shrink-0 place-items-center rounded-md bg-card text-[11px] font-semibold sm:bg-surface-2", children: index + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: station.key }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
              station.qty,
              " ",
              t("items sold", "እቃዎች ተሸጡ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right font-mono text-sm", children: money(station.revenue) })
        ] }, station.key)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 border-teff/20 bg-gradient-to-br from-teff/5 via-card to-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Top sold menu items", "ምርጥ የተሸጡ ምናሌ እቃዎች") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: topItems.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: topItems.slice(0, 5).map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 rounded-lg bg-surface-2 px-2 py-1.5 transition-colors hover:bg-accent sm:bg-transparent sm:hover:bg-surface-2 sm:p-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-6 shrink-0 place-items-center rounded-md bg-card text-[11px] font-semibold sm:bg-surface-2", children: index + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: item.productName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
              item.station,
              " · ",
              item.qty,
              " ",
              t("sold", "ተሸጠ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right font-mono text-sm", children: money(item.revenue) })
        ] }, `dashboard-top-item-${item.productId ?? item.productName}`)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 border-gold/20 bg-gradient-to-br from-gold/5 via-card to-card md:col-span-2 xl:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Top sales staff", "ምርጥ የሽያጭ ሰራተኞች") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: topStaff.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: topStaff.slice(0, 5).map((staff, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 rounded-lg bg-surface-2 px-2 py-1.5 transition-colors hover:bg-accent sm:bg-transparent sm:hover:bg-surface-2 sm:p-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-6 shrink-0 place-items-center rounded-md bg-card text-[11px] font-semibold sm:bg-surface-2", children: index + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: staff.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
              staff.qty,
              " ",
              t("items sold", "እቃዎች ተሸጡ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right font-mono text-sm", children: money(staff.revenue) })
        ] }, staff.name)) })
      ] })
    ] }) }) : null,
    showFloor ? /* @__PURE__ */ jsxRuntimeExports.jsx(LazySection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-baseline justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Active orders", "ንቁ ትዕዛዞች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "shrink-0 text-[11px] font-medium text-ember hover:underline", children: [
            t("View all →", "ሁሉንም ይመልከቱ →"),
            " (",
            activeOrders.length,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          activeOrders.slice(0, 5).map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "block min-w-0 rounded-lg bg-surface-2 px-2.5 py-2 transition-all hover:bg-accent active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-col justify-between gap-1.5 sm:flex-row sm:items-center sm:gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: order.source === "Room" ? "gold" : order.source === "QR" ? "ember" : "teff", children: order.source === "Room" && lang === "am" ? "ክፍል" : order.source }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-mono text-sm font-semibold", children: order.ref })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center justify-between gap-3 text-[11px] sm:justify-end", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-muted-foreground", children: [
                  order.openedMin,
                  "m"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: money(order.total) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 overflow-hidden text-[11px] text-muted-foreground [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] sm:[-webkit-line-clamp:1]", children: order.items.map((item) => `${item.qty}x ${orderLineName(item, store.menuItems, lang)}`).join(" - ") })
          ] }, order.id)),
          activeOrders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-16 place-items-center rounded-lg bg-surface-2 text-sm text-muted-foreground", children: t("No orders.", "ትዕዛዞች የሉም።") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2.5 font-display text-base font-semibold", children: t("Branches", "ቅርንጫፎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1", children: BRANCHES.map((branch) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center justify-between gap-2 rounded-lg bg-surface-2 px-2.5 py-2 transition-colors hover:bg-accent lg:bg-transparent lg:hover:bg-surface-2 lg:px-2 lg:py-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: branch.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-[11px] text-muted-foreground", children: [
              branch.city,
              " - ",
              branch.outlets,
              " ",
              t("outlets", "መሸጫ ቦታዎች")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right font-mono text-sm", children: money(branch.sales) })
        ] }, branch.id)) })
      ] })
    ] }) }) : null
  ] });
}
const CHART_EMBER = "#b84a2a";
const CHART_GOLD = "#c49a2a";
const CHART_TEFF = "#3a7a52";
const CHART_MUTED = "#c8b89a";
function RevenueChart({
  t,
  hideMoney
}) {
  const store = useStore();
  const money = (value) => formatDashboardMoney(value, hideMoney);
  const availableDates = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    store.salesRecords.forEach((r) => set.add(r.date));
    store.expenseRecords.forEach((r) => set.add(r.date));
    store.payments.forEach((p) => {
      const d = paymentDateKey(p);
      if (d) set.add(d);
    });
    return [...set].sort().reverse();
  }, [store.salesRecords, store.expenseRecords, store.payments]);
  const today = dateKey();
  const [selectedDate, setSelectedDate] = reactExports.useState(today);
  const date = selectedDate || today;
  const timelineDates = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set([today, ...availableDates]);
    return [...set].sort().reverse();
  }, [availableDates, today]);
  const dateIndex = timelineDates.indexOf(date);
  const canGoOlder = dateIndex >= 0 && dateIndex < timelineDates.length - 1;
  const canGoNewer = dateIndex > 0;
  function stepDate(dir) {
    const next = timelineDates[dateIndex + dir];
    if (next) setSelectedDate(next);
  }
  const stockModule = useStockManagementModule();
  const periodStart = date === today ? resolveBranchDashboardPeriodStart(stockModule.closings, today) : null;
  const sales = filterSalesAfterDashboardPeriod(filterSalesByDate(store.salesRecords, date), periodStart);
  const expenses = filterExpensesByDate(store.expenseRecords, date);
  const payments = filterPaymentsAfterDashboardPeriod(filterPaymentsByDate(store.payments, date), periodStart);
  const summary = summarizeSalesWithPayments(sales, expenses, payments);
  const revenueKey = t("Revenue", "ገቢ");
  const hourlyData = reactExports.useMemo(() => {
    const salesHours = groupSalesByHour(sales);
    const paymentHours = groupPaymentsByHour(payments);
    const source = salesHours.length > 0 ? salesHours : paymentHours;
    return source.map((row) => ({
      hour: row.h,
      [revenueKey]: Math.round(row.sales)
    }));
  }, [sales, payments, revenueKey]);
  const summaryBars = [{
    label: t("Revenue", "ገቢ"),
    value: Math.round(summary.revenue),
    fill: CHART_EMBER
  }, {
    label: t("Expenses", "ወጪ"),
    value: Math.round(summary.totalExpense),
    fill: CHART_GOLD
  }, {
    label: t("Profit", "ትርፍ"),
    value: Math.round(summary.profit),
    fill: CHART_TEFF
  }];
  const isToday = date === today;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Revenue overview", "የገቢ አጠቃላይ እይታ") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        isToday && /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "teff", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 rounded-full bg-teff animate-pulse" }),
          t("Live", "ቀጥታ")
        ] }),
        !isToday && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSelectedDate(today), className: "h-8 px-2.5 rounded-lg border border-border bg-card text-xs font-medium hover:bg-surface-2 transition-colors", children: t("Today", "ዛሬ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center rounded-lg border border-border bg-card overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => stepDate(1), disabled: !canGoOlder, className: "h-8 w-8 grid place-items-center text-muted-foreground hover:bg-surface-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors border-r border-border", "aria-label": t("Previous day", "የቀደመው ቀን"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: date, max: today, onChange: (e) => e.target.value && setSelectedDate(e.target.value), className: "h-8 px-2 text-xs bg-transparent focus:outline-none cursor-pointer w-[7.5rem]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => stepDate(-1), disabled: !canGoNewer, className: "h-8 w-8 grid place-items-center text-muted-foreground hover:bg-surface-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors border-l border-border", "aria-label": t("Next day", "የሚቀጥለው ቀን"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-3.5" }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-28 sm:h-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: summaryBars, barCategoryGap: "30%", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false, stroke: CHART_MUTED, strokeOpacity: 0.3 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "label", tick: {
        fontSize: 11,
        fill: CHART_MUTED
      }, axisLine: false, tickLine: false }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { hide: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { cursor: {
        fill: CHART_MUTED,
        fillOpacity: 0.12
      }, formatter: (value) => [money(value), ""], contentStyle: {
        fontSize: 12,
        borderRadius: 8,
        border: "1px solid #e5d9cc",
        background: "#fff"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "value", radius: [6, 6, 0, 0], children: summaryBars.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: entry.fill }, entry.label)) })
    ] }) }) }),
    hourlyData.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24 mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: hourlyData, barCategoryGap: "20%", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false, stroke: CHART_MUTED, strokeOpacity: 0.25 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "hour", tick: {
        fontSize: 10,
        fill: CHART_MUTED
      }, axisLine: false, tickLine: false }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { hide: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { cursor: {
        fill: CHART_MUTED,
        fillOpacity: 0.12
      }, formatter: (value) => [money(value), revenueKey], contentStyle: {
        fontSize: 12,
        borderRadius: 8,
        border: "1px solid #e5d9cc",
        background: "#fff"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: revenueKey, fill: CHART_EMBER, radius: [4, 4, 0, 0] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 grid grid-cols-3 gap-1.5 border-t border-border pt-3 sm:gap-2", children: summaryBars.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "rounded-lg bg-surface-2 px-2 py-2 text-left transition-all hover:bg-accent active:scale-[0.98] sm:px-3", title: row.label, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-2 shrink-0 rounded-full", style: {
          background: row.fill
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[10px] text-muted-foreground sm:text-[11px]", children: row.label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs font-semibold sm:text-sm", children: money(row.value) })
    ] }, row.label)) })
  ] });
}
function OperationsDashboard() {
  const {
    user
  } = useAuth();
  const lang = useLang();
  const t = (en, am) => lang === "am" ? am : en;
  const store = useStore();
  const {
    hidden: hideMoney,
    toggle: toggleHideMoney
  } = useHideMoney();
  const stockModule = useStockManagementModule();
  const {
    records: waiterClosings,
    setRecords: setWaiterClosings
  } = useModuleRecords(WAITER_CLOSINGS_MODULE_KEY, EMPTY_MODULE_RECORDS);
  const [closingNote, setClosingNote] = reactExports.useState("");
  const [closingBusy, setClosingBusy] = reactExports.useState(false);
  const waiterDay = reactExports.useMemo(() => {
    if (!user || user.role !== "Waiter") return null;
    return summarizeWaiterDay(store.orders, store.salesRecords, user.name);
  }, [store.orders, store.salesRecords, user]);
  const todayClosing = reactExports.useMemo(() => {
    if (!user || user.role !== "Waiter") return null;
    return todayWaiterClosing(waiterClosings, user.name);
  }, [user, waiterClosings]);
  if (!user) return null;
  const money = (value) => formatDashboardMoney(value, hideMoney);
  const notifications = getNotificationsForUser(user, store.orders, stockModule.balances, stockModule.requests, stockModule.transfers, store.menuStations, store.menuItems, lang);
  const stations = stationsForRole(user.role, store.menuStations);
  const isWaiter = user.role === "Waiter";
  const closedToday = isWaiter ? hasWaiterClosedToday(waiterClosings, user.name) : false;
  function submitWaiterClosing() {
    if (!user || !waiterDay) return;
    const blockers = waiterClosingBlockers(store.orders, user.name);
    if (blockers.length > 0) {
      showError(t("Transfer or settle open bills before closing.", "ከመዝጋት በፊት ክፍት ሂሳቦችን ያስተላልፉ ወይም ይክፈሉ።"));
      return;
    }
    if (closedToday) {
      showError(t("Already closed for today.", "ለዛሬ አስቀድሞ ተዘግቷል።"));
      return;
    }
    setClosingBusy(true);
    try {
      const record = buildWaiterClosingRecord(waiterDay, closingNote);
      setWaiterClosings((prev) => {
        const without = prev.filter((row) => row.id !== record.id);
        return [record, ...without];
      });
      setClosingNote("");
      showSuccess(t("Daily closing saved.", "ዕለታዊ መዝጊያ ተቀምጧል።"));
    } finally {
      setClosingBusy(false);
    }
  }
  const isWarehouseInventoryRole = ["Storekeeper", "Inventory Staff", "Procurement Officer", "Store Manager", "Inventory Administrator"].includes(user.role);
  const isProductionLocationRole = ["Kitchen Staff", "Bartender", "Bar Staff", "Coffee House Staff", "Butcher House Staff", "Butcher Staff", "Chef"].includes(user.role);
  const assignedLocations = resolveUserAssignedLocations(user);
  const scopedStockValue = assignedLocations.length > 0 ? stockModule.balances.filter((row) => assignedLocations.includes(row.location)).reduce((sum, row) => sum + row.inventoryValue, 0) : stockModule.dashboard.totalInventoryValue;
  const stockValueLabel = assignedLocations.includes("VIP Bar") ? t("VIP Bar stock value", "የVIP ባር ክምችት ዋጋ") : assignedLocations.includes("Main Bar") ? t("Main Bar stock value", "የሜይን ባር ክምችት ዋጋ") : user.role === "Bartender" ? t("VIP Bar stock value", "የVIP ባር ክምችት ዋጋ") : user.role === "Bar Staff" ? t("Main Bar stock value", "የሜይን ባር ክምችት ዋጋ") : t("My stock value", "የእኔ ክምችት ዋጋ");
  const newAlerts = notifications.filter((item) => item.tone === "ember").length;
  const myOpenOrders = store.orders.filter((order) => !isFinalOrderStatus(order.status) && (assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)));
  const openStockRequests = notifications.filter((item) => item.kind === "stock-request").length;
  const openStockTransfers = notifications.filter((item) => item.kind === "stock-transfer").length;
  const scopedBalances = assignedLocations.length > 0 ? stockModule.balances.filter((row) => assignedLocations.includes(row.location)) : stockModule.balances;
  const scopedLowStock = scopedBalances.filter((row) => (row.availableQuantity ?? row.quantity) <= row.reorderLevel).length;
  const barScope = barScopeFromUser(user);
  const stationOrders = store.orders.filter((order) => !isFinalOrderStatus(order.status) && order.status !== "PENDING_CASHIER" && orderMatchesBarScope(order, barScope) && order.stationTickets.some((ticket) => stations.includes(ticket.station) && ticket.status !== "READY" && ticket.status !== "CANCELLED" && ticket.status !== "UNAVAILABLE" && orderMatchesBarScope(order, barScope, ticket.station)));
  const today = dateKey();
  const departmentLocations = assignedLocations.length > 0 ? assignedLocations : stations.map((station) => {
    const key = station.toLowerCase();
    if (key.includes("vip")) return "VIP Bar";
    if (key.includes("butcher")) return "Butcher";
    if (key.includes("coffee")) return "Coffee House";
    if (key.includes("kitchen")) return "Kitchen";
    if (key.includes("bar")) return "Main Bar";
    return null;
  }).filter((loc) => Boolean(loc));
  const periodStart = resolveBranchDashboardPeriodStart(stockModule.closings, today);
  const departmentSalesToday = filterSalesAfterDashboardPeriod(filterSalesForOperationalLocations(store.salesRecords, departmentLocations, today), periodStart);
  const departmentSalesSummary = summarizeSales(departmentSalesToday);
  const departmentTopItems = groupSalesByProduct(departmentSalesToday).slice(0, 6);
  const departmentPosDeductionsToday = stockModule.ledger.filter((entry) => entry.date === today && departmentLocations.includes(String(entry.location)) && (entry.type === "POS_CONSUMPTION" || entry.type === "RECIPE_CONSUMPTION") && (!periodStart || (entry.transactionAt || `${entry.date}T00:00:00.000Z`) > periodStart)).reduce((sum, entry) => sum + entry.quantity, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: `${t("Good evening", "እንኳን ደህና ዋሉ")}, ${user.name.split(" ")[0]}`, action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full flex-col gap-2 sm:w-auto sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MoneyVisibilityToggle, { hidden: hideMoney, onToggle: toggleHideMoney, t }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/notifications", className: "inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-ember px-3 text-sm font-medium text-ember-foreground shadow-[var(--shadow-glow)] sm:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, { className: "size-4" }),
        t("Notifications", "ማሳወቂያዎች")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("New alerts", "አዲስ ማሳወቂያዎች"), value: String(newAlerts), tone: "ember", icon: "BellRing", to: "/app/notifications" }),
      isWaiter && waiterDay ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("My sales today", "የዛሬ ሽያጬ"), value: money(waiterDay.collectedSales), tone: "ember", icon: "Wallet", to: "/app/pos", search: EMPTY_POS_SEARCH }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Orders today", "የዛሬ ትዕዛዞች"), value: String(waiterDay.ordersCreated), tone: "teff", icon: "ClipboardList", to: "/app/orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Open bills", "ክፍት ሂሳቦች"), value: `${waiterDay.openBills} · ${money(waiterDay.openBillValue)}`, tone: "gold", icon: "Receipt", to: "/app/pos", search: EMPTY_POS_SEARCH }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Daily closing", "ዕለታዊ መዝጊያ"), value: closedToday ? t("Done", "ተጠናቋል") : t("Open", "ክፍት"), tone: closedToday ? "teff" : "muted", icon: "Lock" })
      ] }) : isWarehouseInventoryRole ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: stockValueLabel, value: money(scopedStockValue), tone: "ember", icon: "Wallet", to: "/app/stock-management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Low stock", "ዝቅተኛ ክምችት"), value: String(scopedLowStock), tone: "gold", icon: "AlertTriangle", to: "/app/stock-management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Open requests", "ክፍት ጥያቄዎች"), value: String(openStockRequests), tone: "teff", icon: "ClipboardList", to: "/app/stock-management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Open transfers", "ክፍት ዝውውሮች"), value: String(openStockTransfers), icon: "ArrowRightLeft", to: "/app/stock-management" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: isProductionLocationRole ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Total sales", "ጠቅላላ ሽያጭ"), value: money(departmentSalesSummary.revenue), tone: "ember", icon: "TrendingUp", to: "/app/stock-management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Items sold today", "ዛሬ የተሸጡ ዕቃዎች"), value: String(departmentSalesSummary.qty), tone: "teff", icon: "ShoppingBag", to: "/app/stock-management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Stock deducted", "የተቀነሰ ክምችት"), value: String(departmentPosDeductionsToday), tone: "gold", icon: "MinusCircle", to: "/app/stock-management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: stockValueLabel, value: money(scopedStockValue), icon: "Wallet", to: "/app/stock-management" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Station tickets", "የጣቢያ ቲኬቶች"), value: String(stationOrders.length), tone: "gold", icon: "ChefHat", to: "/app/kds" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Unpaid", "ያልተከፈለ"), value: String(store.orders.filter((order) => !isFinalOrderStatus(order.status) && order.paymentStatus !== "Paid").length), tone: "teff", icon: "Wallet", to: "/app/pos", search: EMPTY_POS_SEARCH }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Orders", "ትዕዛዞች"), value: String(store.orders.filter((order) => !isFinalOrderStatus(order.status)).length), icon: "ClipboardList", to: "/app/orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: stockValueLabel, value: money(scopedStockValue), tone: "ember", icon: "Wallet", to: "/app/stock-management" })
      ] }) })
    ] }),
    isProductionLocationRole ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 !p-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Today's sales", "የዛሬ ሽያጭ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: money(departmentSalesSummary.revenue) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
          departmentTopItems.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-medium text-sm", children: row.productName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                row.station,
                " · ",
                row.qty,
                " ",
                t("sold", "ተሽጧል")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 font-mono text-sm", children: money(row.revenue) })
          ] }, row.productId ?? row.productName)),
          departmentTopItems.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 text-center text-sm text-muted-foreground", children: t("No sales.", "ሽያጭ የለም።") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-baseline justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Station tickets", "የጣቢያ ቲኬቶች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/kds", className: "shrink-0 text-[11px] font-medium text-ember hover:underline", children: t("Open KDS →", "KDS ክፈት →") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Open tickets", "ክፍት ቲኬቶች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-semibold", children: stationOrders.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Low stock", "ዝቅተኛ ክምችት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-semibold", children: scopedLowStock })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Stock deducted", "የተቀነሰ ክምችት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-semibold", children: departmentPosDeductionsToday })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Sold today", "ዛሬ የተሸጠ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-semibold", children: departmentSalesSummary.qty })
          ] })
        ] })
      ] })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 !p-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("My notifications", "የእኔ ማሳወቂያዎች") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: notifications.length > 0 ? "ember" : "teff", children: [
            notifications.length,
            " ",
            t("active", "ንቁ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
          notifications.slice(0, 6).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: item.href, className: "flex flex-col gap-2 p-3 transition-colors hover:bg-surface-2 sm:flex-row sm:items-center sm:justify-between active:bg-accent", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: item.tone, children: item.orderNo })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 truncate text-xs text-muted-foreground", children: item.detail }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 text-[11px] text-muted-foreground", children: [
                item.area,
                " ",
                item.tableNumber,
                " - ",
                t("Waiter", "አስተናጋጅ"),
                ": ",
                item.waiter,
                " - ",
                t("Time", "ሰዓት"),
                ": ",
                item.time
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-3.5" }),
              " ",
              t("Open", "ክፈት")
            ] })
          ] }, item.id)),
          notifications.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 text-center text-sm text-muted-foreground", children: t("No notifications.", "ማሳወቂያ የለም።") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2.5 font-display text-base font-semibold", children: t("Quick actions", "ፈጣን እርምጃዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-1.5 sm:grid-cols-3 lg:grid-cols-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/notifications", className: "inline-flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium transition-all hover:bg-surface-2 active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, { className: "size-3.5" }),
            " ",
            t("Notifications", "ማሳወቂያዎች")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: isWaiter ? "/app/pos" : "/app/stock-management", search: isWaiter ? EMPTY_POS_SEARCH : {
            workspace: "all"
          }, className: "inline-flex h-9 w-full items-center gap-2 rounded-lg bg-ember px-3 text-sm font-medium text-ember-foreground transition-all active:scale-[0.99]", children: [
            isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "size-3.5" }),
            isWaiter ? t("Create order", "ትዕዛዝ ፍጠር") : t("Stock workspace", "የክምችት ቦታ")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: isWarehouseInventoryRole ? "/app/suppliers" : "/app/orders", className: "inline-flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium transition-all hover:bg-surface-2 active:scale-[0.99]", children: isWarehouseInventoryRole ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "size-3.5" }),
            " ",
            t("Suppliers", "አቅራቢዎች")
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-3.5" }),
            " ",
            t("Orders", "ትዕዛዞች")
          ] }) }),
          isProductionLocationRole ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/stock-management", search: {
            workspace: "all"
          }, className: "inline-flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium transition-all hover:bg-surface-2 active:scale-[0.99]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "size-3.5" }),
            " ",
            t("Stock", "ክምችት")
          ] }) : null
        ] })
      ] })
    ] }),
    isWaiter && waiterDay ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("My sales today", "የዛሬ ሽያጬ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "ember", children: waiterDay.collectedReceipts })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MoneyVisibilityToggle, { hidden: hideMoney, onToggle: toggleHideMoney, t, className: "!w-auto" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2/50 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Collected", "የተሰበሰበ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-base font-semibold", children: money(waiterDay.collectedSales) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2/50 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Gross ordered", "ጠቅላላ ትዕዛዝ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-base font-semibold", children: money(waiterDay.grossSales) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2/50 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Items sold", "የተሸጡ እቃዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-base font-semibold", children: waiterDay.itemsSold })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2/50 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Voids / returns", "ሰርዞች / መልሶች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-base font-semibold", children: money(waiterDay.voidsReturns) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-baseline justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("Daily closing", "ዕለታዊ መዝጊያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: closedToday ? "teff" : "gold", children: closedToday ? t("Closed", "ተዘግቷል") : t("Pending", "እየጠበቀ") })
        ] }),
        closedToday && todayClosing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Closed at", "የተዘጋበት ሰዓት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: new Date(todayClosing.closedAt).toLocaleTimeString() })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Collected sales", "የተሰበሰበ ሽያጭ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: money(todayClosing.collectedSales) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Orders", "ትዕዛዞች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: todayClosing.ordersCreated })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: waiterDay.openBills > 0 ? t(`${waiterDay.openBills} open bill(s) must be transferred or paid first.`, `${waiterDay.openBills} ክፍት ሂሳብ(ዎች) መጀመሪያ መተላለፍ ወይም መከፈል አለባቸው።`) : t("Confirm your day totals and close your shift.", "የቀንዎን ድምር አረጋግጠው ሺፍትዎን ይዝጉ።") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: closingNote, onChange: (event) => setClosingNote(event.target.value), placeholder: t("Optional note", "አማራጭ ማስታወሻ"), className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: EMPTY_POS_SEARCH, className: "inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium hover:bg-surface-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "size-3.5" }),
              t("Transfer bills", "ሂሳቦችን አስተላልፍ")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: submitWaiterClosing, disabled: closingBusy || waiterDay.openBills > 0, className: "inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-ember px-3 text-sm font-semibold text-ember-foreground disabled:opacity-40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5" }),
              t("Close my day", "ቀኔን ዝጋ")
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2.5 flex items-baseline justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: t("My open bills", "የእኔ ክፍት ሂሳቦች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: myOpenOrders.length > 0 ? "gold" : "muted", children: myOpenOrders.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          myOpenOrders.slice(0, 6).map((order) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/pos", search: {
            ...EMPTY_POS_SEARCH,
            orderId: order.id
          }, className: "block rounded-lg border border-border bg-surface-2/60 p-3 hover:bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-mono text-sm font-semibold", children: order.orderNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                order.area,
                " ",
                order.tableNumber,
                " · ",
                money(order.total)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: order.paymentStatus })
          ] }) }, order.id)),
          myOpenOrders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-16 place-items-center rounded-lg bg-surface-2 text-sm text-muted-foreground", children: t("No open bills.", "ክፍት ሂሳብ የለም።") })
        ] })
      ] })
    ] }) : null
  ] });
}
export {
  Dashboard as component
};
