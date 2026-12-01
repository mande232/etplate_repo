import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { R as ReceiptDialog } from "./order-bill-dialogs-Cbza_2jT.mjs";
import { c as useStore, u as useAuth, ae as useT, c0 as stillOccupiesTable, bH as waiterCanAccessAssignedTable, K as assignedWaiterMatches, P as PageHeader, aj as RealtimeBadge, N as Stat, e3 as isOrderCompleted, ar as SEATING_AREAS, a as useLang, bI as canAddItemsToOrder, b8 as canGenerateReceipt, e4 as canCloseOrderToClearTable, Q as Chip, a3 as orderLineName, X as formatETB, V as showError, W as showSuccess, e5 as canonicalWaiterName, bG as hasLiveBillBlockingSeat } from "./router-Dl6hUJaj.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import { bi as CalendarClock, bj as QrCode, k as Plus, e as ClipboardList, aH as UserCheck, ah as UserPlus, bk as Table2, U as UtensilsCrossed, a8 as Receipt, ak as CircleCheck, aI as Wallet, T as Trash2, X } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "./server-CmLFZvB9.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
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
const STATUSES = ["Available", "Occupied", "Reserved", "Bill", "Cleaning"];
const UNASSIGNED_WAITER = "Unassigned";
function namesMatch(left, right) {
  return (left ?? "").trim().toLowerCase() === (right ?? "").trim().toLowerCase();
}
const EMPTY_POS_SEARCH = {
  table: void 0,
  area: void 0,
  waiter: void 0,
  orderId: void 0,
  mode: void 0
};
function tableCreatePosSearch(table) {
  const waiter = table.server?.trim() || table.activeOrder?.waiter?.trim() || table.activeOrder?.orderedByWaiter?.trim() || void 0;
  return {
    table: table.label,
    area: table.area,
    mode: "create",
    orderId: void 0,
    waiter
  };
}
function tableAddPosSearch(order) {
  return {
    table: order.tableNumber,
    area: order.area,
    mode: "add",
    orderId: order.id,
    waiter: order.waiter?.trim() || void 0
  };
}
function tableOpenPosSearch(order) {
  return {
    table: order.tableNumber,
    area: order.area,
    mode: void 0,
    orderId: order.id,
    waiter: order.waiter?.trim() || void 0
  };
}
const STATUS_TONE = {
  Available: "teff",
  Seated: "ember",
  "Waiting cashier": "gold",
  "Order sent": "ember",
  "Partly ready": "gold",
  "Ready to serve": "teff",
  "Bill printed": "gold",
  Paid: "teff",
  Reserved: "muted",
  Cleaning: "muted"
};
function tableStatusLabel(status, t) {
  switch (status) {
    case "Available":
      return t("Available", "??");
    case "Occupied":
      return t("Occupied", "????");
    case "Reserved":
      return t("Reserved", "????");
    case "Bill":
      return t("Bill", "??? ?????");
    case "Cleaning":
      return t("Cleaning", "???");
    case "Seated":
      return t("Seated", "?????");
    case "Waiting cashier":
      return t("Waiting cashier", "???? ?????");
    case "Order sent":
      return t("Order sent", "???? ????");
    case "Partly ready":
      return t("Partly ready", "???? ???");
    case "Ready to serve":
      return t("Ready to serve", "????? ???");
    case "Bill printed":
      return t("Bill printed", "ሂሳብ ታትሟል");
    case "Paid":
      return t("Paid — clear table", "ተከፍሏል — ጠረጴዛ አፅዳ");
    default:
      return status;
  }
}
function orderStatusLabel(status, t) {
  if (status === "PENDING_CASHIER") return t("Waiting cashier", "???? ?????");
  if (status === "NEW") return t("New", "???");
  if (status === "PARTIALLY READY") return t("Partially ready", "???? ???");
  if (status === "READY TO SERVE") return t("Ready to serve", "????? ???");
  if (status === "RECEIPT_GENERATED") return t("Receipt generated", "???? ?????");
  if (status === "CLOSED") return t("Closed", "ተዘግቷል");
  if (status === "CANCELLED") return t("Cancelled", "ተሰርዟል");
  if (status === "RETURNED") return t("Returned", "ተመልሷል");
  return status;
}
function TablesPage() {
  const store = useStore();
  const {
    user,
    users
  } = useAuth();
  const t = useT();
  const [area, setArea] = reactExports.useState("All");
  const [selected, setSelected] = reactExports.useState(null);
  const [showWalkIn, setShowWalkIn] = reactExports.useState(false);
  const [showAddTable, setShowAddTable] = reactExports.useState(false);
  const isWaiter = user?.role === "Waiter";
  const waiterName = user?.name?.trim() ?? "";
  const canManageTables = user?.role === "Cashier" || user?.role === "Branch Manager" || user?.role === "Administrator" || user?.role === "Supervisor";
  const canManageBills = canManageTables;
  const [waiterFilter, setWaiterFilter] = reactExports.useState("All");
  const [showAssignTables, setShowAssignTables] = reactExports.useState(false);
  const [receiptView, setReceiptView] = reactExports.useState(null);
  const areaFilters = reactExports.useMemo(() => store.tableAreas.length > 1 ? store.tableAreas : ["All"], [store.tableAreas]);
  const waiters = reactExports.useMemo(() => users.filter((systemUser) => systemUser.role === "Waiter").map((systemUser) => ({
    id: systemUser.id,
    name: systemUser.name,
    email: systemUser.email
  })).sort((a, b) => a.name.localeCompare(b.name)), [users]);
  const floorOccupancyOrders = reactExports.useMemo(() => store.orders.filter((order) => stillOccupiesTable(order)), [store.orders]);
  const occupyingBySeat = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const order of floorOccupancyOrders) {
      const key = `${order.area.trim().toLowerCase()}::${order.tableNumber.trim().toLowerCase()}`;
      const list = map.get(key);
      if (list) list.push(order);
      else map.set(key, [order]);
    }
    return map;
  }, [floorOccupancyOrders]);
  const tableViews = reactExports.useMemo(() => buildTableViews(store.tables, floorOccupancyOrders), [store.tables, floorOccupancyOrders]);
  const filtered = reactExports.useMemo(() => {
    let rows = area === "All" ? tableViews : tableViews.filter((table) => table.area === area);
    if (isWaiter && user) {
      const account = waiters.find((waiter) => waiter.id === user.id) ?? {
        name: user.name,
        email: user.email
      };
      const identity = {
        name: user.name,
        email: user.email ?? account.email
      };
      rows = rows.filter((table) => waiterCanAccessAssignedTable(identity, table, floorOccupancyOrders));
    } else if (waiterFilter !== "All") {
      if (waiterFilter === UNASSIGNED_WAITER) {
        rows = rows.filter((table) => !(table.activeOrder?.waiter || table.server));
      } else {
        const selectedWaiter = waiters.find((waiter) => waiter.name === waiterFilter);
        rows = rows.filter((table) => assignedWaiterMatches(table.server, selectedWaiter ?? waiterFilter) || assignedWaiterMatches(table.activeOrder?.waiter, selectedWaiter ?? waiterFilter));
      }
    }
    return rows;
  }, [area, floorOccupancyOrders, tableViews, waiterFilter, isWaiter, user, waiters]);
  const displayCounts = reactExports.useMemo(() => {
    const source = isWaiter ? filtered : tableViews;
    return {
      available: source.filter((table) => table.displayStatus === "Available").length,
      seated: source.filter((table) => table.displayStatus === "Seated" || table.displayStatus === "Waiting cashier" || table.displayStatus === "Order sent" || table.displayStatus === "Partly ready" || table.displayStatus === "Ready to serve").length,
      bill: source.filter((table) => table.displayStatus === "Bill printed" || table.displayStatus === "Paid").length,
      cleaning: source.filter((table) => table.displayStatus === "Cleaning").length
    };
  }, [filtered, isWaiter, tableViews]);
  reactExports.useEffect(() => {
    if (!areaFilters.includes(area)) setArea("All");
  }, [area, areaFilters]);
  reactExports.useEffect(() => {
    setSelected((current) => {
      if (!current) return null;
      return tableViews.find((row) => row.id === current.id) ?? null;
    });
  }, [tableViews]);
  function closeTableModal() {
    setSelected(null);
  }
  function generateOrShowReceipt(order) {
    if (order.receipt) {
      setReceiptView({
        order,
        receipt: order.receipt
      });
      return;
    }
    if (!canGenerateReceipt(order)) {
      showError(t("Order is not ready for a customer receipt yet.", "ትዕዛዙ ለደንበኛ ደረሰኝ ገና ዝግጁ አይደለም።"));
      return;
    }
    const generated = store.generateReceipt(order.id, {
      generatedBy: user?.name ?? t("Waiter", "አስተናጋጅ")
    });
    if (!generated) {
      showError(t("Could not generate receipt.", "ደረሰኝ መፍጠር አልተቻለም።"));
      return;
    }
    const nextOrder = {
      ...order,
      status: "RECEIPT_GENERATED",
      paymentStatus: "Unpaid",
      receipt: generated,
      receiptNumber: generated.receiptNumber,
      receiptGeneratedAt: generated.generatedAt,
      receiptGeneratedBy: generated.generatedBy,
      lockedForEditing: true,
      total: generated.grandTotal
    };
    setReceiptView({
      order: nextOrder,
      receipt: generated
    });
    showSuccess(t("Customer receipt ready.", "የደንበኛ ደረሰኝ ዝግጁ ነው።"));
  }
  const counts = displayCounts;
  function addTable(table) {
    if (!canManageTables) return;
    const label = table.label.trim();
    const area2 = table.area.trim().toLowerCase();
    const duplicate = store.tables.some((existing) => existing.area.trim().toLowerCase() === area2 && existing.label.trim().toLowerCase() === label.toLowerCase());
    if (duplicate) {
      showError(t("Table number already exists", "የጠረጴዛ ቁጥር አስቀድሞ አለ") + `: ${table.area} ${label}`);
      return;
    }
    store.addTable(table);
    setShowAddTable(false);
  }
  function occupyingOrdersForSeat(table) {
    return occupyingBySeat.get(`${table.area.trim().toLowerCase()}::${table.label.trim().toLowerCase()}`) ?? [];
  }
  function markAvailable(table) {
    if (!canManageTables) return;
    const result = store.clearCompletedTable(table.id, user?.name);
    if (!result.ok) {
      showError(result.error ?? t("Could not clear this table.", "ይህን ጠረጴዛ ማፅዳት አልተቻለም።"));
      return;
    }
    setSelected(null);
    showSuccess(t("Table marked available. Waiter assignment kept.", "ጠረጴዛው ይገኛል ተብሏል። የአስተናጋጅ ምደባ ተጠብቋል።"));
  }
  function closeCompletedTable(table) {
    const occupying = occupyingOrdersForSeat(table);
    if (!canCloseOrderToClearTable(occupying.length ? occupying : table.tableOrders, table.status)) {
      showError(t("This table is already available.", "ይህ ጠረጴዛ አስቀድሞ ይገኛል።"));
      return;
    }
    const result = store.clearCompletedTable(table.id, user?.name);
    if (!result.ok) {
      showError(result.error ?? t("Could not clear this table.", "ይህን ጠረጴዛ ማፅዳት አልተቻለም።"));
      return;
    }
    setSelected(null);
    showSuccess(t("Table cleared. Waiter stays assigned — they can take a new order here.", "ጠረጴዛው ተፀዳ። አስተናጋጁ ተመድቦ ይቆያል — እዚህ አዲስ ትዕዛዝ መውሰድ ይችላሉ።"));
  }
  function assignTablesToWaiter(waiterName2, tableIds, clearOthers) {
    if (!canManageTables) return;
    const assignedName = waiterName2 === UNASSIGNED_WAITER ? void 0 : canonicalWaiterName(waiterName2, waiters) || void 0;
    const result = store.assignTablesToWaiter(assignedName, tableIds, clearOthers);
    if (!result.ok) {
      showError(result.error);
      return;
    }
    setShowAssignTables(false);
    showSuccess(t("Table assignment saved.", "የጠረጴዛ ምደባ ተቀምጧል።"));
  }
  function updateTable(updated) {
    if (!canManageTables) return;
    const label = updated.label.trim();
    const area2 = updated.area.trim().toLowerCase();
    const duplicate = store.tables.some((existing) => existing.id !== updated.id && existing.area.trim().toLowerCase() === area2 && existing.label.trim().toLowerCase() === label.toLowerCase());
    if (duplicate) {
      showError(t("Table number already exists", "የጠረጴዛ ቁጥር አስቀድሞ አለ") + `: ${updated.area} ${label}`);
      return;
    }
    const previous = store.tables.find((row) => row.id === updated.id);
    const prevServer = previous?.server?.trim() || "";
    const nextServer = updated.server?.trim() || "";
    if (prevServer && nextServer && !namesMatch(prevServer, nextServer)) {
      const hasOpenOrder = store.orders.some((order) => stillOccupiesTable(order) && !isOrderCompleted(order) && namesMatch(order.area, updated.area) && namesMatch(order.tableNumber, updated.label));
      if (hasOpenOrder) {
        showError(t("This table has an open order for the current waiter. Clear the table before assigning another.", "ይህ ጠረጴዛ ለአሁኑ አስተናጋጅ ክፍት ትዕዛዝ አለው። ሌላ ከመመደብዎ በፊት ጠረጴዛውን ያፅዱ።"));
        return;
      }
    }
    if (!namesMatch(prevServer, nextServer)) {
      const hasOpenOrder = store.orders.some((order) => stillOccupiesTable(order) && !isOrderCompleted(order) && namesMatch(order.area, updated.area) && namesMatch(order.tableNumber, updated.label));
      if (hasOpenOrder) {
        showError(t("Clear open orders on this table before changing waiter assignment.", "ከአስተናጋጅ ምደባ ለውጥ በፊት ክፍት ትዕዛዞችን ያፅዱ።"));
        return;
      }
    }
    store.updateTable({
      ...updated,
      server: nextServer ? canonicalWaiterName(nextServer, waiters) || nextServer : void 0
    });
    setSelected(null);
  }
  function deleteTable(table) {
    if (!canManageTables) return;
    if (!window.confirm(t("Delete table", "???? ???") + ` "${table.label}"?`)) return;
    store.removeTable(table.id);
    if (selected?.id === table.id) setSelected(null);
  }
  const availableTables = tableViews.filter((table) => table.displayStatus === "Available" && !table.activeOrder && !table.isVirtual);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Tables", "ጠረጴዛዎች"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/reservations", className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "size-4" }),
        " ",
        t("Reservations", "?? ????")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/digital-menu", className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "size-4" }),
        " ",
        t("Digital Menu", "???? ??")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: EMPTY_POS_SEARCH, className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " ",
        t("New POS order", "??? POS ????")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-4" }),
        " ",
        t("Orders", "?????")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Available", "??"), value: `${counts.available}`, tone: "teff", icon: "CircleCheck" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Seated / Open", "????? / ???"), value: `${counts.seated}`, tone: "ember", icon: "Users" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Bill printed", "??? ????"), value: `${counts.bill}`, tone: "gold", icon: "Receipt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Cleaning", "???"), value: `${counts.cleaning}`, icon: "Sparkles" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 mb-5 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        areaFilters.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setArea(option), className: `h-10 px-4 rounded-lg text-sm font-semibold transition-colors ${area === option ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-surface-2"}`, children: option }, option)),
        !isWaiter && /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: waiterFilter, onChange: (event) => setWaiterFilter(event.target.value), className: "h-10 px-3 rounded-lg border border-border bg-card text-sm", title: t("Filter by waiter", "??????? ???"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All waiters", "??? ???????") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: UNASSIGNED_WAITER, children: t("Unassigned", "??????") }),
          waiters.map((waiter) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: waiter.name, children: waiter.name }, waiter.id))
        ] })
      ] }),
      canManageTables && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAssignTables(true), className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "size-4" }),
          " ",
          t("Assign tables", "??????? ???")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowWalkIn(true), className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
          " ",
          t("Seat walk-in", "?? ?? ???? ???? ?????")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAddTable(true), className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { className: "size-4" }),
          " ",
          t("Add table", "???? ???")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: filtered.map((table) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCard, { table, occupyingOrders: occupyingOrdersForSeat(table), menuItems: store.menuItems, isWaiter, canManageBills, canManageTables, onSelect: () => setSelected(table), onDelete: () => deleteTable(table), onMarkAvailable: () => markAvailable(table), onCloseOrder: () => closeCompletedTable(table), onGenerateReceipt: generateOrShowReceipt }, `${table.area}-${table.label}`)) }),
    filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border-2 border-dashed border-border py-12 text-center text-sm text-muted-foreground space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: isWaiter ? t("No tables assigned to you yet. Ask a cashier to open Assign tables, pick your waiter account, then select your seats.", "እስካሁን የተመደበልዎ ጠረጴዛ የለም። ካሸር Assign tables ክፍት አድርጎ የእርስዎን የአስተናጋጅ መለያ መርጦ ጠረጴዛዎችን እንዲመርጥ ይጠይቁ።") : t("No tables", "ጠረጴዛ የለም") }),
      isWaiter && (waiterName || user?.email) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs", children: [
        t("Signed in as", "የገቡበት ስም"),
        ":",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: waiterName || user?.email }),
        user?.email ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          " (",
          user.email,
          ")"
        ] }) : null
      ] }) : null,
      isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: {
        table: void 0,
        area: void 0,
        waiter: void 0,
        orderId: void 0,
        mode: void 0
      }, className: "inline-flex h-10 items-center gap-2 rounded-lg bg-ember px-4 text-sm font-semibold text-ember-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " ",
        t("Open POS", "POS ክፈት")
      ] }) : null
    ] }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(TableModal, { table: selected, occupyingOrders: occupyingOrdersForSeat(selected), waiters, isWaiter, canManageBills, canManageTables, onClose: closeTableModal, onSave: updateTable, onDelete: () => deleteTable(selected), onMarkAvailable: () => markAvailable(selected), onCloseOrder: () => closeCompletedTable(selected), onGenerateReceipt: generateOrShowReceipt }),
    receiptView && /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptDialog, { view: receiptView, onClose: () => setReceiptView(null) }),
    showWalkIn && canManageTables && /* @__PURE__ */ jsxRuntimeExports.jsx(WalkInModal, { tables: availableTables, waiters, onClose: () => setShowWalkIn(false), onSave: (tableId, guests, waiter) => {
      const target = store.tables.find((table) => table.id === tableId);
      if (target) store.updateTable({
        ...target,
        status: "Occupied",
        guests,
        server: waiter,
        openMin: 0,
        total: 0
      });
      setShowWalkIn(false);
    } }),
    showAddTable && canManageTables && /* @__PURE__ */ jsxRuntimeExports.jsx(AddTableModal, { areas: areaFilters.filter((option) => option !== "All"), existingSeats: store.tables.map((table) => ({
      area: table.area,
      label: table.label
    })), onClose: () => setShowAddTable(false), onSave: addTable }),
    showAssignTables && canManageTables && /* @__PURE__ */ jsxRuntimeExports.jsx(AssignTablesModal, { tables: tableViews.filter((table) => !table.isVirtual), waiters, areas: areaFilters, onClose: () => setShowAssignTables(false), onSave: assignTablesToWaiter })
  ] });
}
function buildTableViews(tables, floorOrders) {
  const views = tables.map((table) => {
    const tableOrders = floorOrders.filter((order) => {
      if (!namesMatch(order.area, table.area) || !namesMatch(order.tableNumber, table.label)) {
        return false;
      }
      if (order.tableClearedAt) return false;
      if (table.status === "Available") return false;
      return true;
    });
    const activeOrder = tableOrders.find((order) => !isOrderCompleted(order)) ?? tableOrders[0];
    return withDisplayStatus(table, activeOrder, false, tableOrders);
  });
  const missingOrderTables = floorOrders.filter((order) => !isOrderCompleted(order) && !order.tableClearedAt && !tables.some((table) => namesMatch(table.area, order.area) && namesMatch(table.label, order.tableNumber))).map((order) => withDisplayStatus({
    id: `order-${order.id}`,
    label: order.tableNumber,
    seats: 4,
    area: order.area,
    status: order.status === "RECEIPT_GENERATED" ? "Bill" : "Occupied",
    guests: void 0,
    server: order.waiter,
    openMin: order.openedMin,
    total: order.total
  }, order, true, [order]));
  return [...views, ...missingOrderTables].sort((a, b) => {
    const aRank = SEATING_AREAS.indexOf(a.area);
    const bRank = SEATING_AREAS.indexOf(b.area);
    if (aRank !== bRank) {
      if (aRank === -1) return 1;
      if (bRank === -1) return -1;
      return aRank - bRank;
    }
    if (a.area !== b.area) return a.area.localeCompare(b.area);
    return a.label.localeCompare(b.label, void 0, {
      numeric: true
    });
  });
}
function withDisplayStatus(table, activeOrder, isVirtual = false, tableOrders = activeOrder ? [activeOrder] : []) {
  if (activeOrder) {
    if (isOrderCompleted(activeOrder)) return {
      ...table,
      status: "Bill",
      activeOrder,
      tableOrders,
      displayStatus: "Paid",
      isVirtual
    };
    if (activeOrder.status === "RECEIPT_GENERATED") return {
      ...table,
      status: "Bill",
      activeOrder,
      tableOrders,
      displayStatus: "Bill printed",
      isVirtual
    };
    if (activeOrder.status === "PENDING_CASHIER") return {
      ...table,
      status: "Occupied",
      activeOrder,
      tableOrders,
      displayStatus: "Waiting cashier",
      isVirtual
    };
    if (activeOrder.status === "READY TO SERVE") return {
      ...table,
      status: "Occupied",
      activeOrder,
      tableOrders,
      displayStatus: "Ready to serve",
      isVirtual
    };
    if (activeOrder.status === "PARTIALLY READY") return {
      ...table,
      status: "Occupied",
      activeOrder,
      tableOrders,
      displayStatus: "Partly ready",
      isVirtual
    };
    return {
      ...table,
      status: "Occupied",
      activeOrder,
      tableOrders,
      displayStatus: "Order sent",
      isVirtual
    };
  }
  if (table.status === "Occupied") return {
    ...table,
    tableOrders,
    displayStatus: "Seated",
    isVirtual
  };
  return {
    ...table,
    tableOrders,
    displayStatus: table.status,
    isVirtual
  };
}
const TableCard = reactExports.memo(function TableCard2({
  table,
  occupyingOrders,
  menuItems,
  isWaiter,
  canManageBills,
  canManageTables,
  onSelect,
  onDelete,
  onMarkAvailable,
  onCloseOrder,
  onGenerateReceipt
}) {
  const t = useT();
  const lang = useLang();
  const orders = table.tableOrders.length > 0 ? table.tableOrders : table.activeOrder ? [table.activeOrder] : [];
  const order = orders[0];
  const addableOrder = orders.find((row) => canAddItemsToOrder(row));
  const receiptOrder = orders.find((row) => row.receipt || canGenerateReceipt(row));
  const canAdd = Boolean(addableOrder);
  const canReceipt = Boolean(receiptOrder);
  const canClose = canCloseOrderToClearTable(occupyingOrders.length > 0 ? occupyingOrders : orders, table.status);
  const previewItems = orders.flatMap((row) => row.items).slice(0, 4);
  const extraItems = Math.max(0, orders.reduce((sum, row) => sum + row.items.length, 0) - previewItems.length);
  const tableTotal = orders.reduce((sum, row) => sum + (row.receipt?.grandTotal ?? row.total), 0);
  const readyStations = order?.stationTickets.filter((ticket) => ticket.status === "READY").length ?? 0;
  const totalStations = order?.stationTickets.length ?? 0;
  const tone = STATUS_TONE[table.displayStatus] ?? "muted";
  const canCreate = orders.length === 0 && table.status !== "Cleaning" && table.status !== "Reserved";
  const borderClass = table.displayStatus === "Available" ? "border-teff/30 bg-teff/5" : table.displayStatus === "Paid" ? "border-teff/40 bg-teff/10" : table.displayStatus === "Bill printed" ? "border-gold/50 bg-gold/10" : table.displayStatus === "Cleaning" ? "border-border bg-card opacity-80" : table.displayStatus === "Reserved" ? "border-foreground/20 bg-surface-2" : "border-ember/40 bg-ember/5";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: onSelect, className: `rounded-lg border-2 p-4 ${borderClass} hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all cursor-pointer`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold leading-tight", children: table.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          table.area,
          " - ",
          table.seats,
          " ",
          t("seats", "መቀመጫ")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone, children: tableStatusLabel(table.displayStatus, t) }),
        orders.length > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-medium text-muted-foreground", children: [
          orders.length,
          " ",
          t("orders", "ትዕዛዞች")
        ] }) : null
      ] })
    ] }),
    orders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-2 text-xs", children: [
      orders.slice(0, 2).map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: row.orderNo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: orderStatusLabel(row.status, t) })
      ] }, row.id)),
      orders.length > 2 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
        "+",
        orders.length - 2,
        " ",
        t("more orders", "ተጨማሪ ትዕዛዞች")
      ] }) : null,
      previewItems.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 rounded-lg border border-border/70 bg-card/70 px-2.5 py-2", children: [
        previewItems.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 truncate", children: orderLineName(item, menuItems, lang) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 font-mono", children: [
            "×",
            item.qty
          ] })
        ] }, `${item.menuItemId ?? item.name}-${index}`)),
        extraItems > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
          "+",
          extraItems,
          " ",
          t("more items", "ተጨማሪ እቃዎች")
        ] }) : null
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 font-semibold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Total", "ጠቅላላ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(tableTotal) })
      ] }),
      !isWaiter && order ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: order.waiter })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Stations", "ጣቢያዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            readyStations,
            "/",
            totalStations,
            " ",
            t("ready", "ዝግጁ")
          ] })
        ] })
      ] }) : null
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-2 text-xs", children: [
      (table.server || table.status === "Occupied") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: table.server || t("Unassigned", "ያልተመደበ") })
      ] }),
      table.status === "Occupied" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        table.guests !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Guests", "እንግዶች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: table.guests })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: isWaiter ? t("Tap for details, or create an order.", "ዝርዝር ለማየት ይጫኑ፣ ወይም ትዕዛዝ ይፍጠሩ።") : t("Waiting for cashier order entry.", "የካሸር ትዕዛዝ ግቤት እየተጠበቀ") })
      ] }),
      table.status === "Reserved" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: t("Reserved table.", "የተያዘ ጠረጴዛ።") }),
      table.status === "Cleaning" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: t("Needs cleaning before the next guest.", "ከሚቀጥለው እንግዳ በፊት ማጽዳት ያስፈልጋል።") }),
      table.status === "Available" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: table.server ? t("Assigned — ready for seating.", "ተመድቧል — ለመቀመጥ ዝግጁ።") : t("Ready for seating.", "ለመቀመጥ ዝግጁ።") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap items-center gap-2", onClick: (event) => event.stopPropagation(), children: [
      isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        canCreate ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableCreatePosSearch(table), className: "flex-1 min-w-[7.5rem] h-9 rounded-lg bg-ember text-ember-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }),
          " ",
          t("Create order", "ትዕዛዝ ፍጠር")
        ] }) : null,
        orders.length > 0 ? canAdd && addableOrder ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableAddPosSearch(addableOrder), className: "flex-1 min-w-[7.5rem] h-9 rounded-lg border border-ember/40 bg-ember/10 text-ember text-xs font-semibold inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-3.5" }),
          " ",
          t("Add items", "እቃዎች አክል")
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1 min-w-[7.5rem] h-9 rounded-lg border border-border bg-card text-xs font-medium text-muted-foreground inline-flex items-center justify-center gap-1.5", title: t("Bill is locked for adding items", "ለእቃ መጨመር ሂሳቡ ተቆልፏል"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-3.5" }),
          " ",
          t("Add items", "እቃዎች አክል")
        ] }) : null,
        orders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => receiptOrder ? onGenerateReceipt(receiptOrder) : onSelect(), disabled: !canReceipt, className: "flex-1 min-w-[7.5rem] h-9 rounded-lg bg-foreground text-background text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-3.5" }),
          receiptOrder?.receipt ? t("Show receipt", "ደረሰኝ አሳይ") : t("Generate receipt", "ደረሰኝ ፍጠር")
        ] }) : null,
        canClose ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onCloseOrder, className: "flex-1 min-w-[7.5rem] h-9 rounded-lg bg-teff text-teff-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3.5" }),
          " ",
          t("Clear table", "ጠረጴዛ አፅዳ")
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onSelect, className: "h-9 px-3 rounded-lg border border-border bg-card text-xs font-medium inline-flex items-center justify-center hover:bg-surface-2", children: t("Details", "ዝርዝር") })
      ] }) : order ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        canManageBills && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableOpenPosSearch(order), className: "flex-1 h-9 rounded-lg bg-foreground text-background text-xs font-semibold inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-3.5" }),
          " ",
          order.receipt ? t("Take payment", "ክፍያ ፈጽም") : t("Open bill", "ሂሳብ ክፈት")
        ] }),
        canClose ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onCloseOrder, className: "h-9 px-3 rounded-lg bg-teff text-teff-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3.5" }),
          " ",
          t("Clear table", "ጠረጴዛ አፅዳ")
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/orders", className: "h-9 px-3 rounded-lg border border-border bg-card text-xs font-medium inline-flex items-center justify-center hover:bg-surface-2", children: canManageBills ? t("Orders", "ትዕዛዞች") : t("View status", "ሁኔታ ይመልከቱ") })
      ] }) : table.status === "Cleaning" ? canManageTables ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onMarkAvailable, className: "flex-1 h-9 rounded-lg bg-teff text-teff-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3.5" }),
        " ",
        t("Mark available", "ይገኛል አድርግ")
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 h-9 rounded-lg border border-border bg-card text-xs font-medium text-muted-foreground inline-flex items-center justify-center", children: t("Cleaning", "ማጽዳት") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableCreatePosSearch(table), className: "flex-1 h-9 rounded-lg bg-ember text-ember-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }),
        " ",
        t("Create order", "ትዕዛዝ ፍጠር")
      ] }),
      canManageTables && !order && !table.isVirtual && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onDelete, className: "size-9 grid place-items-center rounded-lg border border-border hover:bg-destructive/10 hover:text-destructive", title: t("Delete table", "ጠረጴዛ ሰርዝ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }) })
    ] })
  ] });
});
function WaiterTableSheet({
  table,
  occupyingOrders,
  onClose,
  onCloseOrder,
  onGenerateReceipt
}) {
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const orders = table.tableOrders.length > 0 ? table.tableOrders : table.activeOrder ? [table.activeOrder] : [];
  const tableTotal = orders.reduce((sum, row) => sum + (row.receipt?.grandTotal ?? row.total), 0);
  const canCreate = orders.length === 0 && table.status !== "Cleaning" && table.status !== "Reserved";
  const canClose = canCloseOrderToClearTable(occupyingOrders.length > 0 ? occupyingOrders : orders, table.status);
  const itemCount = orders.reduce((sum, row) => sum + row.items.length, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", onMouseDown: (event) => {
    if (event.target === event.currentTarget) onClose();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-xl w-full !p-6 max-h-[90vh] overflow-y-auto", onMouseDown: (event) => event.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: table.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
          table.area,
          " · ",
          tableStatusLabel(table.displayStatus, t)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: (event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }, className: "size-11 grid place-items-center rounded-lg hover:bg-surface-2", "aria-label": t("Close", "ዝጋ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    orders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 grid grid-cols-3 gap-2 rounded-xl border border-border bg-surface-2 p-3 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Orders", "ትዕዛዞች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: orders.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Items", "እቃዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: itemCount })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Table total", "የጠረጴዛ ጠቅላላ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: formatETB(tableTotal) })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-xl border border-dashed border-border bg-surface-2 px-4 py-6 text-center text-sm text-muted-foreground", children: t("No open orders on this table yet.", "በዚህ ጠረጴዛ እስካሁን ክፍት ትዕዛዝ የለም።") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: orders.map((row) => {
      const canAdd = canAddItemsToOrder(row);
      const canReceipt = Boolean(row.receipt || canGenerateReceipt(row));
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 rounded-xl border border-border p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: row.orderNo }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              orderStatusLabel(row.status, t),
              " · ",
              row.paymentStatus === "Unpaid" ? t("Unpaid", "ያልተከፈለ") : row.paymentStatus === "Partially Paid" ? t("Partially paid", "በከፊል የተከፈለ") : t("Paid", "ተከፍሏል")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: formatETB(row.receipt?.grandTotal ?? row.total) })
        ] }),
        row.receipt ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          t("Receipt", "ደረሰኝ"),
          " · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: row.receipt.receiptNumber })
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: t("Ordered items", "የታዘዙ እቃዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            row.items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: orderLineName(item, store.menuItems, lang) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                  item.station,
                  item.preferences?.length ? ` · ${item.preferences.join(", ")}` : "",
                  item.note ? ` · ${item.note}` : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs", children: [
                  "×",
                  item.qty
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs font-semibold", children: formatETB((item.unitPrice ?? 0) * item.qty) })
              ] })
            ] }, `${row.id}-${item.menuItemId ?? item.name}-${index}`)),
            row.items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("No items on this order yet.", "በዚህ ትዕዛዝ እስካሁን እቃ የለም።") })
          ] })
        ] }),
        row.stationTickets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: t("Stations", "ጣቢያዎች") }),
          row.stationTickets.map((ticket) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ticket.station }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: ticket.status === "READY" ? "teff" : ticket.status === "PREPARING" ? "gold" : "ember", children: ticket.status })
          ] }, ticket.id))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: [
          canAdd ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableAddPosSearch(row), className: "h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-4" }),
            " ",
            t("Add items", "እቃዎች አክል")
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "h-10 rounded-lg border border-border bg-card text-sm font-medium text-muted-foreground inline-flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-4" }),
            " ",
            t("Add items", "እቃዎች አክል")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => onGenerateReceipt(row), disabled: !canReceipt, className: "h-10 rounded-lg bg-foreground text-background text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-4" }),
            row.receipt ? t("Show receipt", "ደረሰኝ አሳይ") : t("Generate receipt", "ደረሰኝ ፍጠር")
          ] })
        ] })
      ] }, row.id);
    }) }),
    canClose ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onCloseOrder, className: "mt-4 h-11 w-full rounded-lg bg-teff text-teff-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4" }),
        " ",
        t("Clear table", "ጠረጴዛ አፅዳ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: t("Clears the seat now. Cashier can take the waiter bill later.", "መቀመጫውን አሁን ያፀዳል። ካሸር የአስተናጋጅ ሂሳቡን በኋላ መውሰድ ይችላል።") })
    ] }) : null,
    canCreate ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableCreatePosSearch(table), className: "mt-4 h-11 w-full rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
      " ",
      t("Create order", "ትዕዛዝ ፍጠር")
    ] }) : null
  ] }) });
}
function TableModal({
  table,
  occupyingOrders,
  waiters,
  isWaiter,
  canManageBills,
  canManageTables,
  onClose,
  onSave,
  onDelete,
  onMarkAvailable,
  onCloseOrder,
  onGenerateReceipt
}) {
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const [draft, setDraft] = reactExports.useState({
    ...table
  });
  const orders = table.tableOrders.length > 0 ? table.tableOrders : table.activeOrder ? [table.activeOrder] : [];
  const order = orders[0];
  const selectedWaiter = draft.server ?? UNASSIGNED_WAITER;
  const selectedWaiterIsSystemUser = waiters.some((waiter) => waiter.name === selectedWaiter);
  const showOrderDetails = orders.length > 0;
  const showWaiterActions = isWaiter || showOrderDetails;
  const canClose = canCloseOrderToClearTable(occupyingOrders.length > 0 ? occupyingOrders : orders, table.status);
  const lockedWaiter = table.server?.trim() || "";
  const hasOpenFloorOrder = occupyingOrders.length > 0;
  const canRemoveWaiter = Boolean(lockedWaiter) && !hasOpenFloorOrder;
  if (isWaiter) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(WaiterTableSheet, { table, occupyingOrders, onClose, onCloseOrder, onGenerateReceipt });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", onMouseDown: (event) => {
    if (event.target === event.currentTarget) onClose();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", onMouseDown: (event) => event.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: table.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
          table.area,
          " - ",
          tableStatusLabel(table.displayStatus, t)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: (event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }, className: "size-11 grid place-items-center rounded-lg hover:bg-surface-2", "aria-label": t("Close", "ዝጋ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    showOrderDetails ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      orders.map((row) => {
        const canAdd = canAddItemsToOrder(row);
        const canReceipt = Boolean(row.receipt || canGenerateReceipt(row));
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 rounded-xl border border-border p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3 text-sm space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Order", "ትዕዛዝ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: row.orderNo })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Order status", "የትዕዛዝ ሁኔታ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: orderStatusLabel(row.status, t) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Payment status", "የክፍያ ሁኔታ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: row.paymentStatus === "Unpaid" ? t("Unpaid", "ያልተከፈለ") : row.paymentStatus === "Partially Paid" ? t("Partially paid", "በከፊል የተከፈለ") : t("Paid", "ተከፍሏል") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: row.waiter })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Total", "ጠቅላላ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(row.receipt?.grandTotal ?? row.total) })
            ] }),
            row.receipt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Receipt", "ደረሰኝ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: row.receipt.receiptNumber })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: t("Ordered items", "የታዘዙ እቃዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              row.items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: orderLineName(item, store.menuItems, lang) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                    item.station,
                    item.preferences?.length ? ` · ${item.preferences.join(", ")}` : "",
                    item.note ? ` · ${item.note}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs", children: [
                    "×",
                    item.qty
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs font-semibold", children: formatETB((item.unitPrice ?? 0) * item.qty) })
                ] })
              ] }, `${row.id}-${item.menuItemId ?? item.name}-${index}`)),
              row.items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("No items on this order yet.", "በዚህ ትዕዛዝ እስካሁን እቃ የለም።") })
            ] })
          ] }),
          row.stationTickets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: t("Stations", "ጣቢያዎች") }),
            row.stationTickets.map((ticket) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ticket.station }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: ticket.status === "READY" ? "teff" : ticket.status === "PREPARING" ? "gold" : "ember", children: ticket.status })
            ] }, ticket.id))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: [
            isWaiter || canAdd ? canAdd ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableAddPosSearch(row), className: "h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-4" }),
              " ",
              t("Add items", "እቃዎች አክል")
            ] }) : isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "h-10 rounded-lg border border-border bg-card text-sm font-medium text-muted-foreground inline-flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-4" }),
              " ",
              t("Add items", "እቃዎች አክል")
            ] }) : null : null,
            (isWaiter || canManageBills) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => onGenerateReceipt(row), disabled: !canReceipt, className: "h-10 rounded-lg bg-foreground text-background text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-4" }),
              row.receipt ? t("Show receipt", "ደረሰኝ አሳይ") : t("Generate receipt", "ደረሰኝ ፍጠር")
            ] }),
            canManageBills && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableOpenPosSearch(row), className: "h-10 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-surface-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-4" }),
              " ",
              row.receipt ? t("Take payment", "ክፍያ ፈጽም") : t("Open in POS", "በPOS ክፈት")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "h-10 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-surface-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-4" }),
              " ",
              t("View status", "ሁኔታ ይመልከቱ")
            ] })
          ] })
        ] }, row.id);
      }),
      canClose ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onCloseOrder, className: "h-11 w-full rounded-lg bg-teff text-teff-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4" }),
        " ",
        t("Clear table", "ጠረጴዛ አፅዳ")
      ] }) : null,
      isWaiter && !order && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableCreatePosSearch(table), className: "h-10 w-full rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " ",
        t("Create order", "ትዕዛዝ ፍጠር")
      ] })
    ] }) : canManageTables && !isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Table status", "የጠረጴዛ ሁኔታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2", children: STATUSES.map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDraft((prev) => ({
          ...prev,
          status
        })), className: `h-9 rounded-lg text-xs font-medium border transition-colors ${draft.status === status ? "border-ember bg-ember/10 text-ember" : "border-border hover:bg-surface-2"}`, children: tableStatusLabel(status, t) }, status)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Assigned waiter", "የተመደበ አስተናጋጅ") }),
        lockedWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: lockedWaiter }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Locked to this waiter", "ለዚህ አስተናጋጅ ተቆልፏል") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "ember", children: t("Locked", "ተቆልፏል") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !canRemoveWaiter, onClick: () => {
            if (!canRemoveWaiter) return;
            const next = {
              ...table,
              server: void 0,
              guests: void 0,
              openMin: void 0,
              total: void 0
            };
            setDraft(next);
            onSave(next);
          }, className: "h-9 w-full rounded-lg border border-destructive/30 text-destructive text-xs font-semibold hover:bg-destructive/5 disabled:opacity-40", children: t("Remove waiter from table", "አስተናጋጁን ከጠረጴዛ አስወግድ") }),
          !canRemoveWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: t("Clear open orders on this table before removing the waiter. Then you can assign someone else.", "ከአስተናጋጁ በፊት ክፍት ትዕዛዞችን ያፅዱ። ከዚያ ሌላ አስተናጋጅ መመደብ ይችላሉ።") }),
            canClose ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onCloseOrder, className: "h-9 w-full rounded-lg bg-teff text-teff-foreground text-xs font-semibold inline-flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3.5" }),
              " ",
              t("Clear table", "ጠረጴዛ አፅዳ")
            ] }) : null
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: t("Remove the current waiter first. You cannot switch to another waiter from the selector.", "መጀመሪያ አሁኑን አስተናጋጅ ያስወግዱ። ከመምረጫ በቀጥታ ወደ ሌላ አስተናጋጅ መቀየር አይቻልም።") })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: selectedWaiter, onChange: (event) => setDraft((prev) => ({
            ...prev,
            server: event.target.value === UNASSIGNED_WAITER ? void 0 : event.target.value
          })), className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: UNASSIGNED_WAITER, children: t("Unassigned", "ያልተመደበ") }),
            !selectedWaiterIsSystemUser && selectedWaiter !== UNASSIGNED_WAITER && /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: selectedWaiter, children: selectedWaiter }),
            waiters.map((waiter) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: waiter.name, children: waiter.name }, waiter.id))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px] text-muted-foreground", children: t("Assign an empty table to a waiter. Once assigned, the table stays locked until you remove that waiter.", "ባዶ ጠረጴዛ ለአስተናጋጅ ይመድቡ። ከተመደበ በኋላ አስተናጋጁን እስከሚያስወግዱ ድረስ ተቆልፎ ይቆያል።") })
        ] })
      ] }),
      (draft.status === "Occupied" || draft.status === "Bill") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Guests", "እንግዶች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: table.seats, value: draft.guests ?? 1, onChange: (event) => setDraft((prev) => ({
          ...prev,
          guests: Number(event.target.value)
        })), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(draft), className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Save", "አስቀምጥ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 border-t border-border pt-4", children: [
        table.status === "Cleaning" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onMarkAvailable, className: "flex-1 h-10 rounded-lg bg-teff text-teff-foreground text-sm font-semibold", children: t("Mark available", "ይገኛል አድርግ") }),
        !table.isVirtual && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onDelete, className: "flex-1 h-10 rounded-lg border border-destructive/30 text-destructive text-sm font-medium hover:bg-destructive/5", children: t("Delete table", "ጠረጴዛ ሰርዝ") })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-4 text-sm space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Status", "ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tableStatusLabel(table.displayStatus, t) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Seats", "መቀመጫ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: table.seats })
        ] }),
        table.server && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: table.server })
        ] })
      ] }),
      showWaiterActions && orders.length === 0 && table.status !== "Cleaning" && table.status !== "Reserved" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", search: tableCreatePosSearch(table), className: "h-10 w-full rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " ",
        t("Create order", "ትዕዛዝ ፍጠር")
      ] })
    ] })
  ] }) });
}
function WalkInModal({
  tables,
  waiters,
  onClose,
  onSave
}) {
  const t = useT();
  const [tableId, setTableId] = reactExports.useState(tables[0]?.id ?? "");
  const [guests, setGuests] = reactExports.useState(2);
  const [waiter, setWaiter] = reactExports.useState(waiters[0]?.name ?? UNASSIGNED_WAITER);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-sm w-full !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Seat walk-in", "?? ?? ???? ???? ?????") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-11 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    tables.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-5 text-sm text-muted-foreground", children: t("No tables", "?????? ???") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Table", "????") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: tableId, onChange: (event) => setTableId(event.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: tables.map((table) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: table.id, children: [
          table.area,
          " - ",
          table.label,
          " (",
          table.seats,
          " seats)"
        ] }, table.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Guests", "?????") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, value: guests, onChange: (event) => setGuests(Number(event.target.value)), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Waiter", "??????") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: waiter, onChange: (event) => setWaiter(event.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: waiters.length > 0 ? waiters.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option.name, children: option.name }, option.id)) : /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: UNASSIGNED_WAITER, children: t("No waiter accounts", "??????? ????? ???") }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "???") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(tableId, guests, waiter), disabled: tables.length === 0, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold disabled:opacity-40", children: t("Seat", "?????") })
    ] })
  ] }) });
}
function AddTableModal({
  areas,
  existingSeats,
  onClose,
  onSave
}) {
  const t = useT();
  const [form, setForm] = reactExports.useState({
    id: `tbl-${Date.now()}`,
    label: "",
    seats: 4,
    area: areas[0] ?? SEATING_AREAS[0],
    status: "Available"
  });
  const [error, setError] = reactExports.useState("");
  const normalizedExisting = reactExports.useMemo(() => new Set(existingSeats.map((seat) => `${seat.area.trim().toLowerCase()}::${seat.label.trim().toLowerCase()}`).filter((key) => !key.startsWith("::") && !key.endsWith("::"))), [existingSeats]);
  function submit() {
    const label = form.label.trim();
    const area = form.area.trim();
    if (!label || form.seats < 1) return;
    if (normalizedExisting.has(`${area.toLowerCase()}::${label.toLowerCase()}`)) {
      setError(t(`Table "${label}" already exists in ${area}.`, `ጠረጴዛ "${label}" በ ${area} አስቀድሞ አለ።`));
      return;
    }
    setError("");
    onSave({
      ...form,
      label,
      area
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Add table", "ጠረጴዛ ጨምር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-11 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Table number", "የጠረጴዛ ቁጥር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.label, onChange: (event) => {
          setError("");
          setForm((prev) => ({
            ...prev,
            label: event.target.value
          }));
        }, placeholder: t("e.g. RT-06", "ለምሳሌ RT-06"), className: `w-full mt-1 h-9 px-3 rounded-lg border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 ${error ? "border-destructive" : "border-border"}` }),
        error ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: error }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Seats", "መቀመጫዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, value: form.seats, onChange: (event) => setForm((prev) => ({
            ...prev,
            seats: Number(event.target.value)
          })), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Area", "አካባቢ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { list: "table-area-options", value: form.area, onChange: (event) => setForm((prev) => ({
            ...prev,
            area: event.target.value
          })), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("datalist", { id: "table-area-options", children: areas.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option }, option)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Initial status", "መጀመሪያ ሁኔታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.status, onChange: (event) => setForm((prev) => ({
          ...prev,
          status: event.target.value
        })), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: STATUSES.map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: status }, status)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Save table", "ጠረጴዛ አስቀምጥ") })
    ] })
  ] }) });
}
function AssignTablesModal({
  tables,
  waiters,
  areas,
  onClose,
  onSave
}) {
  const t = useT();
  const [waiterName, setWaiterName] = reactExports.useState(waiters[0]?.name ?? UNASSIGNED_WAITER);
  const [area, setArea] = reactExports.useState("All");
  const [selectedIds, setSelectedIds] = reactExports.useState(() => {
    const initialWaiter = waiters[0]?.name;
    if (!initialWaiter) return [];
    return tables.filter((table) => assignedWaiterMatches(table.server, {
      name: initialWaiter
    })).map((table) => table.id);
  });
  const [replaceExisting, setReplaceExisting] = reactExports.useState(true);
  const visible = reactExports.useMemo(() => {
    const rows = area === "All" ? tables : tables.filter((table) => table.area === area);
    return [...rows].sort((a, b) => a.area.localeCompare(b.area) || a.label.localeCompare(b.label, void 0, {
      numeric: true
    }));
  }, [tables, area]);
  reactExports.useEffect(() => {
    if (waiterName === UNASSIGNED_WAITER) {
      setSelectedIds([]);
      return;
    }
    setSelectedIds(tables.filter((table) => assignedWaiterMatches(table.server, {
      name: waiterName
    })).map((table) => table.id));
  }, [waiterName]);
  function tableLockedToOther(table) {
    const owner = table.server?.trim() || "";
    if (!owner) return false;
    if (assignedWaiterMatches(owner, {
      name: waiterName
    })) return false;
    return tableHasOpenOrder(table);
  }
  function tableHasOpenOrder(table) {
    const orders = table.tableOrders.length > 0 ? table.tableOrders : table.activeOrder ? [table.activeOrder] : [];
    return orders.some((order) => hasLiveBillBlockingSeat(order));
  }
  function toggle(id) {
    const table = tables.find((row) => row.id === id);
    if (!table) return;
    if (tableLockedToOther(table)) {
      showError(t("This table has an open order for another waiter. Clear that bill before reassigning.", "ይህ ጠረጴዛ ለሌላ አስተናጋጅ ክፍት ትዕዛዝ አለው። ከመመደብዎ በፊት ያንን ሂሳብ ያፅዱ።"));
      return;
    }
    if (!selectedIds.includes(id) && tableHasOpenOrder(table) && !assignedWaiterMatches(table.server, {
      name: waiterName
    })) {
      showError(t("Clear open orders on this table before assigning a waiter.", "አስተናጋጅ ከመመደብዎ በፊት ክፍት ትዕዛዞችን ያፅዱ።"));
      return;
    }
    setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function selectVisible() {
    setSelectedIds((current) => {
      const next = new Set(current);
      for (const table of visible) {
        if (tableLockedToOther(table)) continue;
        if (tableHasOpenOrder(table) && !assignedWaiterMatches(table.server, {
          name: waiterName
        })) continue;
        next.add(table.id);
      }
      return [...next];
    });
  }
  function clearVisible() {
    const visibleIds = new Set(visible.map((table) => table.id));
    setSelectedIds((current) => current.filter((id) => !visibleIds.has(id)));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Assign tables", "ጠረጴዛዎችን መድብ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: t("Tables stay locked to their waiter. To move a table, remove the current waiter first when it has no open order.", "ጠረጴዛዎች ለአስተናጋጃቸው ተቆልፈው ይቆያሉ። ለማንቀሳቀስ፣ ክፍት ትዕዛዝ ሳይኖር መጀመሪያ አሁኑን አስተናጋጅ ያስወግዱ።") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "size-11 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: waiterName, onChange: (event) => setWaiterName(event.target.value), className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm", children: waiters.length > 0 ? waiters.map((waiter) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: waiter.name, children: waiter.email ? `${waiter.name} (${waiter.email})` : waiter.name }, waiter.id)) : /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: UNASSIGNED_WAITER, children: t("No waiter accounts", "የአስተናጋጅ መለያ የለም") }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: areas.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setArea(option), className: `min-h-11 px-3 rounded-lg text-xs font-medium border ${area === option ? "bg-foreground text-background border-foreground" : "border-border hover:bg-surface-2"}`, children: option }, option)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: selectVisible, className: "min-h-11 px-3 rounded-lg border border-border hover:bg-surface-2", children: t("Select free / mine", "ባዶ / የእኔን ምረጥ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: clearVisible, className: "min-h-11 px-3 rounded-lg border border-border hover:bg-surface-2", children: t("Clear visible", "የታዩትን አጽዳ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "self-center text-muted-foreground", children: [
          selectedIds.length,
          " ",
          t("selected", "ተመርጠዋል")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-start gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: replaceExisting, onChange: (event) => setReplaceExisting(event.target.checked), className: "mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Replace this waiter's previous table list with the selection below (cannot drop tables that still have open orders).", "የዚህ አስተናጋጅ ቀደም ያሉ ጠረጴዛዎችን በዚህ ምርጫ ይተኩ (ክፍት ትዕዛዝ ያላቸውን ማውረድ አይቻልም)።") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-64 overflow-y-auto rounded-lg border border-border divide-y divide-border", children: visible.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "p-4 text-sm text-muted-foreground text-center", children: t("No tables", "ጠረጴዛ የለም") }) : visible.map((table) => {
        const checked = selectedIds.includes(table.id);
        const locked = tableLockedToOther(table);
        const blockedByOrder = tableHasOpenOrder(table) && !assignedWaiterMatches(table.server, {
          name: waiterName
        }) && !locked;
        const disabled = locked || blockedByOrder;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `flex items-center gap-3 px-3 py-2.5 text-sm ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer hover:bg-surface-2"} ${checked ? "bg-ember/5" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked, disabled, onChange: () => toggle(table.id) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium truncate", children: [
              table.label,
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal", children: [
                " · ",
                table.area
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
              locked ? `${t("Locked to", "ተቆልፏል ለ")}: ${table.server}` : table.server ? `${t("Currently", "አሁን")}: ${table.server}` : t("Unassigned", "ያልተመደበ"),
              blockedByOrder ? ` · ${t("Has open order", "ክፍት ትዕዛዝ አለው")}` : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: locked ? "gold" : STATUS_TONE[table.displayStatus] ?? "muted", children: locked ? t("Locked", "ተቆልፏል") : tableStatusLabel(table.displayStatus, t) })
        ] }, table.id);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !waiters.length, onClick: () => onSave(waiterName, selectedIds, replaceExisting), className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold disabled:opacity-40", children: t("Save assignment", "ምደባ አስቀምጥ") })
    ] })
  ] }) });
}
export {
  TablesPage as component
};
