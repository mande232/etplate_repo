import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, a as useLang, c as useStore, p as useStockManagementModule, q as canApproveOrderVoids, P as PageHeader, aj as RealtimeBadge, N as Stat, O as Card, Q as Chip, aF as clearFailedPrintJobReprintRequest, V as showError, aG as summarizeReturnRequestedLines, k as canApproveOrderReturns, W as showSuccess, X as formatETB, aH as retryFailedPrintJob } from "./router-Dl6hUJaj.mjs";
import { u as useFailedPrintReprintJobs } from "./print-gateway-ndj39RTA.mjs";
import { g as getNotificationsForUser } from "./notifications-D3V552Aa.mjs";
import "../_libs/sonner.mjs";
import { al as ExternalLink, ak as CircleCheck, R as RotateCcw, X, aC as ShieldCheck, aD as ShieldAlert, aE as ReceiptText, aF as Ticket, ao as Printer, aG as Warehouse, aH as UserCheck, aj as Send, a7 as ArrowRight } from "../_libs/lucide-react.mjs";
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
const EMPTY_POS_SEARCH = {
  table: void 0,
  area: void 0,
  waiter: void 0,
  orderId: void 0,
  mode: void 0
};
const TONE = {
  ember: "ember",
  gold: "gold",
  teff: "teff",
  muted: "muted"
};
function NotificationsPage() {
  const {
    user
  } = useAuth();
  const lang = useLang();
  const t = (en, am) => lang === "am" ? am : en;
  const store = useStore();
  const stockModule = useStockManagementModule();
  const printReprintJobs = useFailedPrintReprintJobs(Boolean(user && canApproveOrderVoids(user.role)));
  const [voidDialog, setVoidDialog] = reactExports.useState(null);
  const [returnDialog, setReturnDialog] = reactExports.useState(null);
  const [restorePackagedStock, setRestorePackagedStock] = reactExports.useState(false);
  const [reprintingOrderId, setReprintingOrderId] = reactExports.useState(null);
  if (!user) return null;
  const currentUser = user;
  const notifications = getNotificationsForUser(currentUser, store.orders, stockModule.balances, stockModule.requests, stockModule.transfers, store.menuStations, store.menuItems, lang, printReprintJobs);
  const newCount = notifications.filter((item) => item.tone === "ember").length;
  const waiterCount = notifications.filter((item) => item.kind === "waiter-update").length;
  const cashierCount = notifications.filter((item) => item.kind === "cashier-request").length;
  const stockCount = notifications.filter((item) => item.kind === "stock-alert").length;
  const stockActionCount = notifications.filter((item) => item.kind === "stock-request" || item.kind === "stock-transfer").length;
  const returnCount = notifications.filter((item) => item.kind === "return-request").length;
  function handleAction(item) {
    if (item.kind === "void-request") {
      if (!canApproveOrderVoids(currentUser.role)) return;
      const order = store.orders.find((o) => o.id === item.orderId);
      setVoidDialog({
        orderId: item.orderId,
        orderNo: item.orderNo,
        requestedBy: order?.voidRequestedBy ?? "",
        reason: item.voidReason
      });
      return;
    }
    if (item.kind === "return-request") {
      if (!canApproveOrderReturns(currentUser.role)) return;
      const order = store.orders.find((o) => o.id === item.orderId);
      setRestorePackagedStock(false);
      setReturnDialog({
        orderId: item.orderId,
        orderNo: item.orderNo,
        requestedBy: order?.returnRequestedBy ?? "",
        reason: order?.returnReason
      });
      return;
    }
    if (item.kind === "bono-reprint-request") {
      if (!canApproveOrderVoids(currentUser.role)) return;
      setReprintingOrderId(item.orderId);
      void store.reprintKitchenTickets([item.orderId], currentUser.name).then((printed) => {
        if (printed > 0) {
          showSuccess(t("Bono sent to the station printer.", "ቦኖ ወደ ጣቢያ አታሚ ተልኳል።"));
        } else {
          showError(t("Bono could not be printed.", "ቦኖ ማተም አልተቻለም።"));
        }
      }).catch((error) => {
        showError(error instanceof Error ? error.message : t("Print failed.", "ህትመት አልተሳካም።"));
      }).finally(() => {
        setReprintingOrderId((current) => current === item.orderId ? null : current);
      });
      return;
    }
    if (item.kind === "print-reprint-request") {
      if (!canApproveOrderVoids(currentUser.role) || !item.printJobId) return;
      void retryFailedPrintJob(item.printJobId).then(() => {
        showSuccess(t("Failed job sent to the printer.", "ያልተሳካው ስራ ወደ አታሚ ተልኳል።"));
      }).catch((error) => {
        showError(error instanceof Error ? error.message : t("Print failed.", "ህትመት አልተሳካም።"));
      });
      return;
    }
    if (item.kind === "cashier-request") {
      store.acceptWaiterOrder(item.orderId, currentUser.name);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Notifications", "ማሳወቂያዎች"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: currentUser.role === "Waiter" ? "/app/pos" : currentUser.role === "Cashier" || currentUser.role === "Branch Manager" || currentUser.role === "Administrator" ? "/app/pos" : "/app", className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "size-4" }),
        " ",
        t("Open work page", "የሥራ ገጽ ክፈት")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("New alerts", "አዲስ ማሳወቂያዎች"), value: String(newCount), tone: "ember", icon: "BellRing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Waiter updates", "የአስተናጋጅ ዝማኔዎች"), value: String(waiterCount), tone: "teff", icon: "UserCheck" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Cashier queue", "የካሸር ወረፋ"), value: String(cashierCount), icon: "ReceiptText" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Low stock alerts", "ዝቅተኛ ክምችት ማሳወቂያዎች"), value: String(stockCount), tone: "gold", icon: "Warehouse" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Stock actions", "የክምችት እርምጃዎች"), value: String(stockActionCount), tone: "ember", icon: "ArrowLeftRight" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Return requests", "የመልስ ጥያቄዎች"), value: String(returnCount), tone: "destructive", icon: "RotateCcw" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b border-border flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: t("Inbox", "ገቢ ማሳወቂያዎች") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: notifications.length > 0 ? "ember" : "teff", children: [
          notifications.length,
          " ",
          t("active", "ንቁ")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
        notifications.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationRow, { item, busy: item.kind === "bono-reprint-request" && reprintingOrderId === item.orderId, onAction: () => handleAction(item), onReject: item.kind === "void-request" ? () => {
          store.rejectVoidOrder(item.orderId, currentUser.name);
        } : item.kind === "return-request" ? () => {
          store.rejectReturnOrder(item.orderId);
        } : item.kind === "bono-reprint-request" ? () => {
          store.rejectBonoReprintRequest(item.orderId);
        } : item.kind === "print-reprint-request" ? () => {
          if (!item.printJobId) return;
          void clearFailedPrintJobReprintRequest(item.printJobId).catch((error) => {
            showError(error instanceof Error ? error.message : t("Could not reject request.", "ጥያቄውን ውድቅ ማድረግ አልተቻለም።"));
          });
        } : void 0, t }, item.id)),
        notifications.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-14 px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto size-12 rounded-xl bg-teff/10 text-teff grid place-items-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold", children: t("No notifications", "ማሳወቂያ የለም") })
        ] })
      ] })
    ] }),
    returnDialog && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md rounded-xl bg-card border border-border shadow-xl p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-lg bg-gold/15 text-gold-foreground grid place-items-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
          t("Approve return", "መልስ አፅድቅ"),
          " — ",
          returnDialog.orderNo
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 border border-border p-3 space-y-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: t("Requested by", "የጠየቀ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: returnDialog.requestedBy })
        ] }),
        returnDialog.reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: t("Reason", "ምክንያት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md bg-gold/10 border border-gold/20 px-3 py-2 text-xs leading-relaxed", children: returnDialog.reason })
        ] }),
        (() => {
          const order = store.orders.find((row) => row.id === returnDialog.orderId);
          const summary = order ? summarizeReturnRequestedLines(order.items, order.returnRequestedLines) : void 0;
          if (!summary) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: t("Items requested", "የተጠየቁ እቃዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md border border-border bg-card px-3 py-2 text-xs leading-relaxed", children: summary })
          ] });
        })()
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-start gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "mt-0.5", checked: restorePackagedStock, onChange: (e) => setRestorePackagedStock(e.target.checked) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Restore packaged stock to department (beer/bottle style returns)", "የታሸገ ክምችት ወደ ክፍል ይመለስ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setReturnDialog(null), className: "h-9 px-4 rounded-lg border border-border text-sm hover:bg-surface-2 transition-colors", children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
          store.rejectReturnOrder(returnDialog.orderId);
          setReturnDialog(null);
        }, className: "h-9 px-4 rounded-lg border border-destructive text-destructive text-sm font-medium hover:bg-destructive/10 transition-colors inline-flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }),
          " ",
          t("Reject", "ውድቅ አድርግ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
          if (!canApproveOrderReturns(currentUser.role)) return;
          const order = store.orders.find((row) => row.id === returnDialog.orderId);
          const result = store.approveReturnOrder(returnDialog.orderId, currentUser.name, {
            restorePackagedStock,
            reason: returnDialog.reason,
            returnLines: order?.returnRequestedLines
          });
          if (!result.ok) {
            showError(result.error || t("Return could not be approved.", "መልሱን ማጽደቅ አልተቻለም።"));
            return;
          }
          showSuccess(t("Return approved and deducted.", "መልሱ ተጸድቆ ተቀንሷል።"));
          setReturnDialog(null);
          setRestorePackagedStock(false);
        }, className: "h-9 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium hover:bg-ember/90 transition-colors inline-flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4" }),
          " ",
          t("Confirm return", "መልስ አረጋግጥ")
        ] })
      ] })
    ] }) }),
    voidDialog && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md rounded-xl bg-card border border-border shadow-xl p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-lg bg-destructive/10 text-destructive grid place-items-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
          t("Approve void", "ሰረዛ አፅድቅ"),
          " — ",
          voidDialog.orderNo
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 border border-border p-3 space-y-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: t("Requested by", "የጠየቀ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: voidDialog.requestedBy })
        ] }),
        voidDialog.reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: t("Reason", "ምክንያት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md bg-destructive/10 border border-destructive/20 px-3 py-2 text-xs text-destructive leading-relaxed", children: voidDialog.reason })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setVoidDialog(null), className: "h-9 px-4 rounded-lg border border-border text-sm hover:bg-surface-2 transition-colors", children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
          if (!canApproveOrderVoids(currentUser.role)) return;
          store.rejectVoidOrder(voidDialog.orderId, currentUser.name);
          setVoidDialog(null);
        }, className: "h-9 px-4 rounded-lg border border-destructive text-destructive text-sm font-medium hover:bg-destructive/10 transition-colors inline-flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }),
          " ",
          t("Reject", "ውድቅ አድርግ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
          if (!canApproveOrderVoids(currentUser.role)) return;
          const order = store.orders.find((row) => row.id === voidDialog.orderId);
          const result = store.approveVoidOrder(voidDialog.orderId, currentUser.name, {
            voidLines: order?.voidRequestedLines
          });
          if (result && "ok" in result && !result.ok) {
            showError(result.error || t("Void could not be approved.", "ሰረዛውን ማጽደቅ አልተቻለም።"));
            return;
          }
          showSuccess(t("Void approved and deducted.", "ሰረዛው ተጸድቆ ተቀንሷል።"));
          setVoidDialog(null);
        }, className: "h-9 px-4 rounded-lg bg-destructive text-destructive-foreground text-sm font-medium hover:bg-destructive/90 transition-colors inline-flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4" }),
          " ",
          t("Confirm void", "ሰረዛ አርጋግጥ")
        ] })
      ] })
    ] }) })
  ] });
}
function NotificationRow({
  item,
  onAction,
  onReject,
  busy,
  t
}) {
  const Icon = item.kind === "cashier-request" ? ReceiptText : item.kind === "void-request" ? ShieldAlert : item.kind === "return-request" ? RotateCcw : item.kind === "bono-reprint-request" ? Ticket : item.kind === "print-reprint-request" ? Printer : item.kind === "stock-alert" ? Warehouse : UserCheck;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 hover:bg-surface-2/60 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `size-10 rounded-lg grid place-items-center shrink-0 ${item.tone === "ember" ? "bg-ember/10 text-ember" : item.tone === "gold" ? "bg-gold/25 text-gold-foreground" : item.tone === "teff" ? "bg-teff/10 text-teff" : "bg-surface-2 text-muted-foreground"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold leading-tight", children: item.title }),
          item.orderNo ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: TONE[item.tone], children: item.orderNo }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `mt-2 leading-snug ${item.kind === "cashier-request" ? "text-base font-semibold text-foreground" : "text-sm text-muted-foreground"}`, children: item.detail }),
        item.kind === "cashier-request" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid gap-2 sm:grid-cols-2", children: [
          item.waiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-ember/20 bg-ember/5 px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wide text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm font-semibold text-foreground", children: item.waiter })
          ] }) : null,
          item.area || item.tableNumber ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2/60 px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wide text-muted-foreground", children: t("Table / Area", "ጠረጴዛ / ቦታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm font-semibold text-foreground", children: [item.area, item.tableNumber].filter(Boolean).join(" ") })
          ] }) : null
        ] }),
        item.kind === "void-request" && item.voidReason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 rounded-md bg-destructive/10 border border-destructive/20 px-3 py-2 text-xs text-destructive", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
            t("Reason", "ምክንያት"),
            ":"
          ] }),
          " ",
          item.voidReason
        ] }),
        item.kind === "return-request" && item.returnReason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 rounded-md bg-gold/10 border border-gold/20 px-3 py-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
            t("Reason", "ምክንያት"),
            ":"
          ] }),
          " ",
          item.returnReason
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground", children: [
          item.kind !== "cashier-request" && (item.area || item.tableNumber) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            item.area,
            " ",
            item.tableNumber
          ] }) : null,
          item.waiter && item.kind !== "cashier-request" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            item.kind === "stock-alert" ? t("Supplier", "አቅራቢ") : item.kind === "print-reprint-request" ? t("Requested by", "የጠየቀ") : t("Waiter", "አስተናጋጅ"),
            ": ",
            item.waiter
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t("Time", "ሰዓት"),
            ": ",
            item.time
          ] }),
          item.kind !== "print-reprint-request" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(item.total) }) : null
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 lg:justify-end", children: [
      item.kind === "void-request" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onReject?.(), className: "h-9 px-3 rounded-lg border border-destructive text-destructive text-xs font-semibold inline-flex items-center gap-2 hover:bg-destructive/10 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }),
          " ",
          t("Reject", "ውድቅ አድርግ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onAction, className: "h-9 px-3 rounded-lg bg-destructive text-destructive-foreground text-xs font-semibold inline-flex items-center gap-2 hover:bg-destructive/90 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-3.5" }),
          " ",
          t("Approve void", "ሰረዛ አፅድቅ")
        ] })
      ] }) : item.kind === "return-request" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onReject?.(), className: "h-9 px-3 rounded-lg border border-destructive text-destructive text-xs font-semibold inline-flex items-center gap-2 hover:bg-destructive/10 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }),
          " ",
          t("Reject", "ውድቅ አድርግ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onAction, className: "h-9 px-3 rounded-lg bg-ember text-ember-foreground text-xs font-semibold inline-flex items-center gap-2 hover:bg-ember/90 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-3.5" }),
          " ",
          t("Approve return", "መልስ አፅድቅ")
        ] })
      ] }) : item.kind === "bono-reprint-request" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onReject?.(), className: "h-9 px-3 rounded-lg border border-destructive text-destructive text-xs font-semibold inline-flex items-center gap-2 hover:bg-destructive/10 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }),
          " ",
          t("Reject", "ውድቅ አድርግ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onAction, disabled: busy, className: "h-9 px-3 rounded-lg bg-ember text-ember-foreground text-xs font-semibold inline-flex items-center gap-2 hover:bg-ember/90 transition-colors disabled:opacity-60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "size-3.5" }),
          " ",
          busy ? t("Printing…", "በማተም ላይ…") : t("Print Bono", "ቦኖ አትም")
        ] })
      ] }) : item.kind === "print-reprint-request" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onReject?.(), className: "h-9 px-3 rounded-lg border border-destructive text-destructive text-xs font-semibold inline-flex items-center gap-2 hover:bg-destructive/10 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }),
          " ",
          t("Reject", "ውድቅ አድርግ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onAction, className: "h-9 px-3 rounded-lg bg-ember text-ember-foreground text-xs font-semibold inline-flex items-center gap-2 hover:bg-ember/90 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5" }),
          " ",
          t("Print failed job", "ያልተሳካውን አትም")
        ] })
      ] }) : item.actionLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onAction, className: "h-9 px-3 rounded-lg bg-ember text-ember-foreground text-xs font-semibold inline-flex items-center gap-2 hover:bg-ember/90", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3.5" }),
        item.actionLabel
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: item.href, search: item.kind === "bono-reprint-request" ? {
        ...EMPTY_POS_SEARCH,
        orderId: item.orderId
      } : void 0, className: "h-9 px-3 rounded-lg border border-border bg-card text-xs font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-3.5" }),
        " ",
        t("Open", "ክፈት")
      ] })
    ] })
  ] }) });
}
export {
  NotificationsPage as component
};
