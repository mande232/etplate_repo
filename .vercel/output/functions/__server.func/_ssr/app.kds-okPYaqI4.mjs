import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { H as History, ab as BellRing, ar as ListChecks, p as Icons, a4 as Circle, X, as as PackagePlus, O as Lock, e as ClipboardList, ak as CircleCheck, ai as User, at as Hand, au as Ban, T as Trash2, av as CircleX, U as UtensilsCrossed } from "../_libs/lucide-react.mjs";
import { c as useStore, p as useStockManagementModule, u as useAuth, ae as useT, as as uniqueStations, at as aliasLegacyStation, au as stationToOperationalLocation, L as isFinalOrderStatus, av as sameStation, P as PageHeader, Q as Chip, aw as stationIconName, ax as suggestDepartmentRestockQuantity, V as showError, W as showSuccess, ay as createDepartmentStockRequest, az as pickPreferredSourceStore, aA as toStockRequestRecord, a as useLang, a3 as orderLineName } from "./router-Dl6hUJaj.mjs";
import { s as stationsForRole } from "./notifications-D3V552Aa.mjs";
import "../_libs/sonner.mjs";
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
const NEXT_STATUS = {
  NEW: "PREPARING",
  PREPARING: "READY",
  READY: "READY",
  UNAVAILABLE: "UNAVAILABLE",
  CANCELLED: "CANCELLED"
};
const STATUS_RANK = {
  NEW: 0,
  PREPARING: 1,
  READY: 2,
  UNAVAILABLE: 3,
  CANCELLED: 4
};
function formatQty(qty, unitLabel) {
  const value = qty.toLocaleString(void 0, {
    maximumFractionDigits: 3
  });
  return unitLabel ? `${value} ${unitLabel}` : value;
}
function canShowAllKdsTab(role) {
  return role === "Administrator" || role === "Branch Manager" || role === "Supervisor" || role === "Cashier";
}
function useElapsed(sentAt) {
  const [, setTick] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 3e4);
    return () => clearInterval(id);
  }, []);
  const diffMs = Date.now() - new Date(sentAt).getTime();
  if (isNaN(diffMs) || diffMs < 0) return sentAt;
  const mins = Math.floor(diffMs / 6e4);
  if (mins < 60) return `${mins}m`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}
