import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { aO as Play, q as Calculator, p as Icons, aF as Wallet, e as ClipboardList, ah as CircleCheck, X } from "../_libs/lucide-react.mjs";
import { u as useStore, l as useStockManagementModule, a as useAuth, a6 as useT, C as isFinalOrderStatus, b9 as displayPaymentStatus, a1 as filterPaymentsByDate, a4 as groupPaymentsByHour, bd as groupPaymentsByDate, P as PageHeader, G as Chip, F as Card, L as formatETB, D as Stat, K as showSuccess, be as openPosShiftSession, a_ as buildOrderTimeline, p as dateKey, bf as buildPosShiftClosePack, bg as OPERATIONAL_STOCK_LOCATIONS, bh as closePosShiftSession } from "./router-Vb911OjB.mjs";
import "../_libs/sonner.mjs";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, P as PieChart, c as Pie, b as Cell } from "../_libs/recharts.mjs";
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
const STATUS_TONE$1 = {
  Settled: "teff",
  Pending: "gold",
  Void: "destructive"
};
function PaymentDrawer({ payment, order, onClose }) {
  const t = useT();
  if (!payment) return null;
  const timeline = order ? buildOrderTimeline(order) : [];
  const receipt = order?.receipt;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "absolute inset-0 bg-foreground/40 backdrop-blur-sm", onClick: onClose, "aria-label": t("Close", "Close") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-border bg-card shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Payment detail", "የክፍያ ዝርዝር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: payment.receiptNumber ?? payment.ref })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-4 overflow-y-auto p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-border p-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 font-semibold", children: t("General", "አጠቃላይ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Method", "ዘዴ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: payment.method })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Status", "ሁኔታ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: STATUS_TONE$1[payment.status] ?? "muted", children: payment.status }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Table", "ጠረጴዛ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: payment.table })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Amount", "መጠን") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono font-semibold", children: formatETB(payment.amount) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Received", "የተቀበለ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(payment.amountReceived ?? payment.amount) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Change", "ቀሪ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(payment.changeAmount ?? 0) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: payment.collectedByWaiter ?? "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Cashier", "ካሸር") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: payment.receivedByCashier ?? payment.cashier })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Closed by", "የተዘጋ በ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: payment.closedByCashier ?? payment.cashier })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Time", "ሰዓት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-xs", children: payment.paymentReceivedAt ?? payment.time })
            ] })
          ] })
        ] }),
        order && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-border p-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: t("Order lines", "የትዕዛዝ መስመሮች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: displayPaymentStatus(order) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                item.qty,
                "× ",
                item.name
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(item.qty * (item.unitPrice ?? 0)) })
            ] }, item.id)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex justify-between border-t border-dashed border-border pt-2 font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Order total", "የትዕዛዝ ጠቅላላ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(order.total) })
            ] })
          ] }),
          receipt && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-border p-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 font-semibold", children: t("Receipt breakdown", "የደረሰኝ ብልድ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "space-y-1.5 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Subtotal", "ንዑስ ድምር") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(receipt.subtotal) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("VAT", "VAT") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(receipt.vat) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: t("Service", "አገልግሎት") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(receipt.serviceCharge) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-t border-dashed border-border pt-2 font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: t("Grand total", "ጠቅላላ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(receipt.grandTotal) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-border p-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 font-semibold", children: t("Timeline", "የጊዜ መስመር") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-2", children: timeline.map((event, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 size-1.5 shrink-0 rounded-full bg-ember" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: event.label }),
                event.at ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: event.at }) : null,
                event.user ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: event.user }) : null
              ] })
            ] }, `${event.label}-${index}`)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        order ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/app/orders",
            className: "inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-card text-sm font-medium hover:bg-surface-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-4" }),
              t("Open order", "ትዕዛዝ ክፈት")
            ]
          }
        ) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/app/pos",
            className: "inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-ember text-ember-foreground text-sm font-semibold",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-4" }),
              t("Go to POS", "ወደ POS")
            ]
          }
        )
      ] }) })
    ] })
  ] });
}
const TABS = [
  { id: "overview", label: ["Overview", "አጠቃላይ እይታ"], icon: "LayoutDashboard" },
  { id: "transactions", label: ["Transactions", "ግብይቶች"], icon: "ReceiptText" },
  { id: "pending", label: ["Pending", "በመጠባበቅ ላይ"], icon: "Clock3" },
  { id: "partial", label: ["Partial", "በከፊል"], icon: "CircleDotDashed" },
  { id: "refunds", label: ["Refunds", "ተመላሽ"], icon: "Undo2" },
  { id: "voids", label: ["Voids", "ስረዛዎች"], icon: "Ban" },
  { id: "reconciliation", label: ["Reconciliation", "ማስታረቅ"], icon: "Scale" },
  { id: "shift", label: ["Shift Settlement", "የሽፍት ማጠናቀቂያ"], icon: "BriefcaseBusiness" },
  { id: "analytics", label: ["Analytics", "ትንታኔ"], icon: "ChartNoAxesCombined" }
];
function PaymentsShell({
  tabs,
  defaultTab = "overview",
  activeTab,
  onTabChange
}) {
  const t = useT();
  const [internalTab, setInternalTab] = reactExports.useState(defaultTab);
  const selectedTab = activeTab ?? internalTab;
  function selectTab(tab) {
    if (activeTab === void 0) setInternalTab(tab);
    onTabChange?.(tab);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 overflow-x-auto rounded-xl border border-border bg-card p-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-w-max gap-1", role: "tablist", "aria-label": t("Payments workspace", "የክፍያ የስራ ቦታ"), children: TABS.map((tab) => {
      const Icon = Icons[tab.icon];
      const selected = selectedTab === tab.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": selected,
          onClick: () => selectTab(tab.id),
          className: `h-10 rounded-lg px-3 text-sm font-medium inline-flex items-center gap-2 transition-colors ${selected ? "bg-foreground text-background shadow-sm" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4" }),
            t(tab.label[0], tab.label[1])
          ]
        },
        tab.id
      );
    }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "tabpanel", className: "min-w-0", children: tabs[selectedTab] ?? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "surface-card p-8 text-center text-sm text-muted-foreground", children: t("No content is available for this tab.", "ለዚህ ትር ይዘት የለም።") }) })
  ] });
}
const STATUS_TONE = {
  Settled: "teff",
  Pending: "gold",
  Void: "destructive"
};
const METHOD_ICONS = {
  Telebirr: "Smartphone",
  "CBE Birr": "Smartphone",
  Cash: "Banknote",
  Card: "CreditCard",
  Mixed: "WalletCards"
};
const VAT_RATE = 0.15;
const SERVICE_CHARGE_RATE = 0.1;
const PAYMENTS_PAGE_SIZE = 10;
const CHART_COLORS = ["#c45c26", "#2f6f4e", "#b8860b", "#4a5568", "#7c3aed", "#0ea5e9"];
function paidAmount(payment) {
  return payment.amountReceived ?? payment.amount;
}
function paymentStatusLabel(status, t) {
  if (status === "Settled") return t("Settled", "ተጠናቅቋል");
  if (status === "Pending") return t("Pending", "በመጠባበቅ ላይ");
  return t("Void", "የተሰረዘ");
}
function paymentMethodLabel(method, t) {
  if (method === "Telebirr") return t("Telebirr", "ቴሌብር");
  if (method === "CBE Birr") return t("CBE Birr", "ሲቢኢ ብር");
  if (method === "Cash") return t("Cash", "ጥሬ ገንዘብ");
  if (method === "Mixed") return t("Mixed", "ድብልቅ");
  return method;
}
function estimateReceiptParts(total) {
  const subtotal = total / (1 + VAT_RATE + SERVICE_CHARGE_RATE);
  return {
    subtotal,
    vat: subtotal * VAT_RATE,
    service: subtotal * SERVICE_CHARGE_RATE
  };
}
function Payments() {
  const store = useStore();
  const stockModule = useStockManagementModule();
  const {
    user
  } = useAuth();
  const t = useT();
  const payments = store.payments;
  const [filter, setFilter] = reactExports.useState("All");
  const [showCashUp, setShowCashUp] = reactExports.useState(false);
  const [search, setSearch] = reactExports.useState("");
  const [methodFilter, setMethodFilter] = reactExports.useState("ALL");
  const [page, setPage] = reactExports.useState(1);
  const [selectedPaymentId, setSelectedPaymentId] = reactExports.useState(null);
  const settled = payments.filter((payment) => payment.status === "Settled");
  const voided = payments.filter((payment) => payment.status === "Void");
  const pendingPayments = payments.filter((payment) => payment.status === "Pending");
  const waitingReceipts = store.orders.filter((order) => order.receipt && order.paymentStatus !== "Paid" && !isFinalOrderStatus(order.status));
  const partialOrders = store.orders.filter((order) => displayPaymentStatus(order) === "Partially Paid");
  const refundOrders = store.orders.filter((order) => order.status === "RETURNED" || Boolean(order.returnedAt));
  const voidOrders = store.orders.filter((order) => order.status === "CANCELLED" || Boolean(order.voidRequestedAt));
  const waitingTotal = waitingReceipts.reduce((sum, order) => sum + (order.receipt?.grandTotal ?? order.total), 0);
  const totalSettled = settled.reduce((sum, payment) => sum + payment.amount, 0);
  const cashPayments = settled.filter((payment) => payment.method === "Cash");
  const cashDrawer = cashPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const cashReceived = cashPayments.reduce((sum, payment) => sum + paidAmount(payment), 0);
  const cashChange = cashPayments.reduce((sum, payment) => sum + (payment.changeAmount ?? 0), 0);
  const digitalSales = settled.filter((payment) => payment.method !== "Cash").reduce((sum, payment) => sum + payment.amount, 0);
  const methodBreakdown = settled.reduce((acc, payment) => {
    acc[payment.method] = (acc[payment.method] ?? 0) + payment.amount;
    return acc;
  }, {});
  const receiptByOrderId = new Map(store.orders.map((order) => [order.id, order.receipt]));
  const orderById = new Map(store.orders.map((order) => [order.id, order]));
  const receiptTotals = settled.reduce((acc, payment) => {
    const receipt = payment.orderId ? receiptByOrderId.get(payment.orderId) : void 0;
    if (receipt) {
      acc.subtotal += receipt.subtotal;
      acc.vat += receipt.vat;
      acc.service += receipt.serviceCharge;
    } else {
      const estimate = estimateReceiptParts(payment.amount);
      acc.subtotal += estimate.subtotal;
      acc.vat += estimate.vat;
      acc.service += estimate.service;
    }
    return acc;
  }, {
    subtotal: 0,
    vat: 0,
    service: 0
  });
  const selectedPayment = selectedPaymentId ? payments.find((payment) => payment.id === selectedPaymentId) ?? null : null;
  const selectedOrder = selectedPayment?.orderId ? orderById.get(selectedPayment.orderId) : void 0;
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const todayPayments = filterPaymentsByDate(payments, today);
  const hourlyChart = groupPaymentsByHour(todayPayments.filter((payment) => payment.status === "Settled"));
  const dailyChart = groupPaymentsByDate(settled).slice(-7).map((row) => ({
    label: row.key.slice(5),
    value: row.revenue
  }));
  const methodChart = Object.entries(methodBreakdown).map(([name, value]) => ({
    name,
    value
  }));
  const openShift = stockModule.posShiftSessions.find((session) => session.status === "Open");
  function settle(id) {
    store.setPayments(payments.map((payment) => payment.id === id ? {
      ...payment,
      status: "Settled"
    } : payment));
    showSuccess(t("Payment settled successfully.", "ክፍያው በትክክል ተጠናቋል።"));
  }
  function voidPay(id) {
    store.setPayments(payments.map((payment) => payment.id === id ? {
      ...payment,
      status: "Void"
    } : payment));
    showSuccess(t("Payment voided successfully.", "ክፍያው በትክክል ተሰርዟል።"));
  }
  const filteredPayments = reactExports.useMemo(() => {
    const query = search.trim().toLowerCase();
    return payments.filter((payment) => {
      const matchesStatus = filter === "All" ? true : payment.status === filter;
      const matchesMethod = methodFilter === "ALL" ? true : payment.method === methodFilter;
      const matchesSearch = !query || [payment.receiptNumber ?? payment.ref, payment.table, payment.cashier, payment.collectedByWaiter ?? "", payment.receivedByCashier ?? "", payment.closedByCashier ?? "", payment.method].some((value) => value.toLowerCase().includes(query));
      return matchesStatus && matchesMethod && matchesSearch;
    });
  }, [filter, methodFilter, payments, search]);
  const methodOptions = reactExports.useMemo(() => Array.from(new Set(payments.map((payment) => payment.method))), [payments]);
  const pageCount = Math.max(1, Math.ceil(filteredPayments.length / PAYMENTS_PAGE_SIZE));
  const activePage = Math.min(page, pageCount);
  const pagedPayments = reactExports.useMemo(() => filteredPayments.slice((activePage - 1) * PAYMENTS_PAGE_SIZE, activePage * PAYMENTS_PAGE_SIZE), [activePage, filteredPayments]);
  reactExports.useEffect(() => {
    setPage(1);
  }, [filter, methodFilter, search]);
  reactExports.useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);
  function openShiftSession() {
    if (!user) return;
    if (openShift) {
      showSuccess(t("A shift is already open.", "አንድ ሽፍት አስቀድሞ ክፍት ነው።"));
      return;
    }
    const session = openPosShiftSession({
      openedBy: user.name,
      balances: stockModule.balances,
      notes: "POS shift opening snapshot"
    });
    stockModule.savePosShiftSession(session);
    showSuccess(t("Shift opened with department stock snapshot.", "ሽፍት በክፍል ክምችት ቅጽበታዊ ምስል ተከፍቷል።"));
  }
  function closeCashUp(pack) {
    setShowCashUp(false);
    if (pack) {
      const closedAt = (/* @__PURE__ */ new Date()).toISOString();
      const businessDate = pack.date || dateKey();
      const departments = pack.consumptionByDepartment.length > 0 ? pack.consumptionByDepartment : OPERATIONAL_STOCK_LOCATIONS.map((location) => ({
        location,
        quantity: 0,
        value: 0
      }));
      for (const dept of departments) {
        stockModule.saveClosing({
          id: `close-${pack.id}-${dept.location}`,
          date: businessDate,
          location: dept.location,
          openingStock: 0,
          stockReceived: 0,
          salesDeduction: dept.quantity,
          wasteDamage: 0,
          manualAdjustment: 0,
          closingStock: 0,
          difference: 0,
          createdBy: pack.closedBy,
          closedAt,
          notes: `Shift close pack ${pack.id}: sales ${pack.salesTotal}, voids ${pack.voidCount}, wastage ${pack.wastageValue}, blocked sales ${pack.negativeStockAttempts}`
        });
      }
      const currentOpen = stockModule.posShiftSessions.find((session) => session.status === "Open");
      if (currentOpen) {
        stockModule.savePosShiftSession(closePosShiftSession(currentOpen, pack.closedBy, pack));
      } else {
        const opened = openPosShiftSession({
          openedBy: pack.closedBy,
          balances: stockModule.balances,
          notes: "Auto-opened at cash-up"
        });
        stockModule.savePosShiftSession(closePosShiftSession(opened, pack.closedBy, pack));
      }
    }
    showSuccess(t("Cash-up closed successfully. Today's sales reset on all dashboards.", "የቀን መዝጊያው በትክክል ተጠናቋል። የዛሬ ሽያጭ በሁሉም ዳሽቦርዶች ተቀይሯል።"));
  }
  function renderLedgerTable(rows, emptyMessage) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[1180px] text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Receipt / time", "ደረሰኝ / ሰዓት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Table", "ጠረጴዛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Method", "ዘዴ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Bill total", "ሂሳብ ጠቅላላ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Customer paid", "ደንበኛ የከፈለው") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Change", "ቀሪ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Collected by waiter", "በአገልጋይ የተሰበሰበ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Received by cashier", "በካሸር የተቀበለ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Closed by", "የተዘጋ በ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Status", "ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((payment) => {
          const iconName = METHOD_ICONS[payment.method] ?? "Wallet";
          const Icon = Icons[iconName];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-surface-2/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setSelectedPaymentId(payment.id), className: "text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs font-semibold text-ember hover:underline", children: payment.receiptNumber ?? payment.ref }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: payment.paymentReceivedAt ?? payment.time })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-sm", children: payment.table }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              Icon && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: paymentMethodLabel(payment.method, t) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono font-semibold", children: formatETB(payment.amount) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: formatETB(paidAmount(payment)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: formatETB(payment.changeAmount ?? 0) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: payment.collectedByWaiter ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: t("Missing", "ይጎድላል") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: payment.receivedByCashier ?? payment.cashier }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: payment.closedByCashier ?? payment.cashier }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: STATUS_TONE[payment.status] ?? "muted", children: paymentStatusLabel(payment.status, t) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
              payment.status === "Pending" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => settle(payment.id), className: "h-7 rounded-md bg-teff/10 px-2 text-xs font-medium text-teff hover:bg-teff/20", children: t("Settle", "አጠናቅቅ") }),
              payment.status === "Settled" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => voidPay(payment.id), className: "h-7 rounded-md px-2 text-xs text-muted-foreground hover:bg-destructive/5 hover:text-destructive", children: t("Void", "ሰርዝ") })
            ] }) })
          ] }, payment.id);
        }) })
      ] }) }),
      rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-10 text-center text-sm text-muted-foreground", children: emptyMessage })
    ] });
  }
  function renderOrderQueue(orders, emptyMessage, actionLabel) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-0 overflow-hidden", children: orders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: orders.map((order) => {
      const receipt = order.receipt;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-3 px-5 py-3 text-sm md:grid-cols-[1.3fr_1fr_1fr_auto]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: receipt?.receiptNumber ?? order.orderNo }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            order.status,
            " · ",
            displayPaymentStatus(order)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
            order.area,
            " ",
            order.tableNumber
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            t("Waiter", "አገልጋይ"),
            ": ",
            order.waiter
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: formatETB(receipt?.grandTotal ?? order.total) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-ember px-3 text-xs font-semibold text-ember-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-3.5" }),
            " ",
            t(actionLabel[0], actionLabel[1])
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-3.5" }),
            " ",
            t("Orders", "ትዕዛዞች")
          ] })
        ] })
      ] }, order.id);
    }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 px-5 py-8 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4 text-teff" }),
      " ",
      emptyMessage
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Payments Ops Center", "የክፍያ ክወና ማዕከል"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      openShift ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "teff", children: [
        t("Shift open", "ሽፍት ክፍት"),
        " · ",
        openShift.openedBy
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: openShiftSession, className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "size-4" }),
        " ",
        t("Open shift", "ሽፍት ክፈት")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setShowCashUp(true), className: "inline-flex min-h-11 items-center gap-2 rounded-lg bg-ember px-4 text-sm font-medium text-ember-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "size-4" }),
        " ",
        t("Cash-up", "የቀን መዝጊያ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentsShell, { tabs: {
      overview: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 md:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Paid receipts", "የተከፈሉ ደረሰኞች"), value: formatETB(totalSettled), tone: "teff", icon: "CheckCircle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Awaiting payment", "ክፍያ ይጠብቃል"), value: formatETB(waitingTotal), tone: "gold", icon: "Clock" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Cash drawer", "የገንዘብ ሳጥን"), value: formatETB(cashDrawer), tone: "ember", icon: "Banknote" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Change given", "የተመለሰ ቀሪ"), value: formatETB(cashChange), icon: "RefreshCcw" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display font-semibold", children: t("Generated receipts awaiting payment", "ክፍያ የሚጠብቁ ደረሰኞች") }),
            renderOrderQueue(waitingReceipts.slice(0, 5), t("No receipts", "ደረሰኞች የሉም"), ["Take payment", "ክፍያ ይቀበሉ"])
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display font-semibold", children: t("By method", "በዘዴ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto h-52 w-full max-w-[260px]", children: methodChart.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pie, { data: methodChart, dataKey: "value", nameKey: "name", innerRadius: 48, outerRadius: 78, paddingAngle: 2, children: methodChart.map((entry, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: CHART_COLORS[index % CHART_COLORS.length] }, entry.name)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { formatter: (value) => formatETB(Number(value)) })
            ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-full place-items-center text-sm text-muted-foreground", children: t("No payments", "ክፍያዎች የሉም") }) })
          ] })
        ] })
      ] }),
      transactions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 md:grid-cols-2 xl:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "xl:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Search ledger", "መዝገቡን ፈልግ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: search, onChange: (event) => setSearch(event.target.value), className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Method", "ዘዴ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: methodFilter, onChange: (event) => setMethodFilter(event.target.value), className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "ALL", children: t("All methods", "ሁሉም ዘዴዎች") }),
              methodOptions.map((method) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: method, children: paymentMethodLabel(method, t) }, method))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Matched rows", "የተገኙ መስመሮች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: String(filteredPayments.length), disabled: true, className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm opacity-70" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: ["All", "Settled", "Pending", "Void"].map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(option), className: `h-9 rounded-full px-4 text-sm font-medium transition-colors ${filter === option ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`, children: t(option, option === "All" ? "ሁሉም" : option === "Settled" ? "ተጠናቋል" : option === "Pending" ? "በመጠባበቅ ላይ" : "የተሰረዘ") }, option)) }),
        renderLedgerTable(pagedPayments, t("No transactions", "ግብይቶች የሉም")),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
            "Showing ",
            filteredPayments.length === 0 ? 0 : (activePage - 1) * PAYMENTS_PAGE_SIZE + 1,
            "-",
            Math.min(activePage * PAYMENTS_PAGE_SIZE, filteredPayments.length),
            " of ",
            filteredPayments.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPage(Math.max(1, activePage - 1)), disabled: activePage <= 1, className: "h-8 rounded-lg border border-border bg-card px-3 disabled:opacity-50", children: "Prev" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[88px] text-center text-muted-foreground", children: [
              "Page ",
              activePage,
              " / ",
              pageCount
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPage(Math.min(pageCount, activePage + 1)), disabled: activePage >= pageCount, className: "h-8 rounded-lg border border-border bg-card px-3 disabled:opacity-50", children: "Next" })
          ] })
        ] })
      ] }),
      pending: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 md:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Pending receipts", "በመጠባበቅ ደረሰኞች"), value: String(waitingReceipts.length), tone: "gold", icon: "Clock" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Outstanding", "ቀሪ"), value: formatETB(waitingTotal), tone: "ember", icon: "Wallet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Ledger pending", "መዝገብ በመጠባበቅ"), value: String(pendingPayments.length), icon: "ReceiptText" })
        ] }),
        renderOrderQueue(waitingReceipts, t("No receipts", "ደረሰኞች የሉም"), ["Take payment", "ክፍያ ይቀበሉ"])
      ] }),
      partial: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Partially paid orders", "በከፊል የተከፈሉ"), value: String(partialOrders.length), tone: "gold", icon: "CircleDotDashed" }),
        renderOrderQueue(partialOrders, t("No orders", "ትዕዛዞች የሉም"), ["Complete payment", "ክፍያ አጠናቅቅ"])
      ] }),
      refunds: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Return orders", "የተመለሱ ትዕዛዞች"), value: String(refundOrders.length), tone: "gold", icon: "Undo2" }),
        renderOrderQueue(refundOrders, t("No orders", "ትዕዛዞች የሉም"), ["Review in Orders", "ከትዕዛዞች ይመልከቱ"])
      ] }),
      voids: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Void / cancelled orders", "የተሰረዙ ትዕዛዞች"), value: String(voidOrders.length), tone: "destructive", icon: "Ban" }),
        renderOrderQueue(voidOrders, t("No orders", "ትዕዛዞች የሉም"), ["Review in Orders", "ከትዕዛዞች ይመልከቱ"])
      ] }),
      reconciliation: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display font-semibold", children: t("Cash drawer", "የገንዘብ ሳጥን") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Cash bills", "የገንዘብ ብልቶች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(cashDrawer) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Cash received", "የተቀበለ ገንዘብ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(cashReceived) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Change given", "የተመለሰ ቀሪ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(cashChange) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3 border-t border-dashed border-border pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: t("Expected drawer", "የሚጠበቀው ሳጥን") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(cashReceived - cashChange) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Digital settled", "ዲጂታል የተዘጋ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(digitalSales) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setShowCashUp(true), className: "mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-ember text-sm font-semibold text-ember-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "size-4" }),
            " ",
            t("Run cash-up", "የቀን መዝጊያ አሂድ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display font-semibold", children: t("VAT & service estimate", "የVAT እና አገልግሎት ግምት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Sales subtotal", "የሽያጭ ንዑስ ድምር") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(receiptTotals.subtotal) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("VAT 15%", "VAT 15%") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(receiptTotals.vat) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Service charge", "የአገልግሎት ክፍያ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(receiptTotals.service) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3 border-t border-dashed border-border pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: t("Paid total", "የተከፈለ ጠቅላላ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(totalSettled) })
            ] })
          ] })
        ] })
      ] }),
      shift: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 md:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Open shifts", "ክፍት ሽፍቶች"), value: String(stockModule.posShiftSessions.filter((session) => session.status === "Open").length), tone: openShift ? "gold" : "teff", icon: "BriefcaseBusiness" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Closed shifts", "የተዘጉ ሽፍቶች"), value: String(stockModule.posShiftSessions.filter((session) => session.status === "Closed").length), icon: "CheckCircle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Voided ledger rows", "የተሰረዙ መስመሮች"), value: String(voided.length), tone: "destructive", icon: "Ban" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
          stockModule.posShiftSessions.map((session) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 px-5 py-3 text-sm md:grid-cols-[1.2fr_1fr_1fr_auto]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: session.id }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                session.openedAt,
                " · ",
                session.openedBy
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: session.status === "Open" ? "gold" : "teff", children: session.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono", children: formatETB(session.closePack?.salesTotal ?? 0) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowCashUp(true), className: "inline-flex h-8 items-center justify-center rounded-lg border border-border bg-card px-3 text-xs font-medium", children: t("Close shift", "ሽፍት ዝጋ") })
          ] }, session.id)),
          stockModule.posShiftSessions.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-8 text-sm text-muted-foreground", children: t("No shifts", "ሽፍቶች የሉም") })
        ] }) })
      ] }),
      analytics: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display font-semibold", children: t("Today's payments by hour", "የዛሬ ክፍያዎች በሰዓት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-56", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: hourlyChart, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "h", tick: {
              fontSize: 11
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
              fontSize: 11
            }, width: 48 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { formatter: (value) => formatETB(Number(value)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "sales", fill: "#c45c26", radius: [4, 4, 0, 0] })
          ] }) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display font-semibold", children: t("Settled payments (7 days)", "የተዘጉ ክፍያዎች (7 ቀናት)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-56", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: dailyChart, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "label", tick: {
              fontSize: 11
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
              fontSize: 11
            }, width: 48 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { formatter: (value) => formatETB(Number(value)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "value", fill: "#2f6f4e", radius: [4, 4, 0, 0] })
          ] }) }) })
        ] })
      ] })
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentDrawer, { payment: selectedPayment, order: selectedOrder, onClose: () => setSelectedPaymentId(null) }),
    showCashUp && /* @__PURE__ */ jsxRuntimeExports.jsx(CashUpModal, { payments, orders: store.orders, ledger: stockModule.ledger, reservations: stockModule.posReservations, negativeSaleAttempts: stockModule.posNegativeSaleAttempts, closedBy: user?.name || "Cashier", onClose: closeCashUp })
  ] });
}
function CashUpModal({
  payments,
  orders,
  ledger,
  reservations,
  negativeSaleAttempts = [],
  closedBy,
  onClose
}) {
  const [counted, setCounted] = reactExports.useState(0);
  const t = useT();
  const today = dateKey();
  const pack = reactExports.useMemo(() => buildPosShiftClosePack({
    date: today,
    closedBy,
    orders,
    payments,
    ledger,
    posReservations: reservations,
    negativeSaleAttempts
  }), [closedBy, ledger, negativeSaleAttempts, orders, payments, reservations, today]);
  const cashPayments = payments.filter((payment) => payment.method === "Cash" && payment.status === "Settled");
  const cashReceived = cashPayments.reduce((sum, payment) => sum + paidAmount(payment), 0);
  const changeGiven = cashPayments.reduce((sum, payment) => sum + (payment.changeAmount ?? 0), 0);
  const expectedCash = cashReceived - changeGiven;
  const digitalSales = payments.filter((payment) => payment.method !== "Cash" && payment.status === "Settled").reduce((sum, payment) => sum + payment.amount, 0);
  const diff = counted - expectedCash;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-h-[90vh] w-full max-w-lg overflow-y-auto !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("End-of-shift Cash-up", "የሽፍት መጨረሻ መዝጊያ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onClose(), className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 space-y-2 rounded-xl bg-surface-2 p-4 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Cash received", "የተቀበለ ገንዘብ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(cashReceived) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Change given", "የተመለሰ ቀሪ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(changeGiven) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-t border-dashed border-border pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: t("Expected cash drawer", "የሚጠበቀው ገንዘብ ሳጥን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(expectedCash) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Digital settled", "ዲጂታል የተዘጋ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(digitalSales) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 space-y-2 rounded-xl border border-border p-4 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 font-semibold", children: t("Department stock pack", "የክፍል ክምችት ጥቅል") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Sales total", "ጠቅላላ ሽያጭ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(pack.salesTotal) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Consumption value", "የፍጆታ ዋጋ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(pack.consumptionValue) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Wastage value", "የብክነት ዋጋ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(pack.wastageValue) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Voids / refunds", "ሰረዛ / መልስ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
          pack.voidCount,
          " / ",
          pack.refundCount
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Unclosed orders", "ያልተዘጉ ትዕዛዞች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: pack.unclosedOrders })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Reserved qty", "ሪዘርቭ ብዛት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: pack.reservedQty })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Blocked sale attempts", "የታገዱ የሽያጭ ሙከራዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: pack.negativeStockAttempts })
      ] }),
      pack.consumptionByDepartment.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-2 space-y-1 border-t border-dashed border-border pt-2", children: pack.consumptionByDepartment.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-muted-foreground", children: row.location }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 font-mono", children: [
          row.quantity,
          " · ",
          formatETB(row.value)
        ] })
      ] }, row.location)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Counted cash (ETB)", "የተቆጠረ ገንዘብ (ብር)") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: counted, onChange: (event) => setCounted(Number(event.target.value)), className: "mt-1 h-11 w-full rounded-lg border border-border bg-card px-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
    ] }),
    counted > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `mb-4 flex justify-between rounded-lg p-3 text-sm font-semibold ${diff === 0 ? "bg-teff/10 text-teff" : diff > 0 ? "bg-gold/10 text-gold-foreground" : "bg-destructive/10 text-destructive"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: diff === 0 ? t("Balanced", "ተመጣጣኝ") : diff > 0 ? t("Over", "ተሻለ") : t("Short", "አጭር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
        diff >= 0 ? "+" : "",
        formatETB(diff)
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onClose(), className: "h-11 flex-1 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => onClose(pack), className: "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-ember text-sm font-semibold text-ember-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4" }),
        " ",
        t("Close shift", "ሽፍቱን ዝጋ")
      ] })
    ] })
  ] }) });
}
export {
  Payments as component
};
