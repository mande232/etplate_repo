import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { B as BillDialog, R as ReceiptDialog } from "./order-bill-dialogs-Cbza_2jT.mjs";
import { c as useStore, u as useAuth, ae as useT, z as dateKey, b8 as canGenerateReceipt, aZ as parseOrderDayKey, a$ as orderOutstandingAmount, bh as displayPaymentStatus, P as PageHeader, O as Card, Q as Chip, X as formatETB, N as Stat, D as dateKeyFromDateTime, cw as orderFromStoredReceipt } from "./router-Dl6hUJaj.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import { k as Plus, a8 as Receipt, o as Search, aI as Wallet, E as Eye, X } from "../_libs/lucide-react.mjs";
import "./server-CmLFZvB9.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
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
const PAGE_SIZE = 15;
function receiptDateKey(stored, liveOrder) {
  if (liveOrder) {
    const fromOrder = parseOrderDayKey(liveOrder);
    if (fromOrder) return fromOrder;
  }
  return dateKeyFromDateTime(stored.receipt.generatedAt) ?? dateKeyFromDateTime(stored.storedAt) ?? dateKey();
}
function paymentStatusTone(status) {
  if (status === "Paid") return "teff";
  if (status === "Partially Paid") return "gold";
  return "muted";
}
function ReceiptsPage() {
  const store = useStore();
  const {
    user,
    users
  } = useAuth();
  const t = useT();
  const [tab, setTab] = reactExports.useState("stored");
  const [waiterFilter, setWaiterFilter] = reactExports.useState("all");
  const [dateFilter, setDateFilter] = reactExports.useState(() => dateKey());
  const [search, setSearch] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [receiptView, setReceiptView] = reactExports.useState(null);
  const [billOrder, setBillOrder] = reactExports.useState(null);
  const [skippedStockItems, setSkippedStockItems] = reactExports.useState([]);
  const [creatingId, setCreatingId] = reactExports.useState(null);
  const [createError, setCreateError] = reactExports.useState("");
  const canManageBills = user?.role === "Cashier" || user?.role === "Branch Manager";
  const storedReceipts = reactExports.useMemo(() => [...store.storedReceipts].sort((a, b) => {
    const aTime = a.receipt.generatedAt || a.storedAt;
    const bTime = b.receipt.generatedAt || b.storedAt;
    return bTime.localeCompare(aTime);
  }), [store.storedReceipts]);
  const readyOrders = reactExports.useMemo(() => store.orders.filter(canGenerateReceipt).sort((a, b) => (b.sentAt || "").localeCompare(a.sentAt || "")), [store.orders]);
  const pendingOrders = reactExports.useMemo(() => {
    const dayScope = dateFilter || dateKey();
    return readyOrders.filter((order) => {
      const waiter = (order.waiter || order.orderedByWaiter || "").trim();
      if (waiterFilter !== "all" && waiter !== waiterFilter) return false;
      const day = parseOrderDayKey(order);
      if (dateFilter && day !== dayScope) return false;
      return true;
    });
  }, [dateFilter, readyOrders, waiterFilter]);
  const waiterOptions = reactExports.useMemo(() => {
    const fromStored = storedReceipts.map((row) => row.waiter);
    const fromPending = readyOrders.map((order) => order.waiter || order.orderedByWaiter || "");
    const fromStaff = users.filter((staff) => ["Waiter", "Cashier", "Bartender", "Bar Staff"].includes(staff.role)).map((staff) => staff.name);
    return Array.from(new Set([...fromStored, ...fromPending, ...fromStaff].filter(Boolean))).sort((a, b) => a.localeCompare(b));
  }, [readyOrders, storedReceipts, users]);
  const availableDates = reactExports.useMemo(() => {
    const keys = [...storedReceipts.map((row) => {
      const live = store.orders.find((order) => order.id === row.orderId);
      return receiptDateKey(row, live);
    }), ...readyOrders.map((order) => parseOrderDayKey(order)), dateKey()].filter((value) => Boolean(value));
    return Array.from(new Set(keys)).sort().reverse();
  }, [readyOrders, storedReceipts, store.orders]);
  const filtered = reactExports.useMemo(() => {
    const query = search.trim().toLowerCase();
    return storedReceipts.filter((row) => {
      const live = store.orders.find((order) => order.id === row.orderId);
      const dateKeyValue = receiptDateKey(row, live);
      if (waiterFilter !== "all" && row.waiter !== waiterFilter) return false;
      if (dateFilter && dateKeyValue !== dateFilter) return false;
      if (!query) return true;
      return row.orderNo.toLowerCase().includes(query) || row.receipt.receiptNumber.toLowerCase().includes(query) || row.ref.toLowerCase().includes(query) || row.waiter.toLowerCase().includes(query) || `${row.area} ${row.tableNumber}`.toLowerCase().includes(query);
    });
  }, [dateFilter, search, storedReceipts, store.orders, waiterFilter]);
  const receiptPayment = (row) => {
    const live = store.orders.find((order) => order.id === row.orderId);
    return {
      status: live ? displayPaymentStatus(live) : row.paymentStatus,
      payment: live?.payment ?? row.payment,
      total: row.receipt.grandTotal
    };
  };
  const paidRows = filtered.filter((row) => receiptPayment(row).status === "Paid");
  const unpaidRows = filtered.filter((row) => receiptPayment(row).status !== "Paid");
  const paidAmount = paidRows.reduce((sum, row) => sum + row.receipt.grandTotal, 0);
  const unpaidAmount = unpaidRows.reduce((sum, row) => sum + row.receipt.grandTotal, 0);
  const unpaidCount = unpaidRows.length;
  const totalWaiterChange = paidRows.reduce((sum, row) => {
    const payment = receiptPayment(row).payment;
    return sum + (payment?.changeAmount ?? 0) + (payment?.tipAmount ?? 0);
  }, 0);
  const waiterChangeRows = reactExports.useMemo(() => {
    const byWaiter = /* @__PURE__ */ new Map();
    paidRows.forEach((row) => {
      const payment = receiptPayment(row).payment;
      const waiter = payment?.collectedByWaiter || row.waiter || t("Unassigned", "ያልተመደበ");
      const current = byWaiter.get(waiter) ?? {
        waiter,
        change: 0,
        tip: 0,
        bills: 0
      };
      current.change += payment?.changeAmount ?? 0;
      current.tip += payment?.tipAmount ?? 0;
      current.bills += 1;
      byWaiter.set(waiter, current);
    });
    return Array.from(byWaiter.values()).sort((a, b) => b.change + b.tip - (a.change + a.tip));
  }, [paidRows, store.orders, t]);
  const waiterUnpaid = reactExports.useMemo(() => {
    const byWaiter = /* @__PURE__ */ new Map();
    const counted = /* @__PURE__ */ new Set();
    for (const order of store.orders) {
      const amount = orderOutstandingAmount(order);
      if (amount <= 0) continue;
      if (dateFilter) {
        const day = parseOrderDayKey(order);
        if (day !== dateFilter) continue;
      }
      counted.add(order.id);
      const waiter = order.waiter?.trim() || "Unassigned";
      const current = byWaiter.get(waiter) ?? {
        waiter,
        bills: 0,
        amount: 0
      };
      current.bills += 1;
      current.amount += amount;
      byWaiter.set(waiter, current);
    }
    for (const row of storedReceipts) {
      if (counted.has(row.orderId)) continue;
      const liveOrder = store.orders.find((order) => order.id === row.orderId);
      if (dateFilter && receiptDateKey(row, liveOrder) !== dateFilter) continue;
      const status = liveOrder ? displayPaymentStatus(liveOrder) : row.paymentStatus;
      if (status === "Paid" || status === "Refunded") continue;
      const waiter = (liveOrder?.waiter || row.waiter || "Unassigned").trim() || "Unassigned";
      const current = byWaiter.get(waiter) ?? {
        waiter,
        bills: 0,
        amount: 0
      };
      current.bills += 1;
      current.amount += row.receipt.grandTotal;
      byWaiter.set(waiter, current);
    }
    return Array.from(byWaiter.values()).sort((a, b) => b.amount - a.amount);
  }, [dateFilter, storedReceipts, store.orders]);
  const unpaidExpectedTotal = waiterUnpaid.reduce((sum, row) => sum + row.amount, 0);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  function openStored(row) {
    const order = store.orders.find((item) => item.id === row.orderId) ?? orderFromStoredReceipt(row);
    const receipt = order.receipt ?? row.receipt;
    setReceiptView({
      order: {
        ...order,
        receipt
      },
      receipt,
      reprint: receipt.printCount > 0
    });
  }
  function createReceiptsForFiltered() {
    const ids = pendingOrders.map((order) => order.id);
    if (ids.length === 0) return;
    setCreateError("");
    setCreatingId("bulk");
    try {
      const generatedBy = user?.name?.trim() || "Cashier";
      let created = 0;
      let lastOrder = null;
      let lastReceipt = null;
      for (const orderId of ids) {
        const order = store.orders.find((item) => item.id === orderId);
        const receipt = store.generateReceipt(orderId, {
          generatedBy
        });
        if (!receipt || !order) continue;
        created += 1;
        lastOrder = order;
        lastReceipt = receipt;
      }
      if (created === 0) {
        setCreateError(t("Order is not ready for receipt yet.", "ትዕዛዙ ለደረሰኝ እስካሁን አልተዘጋጀም።"));
        return;
      }
      if (lastOrder && lastReceipt) {
        setReceiptView({
          order: {
            ...lastOrder,
            receipt: lastReceipt,
            status: "RECEIPT_GENERATED",
            paymentStatus: "Unpaid",
            receiptNumber: lastReceipt.receiptNumber,
            receiptGeneratedAt: lastReceipt.generatedAt,
            receiptGeneratedBy: lastReceipt.generatedBy,
            total: lastReceipt.grandTotal
          },
          receipt: lastReceipt
        });
      }
      setTab("stored");
      setDateFilter(dateFilter || dateKey());
      setPage(1);
    } finally {
      setCreatingId(null);
    }
  }
  function createReceipt(orderId) {
    setCreateError("");
    setCreatingId(orderId);
    try {
      const order = store.orders.find((item) => item.id === orderId);
      const generatedBy = user?.name?.trim() || "Cashier";
      const receipt = store.generateReceipt(orderId, {
        generatedBy
      });
      if (!receipt || !order) {
        setCreateError(t("Order is not ready for receipt yet.", "ትዕዛዙ ለደረሰኝ እስካሁን አልተዘጋጀም።"));
        return;
      }
      setReceiptView({
        order: {
          ...order,
          receipt,
          status: "RECEIPT_GENERATED",
          paymentStatus: "Unpaid",
          receiptNumber: receipt.receiptNumber,
          receiptGeneratedAt: receipt.generatedAt,
          receiptGeneratedBy: receipt.generatedBy,
          total: receipt.grandTotal
        },
        receipt
      });
      setTab("stored");
      setDateFilter(parseOrderDayKey(order) ?? dateKeyFromDateTime(receipt.generatedAt) ?? dateKey());
      setPage(1);
    } finally {
      setCreatingId(null);
    }
  }
  function takePayment(row) {
    if (!canManageBills) return;
    const live = store.orders.find((order2) => order2.id === row.orderId);
    const order = live ? {
      ...live,
      receipt: live.receipt ?? row.receipt
    } : orderFromStoredReceipt(row);
    const status = displayPaymentStatus(order);
    if (status === "Paid" || status === "Refunded") {
      setReceiptView({
        order: {
          ...order,
          receipt: order.receipt ?? row.receipt
        },
        receipt: order.receipt ?? row.receipt
      });
      return;
    }
    setBillOrder(order);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Receipts", "ደረሰኞች") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("stored"), className: `h-9 px-4 rounded-full text-sm font-medium ${tab === "stored" ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground"}`, children: t("Stored receipts", "የተከማቹ ደረሰኞች") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setTab("create"), className: `h-9 px-4 rounded-full text-sm font-medium inline-flex items-center gap-1.5 ${tab === "create" ? "bg-ember text-ember-foreground" : "bg-card border border-border text-muted-foreground"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }),
        t("Create receipt", "ደረሰኝ ፍጠር"),
        readyOrders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-background/20 px-1.5 text-[10px]", children: readyOrders.length }) : null
      ] })
    ] }),
    tab === "create" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Orders ready for receipt", "ለደረሰኝ ዝግጁ ትዕዛዞች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: t("Filter by waiter and date, then generate & store.", "በአስተናጋጅ እና ቀን ያጣሩ፣ ከዚያ ፍጠሩ እና ያስቀምጡ።") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: pendingOrders.length === 0 || Boolean(creatingId), onClick: () => createReceiptsForFiltered(), className: "inline-flex h-9 items-center gap-1.5 rounded-lg bg-ember px-3 text-xs font-semibold text-ember-foreground disabled:opacity-40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-3.5" }),
          creatingId ? t("Saving…", "እየተቀመጠ…") : `${t("Generate & store all", "ሁሉንም ፍጠር እና አስቀምጥ")} (${pendingOrders.length})`
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Date", "ቀን") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: dateFilter || dateKey(), onChange: (event) => setDateFilter(event.target.value || dateKey()), className: "h-9 w-full rounded-lg border border-border bg-card px-3 text-sm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Waiter / staff", "አስተናጋጅ / ሰራተኛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: waiterFilter, onChange: (event) => setWaiterFilter(event.target.value), className: "h-9 w-full rounded-lg border border-border bg-card px-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: t("All waiters", "ሁሉም አስተናጋጆች") }),
            waiterOptions.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ] })
        ] })
      ] }),
      availableDates.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDateFilter(dateKey()), className: `rounded-full border px-2.5 py-1 text-xs ${(dateFilter || dateKey()) === dateKey() ? "border-ember bg-ember text-ember-foreground" : "border-border bg-card"}`, children: t("Today", "ዛሬ") }),
        availableDates.filter((day) => day !== dateKey()).slice(0, 7).map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDateFilter(day), className: `rounded-full border px-2.5 py-1 text-xs ${dateFilter === day ? "border-ember bg-ember text-ember-foreground" : "border-border bg-card"}`, children: day }, day))
      ] }) : null,
      createError ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: createError }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border text-left text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Order", "ትዕዛዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Table", "ጠረጴዛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Day", "ቀን") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Status", "ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Total", "ጠቅላላ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          pendingOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/70 last:border-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: order.orderNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: order.ref })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: order.waiter || order.orderedByWaiter || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5", children: [
              order.area,
              " ",
              order.tableNumber
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-xs text-muted-foreground", children: parseOrderDayKey(order) || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: order.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right font-mono font-semibold", children: formatETB(order.total) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: creatingId === order.id || creatingId === "bulk", onClick: () => createReceipt(order.id), className: "inline-flex h-8 items-center gap-1.5 rounded-md bg-ember px-2.5 text-xs font-semibold text-ember-foreground disabled:opacity-40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-3.5" }),
              creatingId === order.id ? t("Saving…", "እየተቀመጠ…") : t("Generate & store", "ፍጠር እና አስቀምጥ")
            ] }) })
          ] }, order.id)),
          pendingOrders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-3 py-10 text-center text-sm text-muted-foreground", children: t("No orders for this waiter / date", "ለዚህ አስተናጋጅ / ቀን ትዕዛዞች የሉም") }) })
        ] })
      ] }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Bills paid", "የተከፈሉ ሂሳቦች"), value: `${paidRows.length}`, tone: "teff", icon: "BadgeCheck" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Paid total", "የተከፈለ ጠቅላላ"), value: formatETB(paidAmount), tone: "teff", icon: "Wallet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Bills not paid", "ያልተከፈሉ ሂሳቦች"), value: `${unpaidCount}`, tone: "destructive", icon: "CircleAlert" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Unpaid total", "ያልተከፈለ ጠቅላላ"), value: formatETB(unpaidAmount), tone: "gold", icon: "Receipt" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Waiter change / tip", "የአስተናጋጅ ተመላሽ / ጥቅማጥቅም"), value: formatETB(totalWaiterChange), tone: "ember", icon: "HandCoins" })
      ] }),
      waiterUnpaid.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-x-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("Amount expected from waiters", "ከአስተናጋጆች የሚጠበቀው መጠን") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: formatETB(unpaidExpectedTotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-y border-border text-left text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Waiter", "አስተናጋጅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Unpaid bills", "ያልተከፈሉ ሂሳቦች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Amount expected", "የሚጠበቀው መጠን") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: waiterUnpaid.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/70 last:border-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium", children: row.waiter === "Unassigned" ? t("Unassigned", "ያልተመደበ") : row.waiter }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: row.bills }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono font-semibold", children: formatETB(row.amount) })
          ] }, row.waiter)) })
        ] })
      ] }) : null,
      waiterChangeRows.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-x-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-sm font-semibold", children: t("Change / tip by waiter", "ተመላሽ / ጥቅማጥቅም በአስተናጋጅ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-y border-border text-left text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Waiter", "አስተናጋጅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Paid bills", "የተከፈሉ ሂሳቦች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Change", "ተመላሽ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Tip", "ጥቅማጥቅም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Total", "ጠቅላላ") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: waiterChangeRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/70 last:border-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium", children: row.waiter }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: row.bills }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: formatETB(row.change) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: formatETB(row.tip) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono font-semibold", children: formatETB(row.change + row.tip) })
          ] }, row.waiter)) })
        ] })
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2 xl:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Date", "ቀን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: dateFilter, onChange: (event) => {
              setDateFilter(event.target.value);
              setPage(1);
            }, className: "h-9 w-full rounded-lg border border-border bg-card px-3 text-sm" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Waiter / staff", "አስተናጋጅ / ሰራተኛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: waiterFilter, onChange: (event) => {
              setWaiterFilter(event.target.value);
              setPage(1);
            }, className: "h-9 w-full rounded-lg border border-border bg-card px-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: t("All waiters", "ሁሉም አስተናጋጆች") }),
              waiterOptions.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "space-y-1 sm:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Search", "ፈልግ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: search, onChange: (event) => {
                setSearch(event.target.value);
                setPage(1);
              }, placeholder: t("Receipt no, order no, table...", "ደረሰኝ ቁጥር፣ ትዕዛዝ፣ ጠረጴዛ..."), className: "h-9 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm" })
            ] })
          ] })
        ] }),
        availableDates.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
            setDateFilter("");
            setPage(1);
          }, className: `rounded-full border px-2.5 py-1 text-xs ${!dateFilter ? "border-ember bg-ember text-ember-foreground" : "border-border bg-card"}`, children: t("All dates", "ሁሉም ቀናት") }),
          availableDates.slice(0, 7).map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
            setDateFilter(day);
            setPage(1);
          }, className: `rounded-full border px-2.5 py-1 text-xs ${dateFilter === day ? "border-ember bg-ember text-ember-foreground" : "border-border bg-card"}`, children: day }, day))
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-x-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border text-left text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Receipt", "ደረሰኝ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Order", "ትዕዛዝ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Generated", "ተፈጥሯል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Waiter", "አስተናጋጅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Table", "ጠረጴዛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Total", "ጠቅላላ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-medium", children: t("Change / Tip", "ተመላሽ / ጥቅማጥቅም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium", children: t("Payment", "ክፍያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 font-medium" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            pageRows.map((row) => {
              const liveOrder = store.orders.find((order) => order.id === row.orderId);
              const paymentLabel = liveOrder ? displayPaymentStatus(liveOrder) : row.paymentStatus;
              const payment = liveOrder?.payment ?? row.payment;
              const changeOrTip = (payment?.changeAmount ?? 0) + (payment?.tipAmount ?? 0);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/70 last:border-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-xs", children: row.receipt.receiptNumber }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: row.orderNo }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: row.ref })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: row.receipt.generatedAt }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: row.receipt.generatedBy })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: row.waiter }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5", children: [
                  row.area,
                  " ",
                  row.tableNumber
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right font-mono font-semibold", children: formatETB(row.receipt.grandTotal) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right font-mono text-xs", children: changeOrTip > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: formatETB(changeOrTip) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: (payment?.tipAmount ?? 0) > 0 ? t("Tip", "ጥቅማጥቅም") : t("Change", "ተመላሽ") })
                ] }) : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: paymentStatusTone(paymentLabel), children: paymentLabel }),
                  row.returnReason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 text-xs text-destructive", children: [
                    t("Returned", "ተመላሽ"),
                    ": ",
                    row.returnReason
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                  canManageBills && liveOrder && paymentLabel !== "Paid" && paymentLabel !== "Refunded" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => takePayment(row), className: "inline-flex h-8 items-center gap-1.5 rounded-md bg-ember px-2.5 text-xs font-semibold text-ember-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-3.5" }),
                    t("Take payment", "ክፍያ ፈጽም")
                  ] }) : null,
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openStored(row), className: "inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium hover:bg-surface-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-3.5" }),
                    t("View", "ይመልከቱ")
                  ] })
                ] }) })
              ] }, row.id);
            }),
            pageRows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 9, className: "px-3 py-10 text-center text-sm text-muted-foreground", children: t("No receipts", "ደረሰኞች የሉም") }) })
          ] })
        ] }),
        filtered.length > PAGE_SIZE ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-t border-border px-3 py-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t("Page", "ገጽ"),
            " ",
            currentPage,
            " / ",
            pageCount
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: currentPage <= 1, onClick: () => setPage((value) => Math.max(1, value - 1)), className: "rounded-md border border-border px-2 py-1 disabled:opacity-40", children: t("Prev", "ቀዳሚ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: currentPage >= pageCount, onClick: () => setPage((value) => Math.min(pageCount, value + 1)), className: "rounded-md border border-border px-2 py-1 disabled:opacity-40", children: t("Next", "ቀጣይ") })
          ] })
        ] }) : null
      ] })
    ] }),
    billOrder && canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsx(BillDialog, { order: billOrder, cashierName: user?.name ?? "Cashier", onClose: () => setBillOrder(null), onReceipt: (order, receipt, reprint) => setReceiptView({
      order,
      receipt,
      reprint
    }), onPaid: (order) => {
      if (order.receipt) setReceiptView({
        order,
        receipt: order.receipt
      });
      setBillOrder(null);
    }, onSkippedStock: (items) => setSkippedStockItems(items) }) : null,
    receiptView ? /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptDialog, { view: receiptView, onClose: () => setReceiptView(null) }) : null,
    skippedStockItems.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: t("Stock not deducted", "ክምችት አልተቀነሰም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: skippedStockItems.join(", ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSkippedStockItems([]), className: "size-6 grid place-items-center rounded-md hover:bg-gold/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }) })
    ] }) }) : null
  ] });
}
export {
  ReceiptsPage as component
};