function NewTicketCard({
  order,
  ticket,
  onAccept,
  isVoidPending
}) {
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const elapsed = useElapsed(ticket.sentAt);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `w-full surface-card !p-0 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300 ${isVoidPending ? "ring-2 ring-destructive/60 opacity-75" : "ring-2 ring-ember/60"}`, children: [
    isVoidPending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2 bg-destructive/10 border-b border-destructive/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5 text-destructive shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-destructive", children: t("Void pending — locked", "ሰረዛ እየጠበቀ — ተቆልፏል") }),
      order.voidRequestedBy && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-destructive/70 ml-auto", children: order.voidRequestedBy })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center justify-between px-4 py-3 border-b ${isVoidPending ? "bg-destructive/5 border-destructive/20" : "bg-ember/10 border-ember/20"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-mono text-muted-foreground", children: order.orderNo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold leading-tight", children: order.tableNumber }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.area })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
        isVoidPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "destructive", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3" }),
          t("Locked", "ተቆልፏል")
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-widest font-bold text-ember animate-pulse", children: t("New", "አዲስ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-2xl font-mono font-bold ${isVoidPending ? "text-destructive/60" : "text-ember"}`, children: elapsed })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2 border-b border-border/50 bg-surface-2/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-3.5 text-muted-foreground shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        t("Waiter", "አስተናጋጅ"),
        ":"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: order.waiter })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "px-4 py-3 space-y-2", children: ticket.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `min-w-10 h-10 rounded-lg grid place-items-center font-bold text-sm shrink-0 px-1 ${isVoidPending ? "bg-destructive/10 border border-destructive/20 text-destructive/60" : "bg-ember/10 border border-ember/20 text-ember"}`, children: formatQty(item.qty, item.unitLabel) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-base leading-snug flex-1", children: orderLineName(item, store.menuItems, lang) })
    ] }, `${ticket.id}-${item.menuItemId ?? item.name}`)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onAccept, disabled: isVoidPending, className: "w-full min-h-14 rounded-xl font-bold inline-flex items-center justify-center gap-2 transition-all text-base disabled:cursor-not-allowed disabled:opacity-40 disabled:bg-muted disabled:text-muted-foreground bg-ember text-ember-foreground shadow-[var(--shadow-glow)] hover:opacity-90 active:scale-[0.98]", children: [
      isVoidPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Hand, { className: "size-5" }),
      isVoidPending ? t("Awaiting void decision", "የሰረዛ ውሳኔ እየጠበቀ") : t("Accept order", "ትዕዛዝ ተቀበል")
    ] }) })
  ] });
}
function AcceptedCard({
  order,
  ticket,
  onSendReady,
  onMarkUnavailable,
  onRecordWastage,
  onRequestVoid,
  isVoidPending
}) {
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const elapsed = useElapsed(ticket.sentAt);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `w-full surface-card !p-0 overflow-hidden animate-in fade-in duration-300 ${isVoidPending ? "ring-2 ring-destructive/60 opacity-75" : "ring-1 ring-gold/30"}`, children: [
    isVoidPending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2 bg-destructive/10 border-b border-destructive/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5 text-destructive shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-destructive", children: t("Void pending — locked", "ሰረዛ እየጠበቀ — ተቆልፏል") }),
      order.voidRequestedBy && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-destructive/70 ml-auto", children: order.voidRequestedBy })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center justify-between px-4 py-3 border-b ${isVoidPending ? "bg-destructive/5 border-destructive/20" : "bg-gold/10 border-gold/20"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-mono text-muted-foreground", children: order.orderNo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold leading-tight", children: order.tableNumber }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.area })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
        isVoidPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "destructive", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3" }),
          t("Locked", "ተቆልፏል")
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Preparing", "ስራእ ላይ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-2xl font-mono font-bold ${isVoidPending ? "text-destructive/60" : "text-gold-foreground"}`, children: elapsed })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2 border-b border-border/50 bg-surface-2/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-3.5 text-muted-foreground shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        t("Waiter", "አስተናጋጅ"),
        ":"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: order.waiter })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "px-4 py-3 space-y-2", children: ticket.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `min-w-10 h-10 rounded-lg grid place-items-center font-bold text-sm shrink-0 px-1 ${isVoidPending ? "bg-destructive/10 border border-destructive/20 text-destructive/60" : "bg-gold/10 border border-gold/20 text-gold-foreground"}`, children: formatQty(item.qty, item.unitLabel) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-base leading-snug flex-1", children: orderLineName(item, store.menuItems, lang) })
    ] }, `exp-${ticket.id}-${item.menuItemId ?? item.name}`)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onSendReady, disabled: isVoidPending, className: "w-full min-h-14 rounded-xl font-bold inline-flex items-center justify-center gap-2 transition-all text-base disabled:cursor-not-allowed disabled:opacity-40 disabled:bg-muted disabled:text-muted-foreground bg-teff text-teff-foreground hover:opacity-90 active:scale-[0.98]", children: [
        isVoidPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-5" }),
        isVoidPending ? t("Awaiting void decision", "የሰረዛ ውሳኔ እየጠበቀ") : t("Done – send ready", "ተጠናቋል – ዝግጁ ላክ")
      ] }),
      !isVoidPending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onMarkUnavailable, className: "min-h-10 rounded-lg border border-border text-xs font-semibold hover:bg-surface-2 inline-flex items-center justify-center gap-1 px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "size-3.5 shrink-0" }),
          t("Unavailable", "አልተገኘም")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onRecordWastage, className: "min-h-10 rounded-lg border border-border text-xs font-semibold hover:bg-surface-2 inline-flex items-center justify-center gap-1 px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5 shrink-0" }),
          t("Wastage", "ብክነት")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onRequestVoid, className: "min-h-10 rounded-lg border border-destructive/40 text-destructive text-xs font-semibold hover:bg-destructive/10 inline-flex items-center justify-center gap-1 px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "size-3.5 shrink-0" }),
          t("Void req.", "ሰረዛ ጠይቅ")
        ] })
      ] })
    ] })
  ] });
}
function ReadyCard({
  order,
  ticket
}) {
  const t = useT();
  const elapsed = useElapsed(ticket.sentAt);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full surface-card !p-0 overflow-hidden ring-1 ring-teff/40 animate-in fade-in zoom-in-95 duration-300", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-teff/10 border-b border-teff/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-mono text-muted-foreground", children: order.orderNo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold leading-tight", children: order.tableNumber }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.area })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "teff", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3" }),
          t("Ready", "ዝግጁ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-mono font-bold text-teff", children: elapsed })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-4 text-teff shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-teff", children: [
        ticket.items.length,
        " ",
        t("items ready to serve", "ዕቃዎች ለማቀረብ ዝግጁ")
      ] })
    ] })
  ] });
}
function StationColumn({
  currentStation,
  activeOrders,
  onAdvance,
  onMarkUnavailable,
  onRecordWastage,
  onRequestVoid,
  onRequestStock
}) {
  const t = useT();
  const StationIcon = Icons[stationIconName(currentStation)] ?? Circle;
  const stationTickets = activeOrders.flatMap((order) => order.stationTickets.filter((ticket) => ticket.status !== "CANCELLED" && ticket.status !== "UNAVAILABLE" && (sameStation(ticket.station, currentStation) || ticket.items.some((item) => sameStation(item.station, currentStation)))).map((ticket) => ({
    order,
    ticket
  }))).sort((a, b) => STATUS_RANK[a.ticket.status] - STATUS_RANK[b.ticket.status] || a.ticket.sentAt.localeCompare(b.ticket.sentAt));
  const newTickets = stationTickets.filter(({
    ticket
  }) => ticket.status === "NEW");
  const acceptedTickets = stationTickets.filter(({
    ticket
  }) => ticket.status === "PREPARING");
  const readyTickets = stationTickets.filter(({
    ticket
  }) => ticket.status === "READY");
  const voidLockedOrders = activeOrders.filter((order) => order.voidRequestedBy && order.stationTickets.some((tk) => sameStation(tk.station, currentStation)));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "flex flex-col gap-3 min-w-64 w-80 lg:w-96", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 px-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "inline-flex items-center gap-2 font-display text-base font-semibold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StationIcon, { className: "size-4 text-muted-foreground shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: currentStation })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => onRequestStock(currentStation), className: "min-h-10 px-2.5 rounded-lg border border-border text-[11px] font-semibold hover:bg-surface-2 inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PackagePlus, { className: "size-3.5" }),
          t("Stock", "ክምችት")
        ] }),
        newTickets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "ember", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 rounded-full bg-ember animate-pulse" }),
          newTickets.length
        ] }),
        acceptedTickets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: acceptedTickets.length }),
        readyTickets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: readyTickets.length })
      ] })
    ] }),
    voidLockedOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2.5 flex items-start gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5 text-destructive shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-destructive", children: order.orderNo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive/70 ml-1", children: t("awaiting void approval", "የሰረዛ ማረጋገጫ እየጠበቀ") }),
        order.voidReason && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-destructive/60 italic mt-0.5 truncate max-w-[220px]", children: [
          '"',
          order.voidReason,
          '"'
        ] })
      ] })
    ] }, order.id)),
    newTickets.map(({
      order,
      ticket
    }) => /* @__PURE__ */ jsxRuntimeExports.jsx(NewTicketCard, { order, ticket, isVoidPending: !!order.voidRequestedBy, onAccept: () => onAdvance(order.id, ticket.id, ticket.status) }, ticket.id)),
    acceptedTickets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-3.5 text-gold-foreground shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-semibold text-gold-foreground uppercase tracking-wider", children: [
          t("Accepted", "ተቀባይነት አግኝቷል"),
          " · ",
          acceptedTickets.length
        ] })
      ] }),
      acceptedTickets.map(({
        order,
        ticket
      }) => /* @__PURE__ */ jsxRuntimeExports.jsx(AcceptedCard, { order, ticket, isVoidPending: !!order.voidRequestedBy, onSendReady: () => onAdvance(order.id, ticket.id, ticket.status), onMarkUnavailable: () => onMarkUnavailable(order.id, ticket.id), onRecordWastage: () => onRecordWastage(order.id, ticket.id), onRequestVoid: () => onRequestVoid(order.id) }, ticket.id))
    ] }),
    readyTickets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3.5 text-teff shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-semibold text-teff uppercase tracking-wider", children: [
          t("Ready", "ዝግጁ"),
          " · ",
          readyTickets.length
        ] })
      ] }),
      readyTickets.map(({
        order,
        ticket
      }) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReadyCard, { order, ticket }, ticket.id))
    ] }),
    stationTickets.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full rounded-xl border-2 border-dashed border-border py-10 text-center text-sm text-muted-foreground", children: t("No orders here", "እዚህ ትዕዛዝ የለም") })
  ] });
}
function StationDisplay() {
  const store = useStore();
  const stockModule = useStockManagementModule();
  const {
    user
  } = useAuth();
  const t = useT();
  const liveStations = uniqueStations([...store.menuStations, ...store.orders.flatMap((order) => order.stationTickets.map((ticket) => aliasLegacyStation(ticket.station)))]);
  const roleStations = user ? stationsForRole(user.role, liveStations) : [];
  const showAllTab = canShowAllKdsTab(user?.role);
  const stationOptions = showAllTab || roleStations.length === 0 ? liveStations : roleStations;
  const [station, setStation] = reactExports.useState(() => showAllTab ? "All" : stationOptions[0] ?? store.menuStations[0] ?? "All");
  const [restockStation, setRestockStation] = reactExports.useState(null);
  const [restockItemId, setRestockItemId] = reactExports.useState("");
  const [restockQty, setRestockQty] = reactExports.useState(1);
  const stations = station === "All" ? stationOptions : [station];
  const tabOptions = showAllTab ? ["All", ...stationOptions] : stationOptions;
  const showStationTabs = tabOptions.length > 1;
  const department = restockStation ? stationToOperationalLocation(restockStation) || "Kitchen" : "Kitchen";
  const departmentLowStock = stockModule.balances.filter((row) => row.location === department && row.quantity <= row.reorderLevel);
  const activeOrders = store.orders.filter((order) => !isFinalOrderStatus(order.status) && order.status !== "PENDING_CASHIER" && order.status !== "READY TO SERVE");
  const newTicketCount = activeOrders.reduce((sum, order) => sum + order.stationTickets.filter((tk) => tk.status === "NEW").length, 0);
  const activeTicketCount = activeOrders.reduce((sum, order) => sum + order.stationTickets.filter((tk) => tk.status === "PREPARING").length, 0);
  const readyTicketCount = activeOrders.reduce((sum, order) => sum + order.stationTickets.filter((tk) => tk.status === "READY").length, 0);
  const newCountByStation = stationOptions.reduce((counts, item) => {
    counts[item] = activeOrders.reduce((sum, order) => sum + order.stationTickets.filter((tk) => tk.status === "NEW" && (sameStation(tk.station, item) || tk.items.some((row) => sameStation(row.station, item)))).length, 0);
    return counts;
  }, {});
  reactExports.useEffect(() => {
    if (!user) return;
    if (showAllTab) setStation("All");
    else setStation(stationOptions[0] ?? store.menuStations[0] ?? "All");
  }, [user?.role]);
  reactExports.useEffect(() => {
    if (showAllTab) {
      if (station !== "All" && !stationOptions.includes(station)) setStation("All");
      return;
    }
    if (station === "All" || !stationOptions.includes(station)) {
      setStation(stationOptions[0] ?? store.menuStations[0] ?? "All");
    }
  }, [station, stationOptions, showAllTab, store.menuStations]);
  function advance(orderId, ticketId, status) {
    store.updateStationTicket(orderId, ticketId, NEXT_STATUS[status]);
    if (NEXT_STATUS[status] === "READY") {
      const order = store.orders.find((o) => o.id === orderId);
      if (order) {
        order.stationTickets.every((tk) => tk.id === ticketId ? true : tk.status === "READY");
      }
    }
  }
  function markUnavailable(orderId, ticketId) {
    if (!user) return;
    store.reportStationTicketUnavailable(orderId, ticketId, user.name, "Item unavailable at station");
  }
  function recordWastage(orderId, ticketId) {
    if (!user) {
      showError(t("Sign in to record wastage.", "ብክነት ለመመዝገብ ይግቡ።"));
      return;
    }
    const order = store.orders.find((row) => row.id === orderId);
    const ticket = order?.stationTickets.find((row) => row.id === ticketId);
    const label = ticket ? `${order?.orderNo ?? ""} · ${ticket.items.map((item) => item.name).join(", ")}` : orderId;
    if (!window.confirm(t(`Record wastage and cancel this ticket?
${label}`, `ብክነት ይመዝገብ እና ይህ ትኬት ይሰረዝ?
${label}`))) {
      return;
    }
    const result = store.recordStationTicketWastage(orderId, ticketId, user.name, "Station wastage");
    if (!result.ok) {
      showError(result.error || t("Could not record wastage.", "ብክነት ሊመዘገብ አልቻለም።"));
      return;
    }
    if (result.alreadyDeducted) {
      showSuccess(t("Ticket cancelled. Stock was already deducted — counted as wastage.", "ትኬቱ ተሰርዟል። ክምችት አስቀድሞ ተቀንሶ ነበር — እንደ ብክነት ይቆጠራል።"));
      return;
    }
    if ((result.wasteEntryCount ?? 0) > 0) {
      showSuccess(t("Wastage recorded and ticket cancelled.", "ብክነት ተመዝግቧል እና ትኬቱ ተሰርዟል።"));
      return;
    }
    showSuccess(t("Ticket cancelled. No linked stock item found to write off.", "ትኬቱ ተሰርዟል። ለመቀነስ የተገናኘ የክምችት እቃ አልተገኘም።"));
  }
  function requestVoid(orderId) {
    if (!user) return;
    store.requestVoidOrder(orderId, user.name, "Requested from KDS shortage");
  }
  function openStationRestock(currentStation) {
    const dept = stationToOperationalLocation(currentStation) || "Kitchen";
    const low = stockModule.balances.filter((row) => row.location === dept && row.quantity <= row.reorderLevel);
    setRestockStation(currentStation);
    setRestockItemId(low[0]?.itemId || stockModule.items[0]?.id || "");
    setRestockQty(Math.max(1, low[0] ? suggestDepartmentRestockQuantity(low[0]) : 1));
  }
  function submitStationRestock() {
    if (!user || !restockStation || !restockItemId || !(restockQty > 0)) return;
    const item = stockModule.items.find((row) => row.id === restockItemId);
    if (!item) return;
    const dept = stationToOperationalLocation(restockStation) || "Kitchen";
    const availableQuantityAtDepartment = stockModule.balances.find((row) => row.itemId === item.id && row.location === dept)?.availableQuantity ?? stockModule.balances.find((row) => row.itemId === item.id && row.location === dept)?.quantity ?? 0;
    const document = createDepartmentStockRequest({
      requestingDepartment: dept,
      requestedSourceStore: pickPreferredSourceStore(stockModule.balances, item.id),
      priority: availableQuantityAtDepartment <= 0 ? "Urgent" : "Normal",
      reason: "KDS station replenishment",
      requiredDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      requestedBy: user.name,
      notes: `Requested from KDS ${restockStation}`,
      lines: [{
        itemId: item.id,
        itemName: item.name,
        availableQuantityAtDepartment,
        requestedQuantity: restockQty,
        unit: item.baseUnit
      }]
    });
    stockModule.saveRequest(toStockRequestRecord(document));
    setRestockStation(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Station Tickets", "የጣቢያ ቲኬቶች"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/kds-history", className: "inline-flex items-center gap-2 min-h-9 px-3 rounded-xl border border-border bg-card text-sm font-semibold text-muted-foreground hover:bg-surface-2 hover:text-foreground transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "size-4" }),
        t("Order History", "የትዕዛዝ ታሪክ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: newTicketCount > 0 ? "ember" : "muted", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `size-1.5 rounded-full ${newTicketCount > 0 ? "bg-ember animate-pulse" : "bg-muted-foreground/40"}` }),
        newTicketCount,
        " ",
        t("new", "አዲስ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: activeTicketCount > 0 ? "gold" : "muted", children: [
        activeTicketCount,
        " ",
        t("active", "ንቁ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: readyTicketCount > 0 ? "teff" : "muted", children: [
        readyTicketCount,
        " ",
        t("ready", "ዝግጁ")
      ] })
    ] }) }),
    newTicketCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-xl border border-ember/30 bg-ember/10 px-4 py-3 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, { className: "mt-0.5 size-4 shrink-0 text-ember" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: t("New station order received", "አዲስ የጣቢያ ትዕዛዝ ደርሷል") }) })
    ] }),
    showStationTabs && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3 md:flex md:flex-wrap", children: tabOptions.map((option) => {
      const Icon = option === "All" ? ListChecks : Icons[stationIconName(option)] ?? Circle;
      const isActive = station === option;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setStation(option), className: `inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all ${isActive ? "bg-foreground text-background shadow-sm" : "border border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: option === "All" ? t("All", "ሁሉም") : option }),
        option !== "All" && newCountByStation[option] > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[10px] font-bold text-ember-foreground", children: newCountByStation[option] })
      ] }, option);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 items-start overflow-x-auto pb-2 pl-1", children: stations.map((currentStation) => /* @__PURE__ */ jsxRuntimeExports.jsx(StationColumn, { currentStation, activeOrders, onAdvance: advance, onMarkUnavailable: markUnavailable, onRecordWastage: recordWastage, onRequestVoid: requestVoid, onRequestStock: openStationRestock }, currentStation)) }),
    restockStation && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Request stock", "ክምችት ጠይቅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            restockStation,
            " · ",
            department
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setRestockStation(null), className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Item", "እቃ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: restockItemId, onChange: (event) => {
          setRestockItemId(event.target.value);
          const bal = stockModule.balances.find((row) => row.itemId === event.target.value && row.location === department);
          if (bal) setRestockQty(Math.max(1, suggestDepartmentRestockQuantity(bal)));
        }, className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm", children: (departmentLowStock.length > 0 ? departmentLowStock : stockModule.balances.filter((row) => row.location === department)).map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: row.itemId, children: [
          row.itemName,
          " (",
          row.availableQuantity ?? row.quantity,
          " ",
          row.unit,
          ")"
        ] }, `${row.itemId}-${row.location}`)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Requested quantity", "የተጠየቀ ብዛት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, value: restockQty, onChange: (event) => setRestockQty(Number(event.target.value)), className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm font-mono" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setRestockStation(null), className: "flex-1 h-11 rounded-lg border border-border text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: submitStationRestock, className: "flex-1 h-11 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Submit request", "ጥያቄ ላክ") })
      ] })
    ] }) })
  ] });
}
export {
  StationDisplay as component
};
