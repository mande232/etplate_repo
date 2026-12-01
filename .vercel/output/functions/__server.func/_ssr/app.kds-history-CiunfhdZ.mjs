import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as useStore, u as useAuth, ae as useT, L as isFinalOrderStatus, P as PageHeader, Q as Chip } from "./router-Dl6hUJaj.mjs";
import { s as stationsForRole } from "./notifications-D3V552Aa.mjs";
import "../_libs/sonner.mjs";
import { aw as ChefHat, o as Search, ak as CircleCheck, ax as ClipboardX, s as ChevronDown, J as ChevronLeft, G as ChevronRight, ay as ChevronUp, az as ChevronsUpDown } from "../_libs/lucide-react.mjs";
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
const STATUS_TONE = {
  "CLOSED": "teff",
  "CANCELLED": "ember",
  "RECEIPT_GENERATED": "gold",
  "READY TO SERVE": "teff"
};
function statusLabel(status, t) {
  if (status === "CLOSED") return t("Closed", "ተዘጋ");
  if (status === "CANCELLED") return t("Cancelled", "ተሰርዟል");
  if (status === "RECEIPT_GENERATED") return t("Receipt", "ደረሰኝ");
  if (status === "READY TO SERVE") return t("Ready to serve", "ለማቅረብ ዝግጁ");
  return status;
}
function compare(a, b, key, dir) {
  let av = "";
  let bv = "";
  if (key === "sentAt") {
    av = a.sentAt ?? "";
    bv = b.sentAt ?? "";
  } else if (key === "tableNumber") {
    av = a.tableNumber;
    bv = b.tableNumber;
  } else if (key === "orderNo") {
    av = a.orderNo;
    bv = b.orderNo;
  } else if (key === "status") {
    av = a.status;
    bv = b.status;
  } else if (key === "items") {
    av = a.items.length;
    bv = b.items.length;
  }
  const result = av < bv ? -1 : av > bv ? 1 : 0;
  return dir === "asc" ? result : -result;
}
function SortTh({
  label,
  sortKey,
  current,
  dir,
  onSort
}) {
  const active = current === sortKey;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors whitespace-nowrap", onClick: () => onSort(sortKey), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
    label,
    active ? dir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "size-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "size-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronsUpDown, { className: "size-3 opacity-40" })
  ] }) });
}
function KdsHistory() {
  const store = useStore();
  const {
    user
  } = useAuth();
  const t = useT();
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [sortKey, setSortKey] = reactExports.useState("sentAt");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const [expandedId, setExpandedId] = reactExports.useState(null);
  const [page, setPage] = reactExports.useState(1);
  const PAGE_SIZE = 10;
  const isManager = user?.role === "Branch Manager";
  const userStations = user ? stationsForRole(user.role, store.menuStations) : [];
  const completedOrders = reactExports.useMemo(() => store.orders.filter((o) => (isFinalOrderStatus(o.status) || o.status === "RECEIPT_GENERATED" || o.status === "READY TO SERVE") && (isManager || userStations.length === 0 || o.stationTickets.some((tk) => userStations.includes(tk.station)))), [store.orders, isManager, userStations]);
  const statuses = reactExports.useMemo(() => Array.from(new Set(completedOrders.map((o) => o.status))), [completedOrders]);
  const filtered = reactExports.useMemo(() => {
    const q = search.trim().toLowerCase();
    return completedOrders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (!q) return true;
      return o.orderNo.toLowerCase().includes(q) || o.tableNumber.toLowerCase().includes(q) || o.waiter.toLowerCase().includes(q) || o.area.toLowerCase().includes(q);
    }).sort((a, b) => compare(a, b, sortKey, sortDir));
  }, [completedOrders, search, statusFilter, sortKey, sortDir]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  function handleSort(key) {
    if (key === sortKey) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }
  function handleSearch(v) {
    setSearch(v);
    setPage(1);
  }
  function handleFilter(v) {
    setStatusFilter(v);
    setPage(1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Order History", "የትዕዛዝ ታሪክ"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/kds", className: "inline-flex items-center gap-2 min-h-10 px-4 rounded-xl border border-border bg-card text-sm font-semibold text-muted-foreground hover:bg-surface-2 hover:text-foreground transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChefHat, { className: "size-4" }),
      t("Back to Stations", "ወደ ጣቢያዎች ተመለስ")
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-48", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: search, onChange: (e) => handleSearch(e.target.value), placeholder: t("Search order, table, waiter…", "ትዕዛዝ፣ ጠረጴዛ፣ አስተናጋጅ ፈልግ…"), className: "w-full h-10 pl-9 pr-3 rounded-xl border border-border bg-card text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleFilter("all"), className: `h-9 px-3 rounded-xl text-xs font-semibold transition-colors ${statusFilter === "all" ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`, children: [
          t("All", "ሁሉም"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 opacity-60", children: completedOrders.length })
        ] }),
        statuses.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleFilter(s), className: `h-9 px-3 rounded-xl text-xs font-semibold transition-colors ${statusFilter === s ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`, children: statusLabel(s, t) }, s))
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "teff", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3" }),
        completedOrders.filter((o) => o.status === "CLOSED").length,
        " ",
        t("closed", "ተዘጋ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "gold", children: [
        completedOrders.filter((o) => o.status === "RECEIPT_GENERATED").length,
        " ",
        t("receipt", "ደረሰኝ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "ember", children: [
        completedOrders.filter((o) => o.status === "CANCELLED").length,
        " ",
        t("cancelled", "ተሰርዟል")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
        completedOrders.filter((o) => o.status === "READY TO SERVE").length,
        " ",
        t("ready to serve", "ለማቅረብ ዝግጁ")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "surface-card !p-0 overflow-hidden", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-12 text-center text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardX, { className: "size-8 mx-auto mb-3 opacity-30" }),
      t("No completed orders found.", "የተጠናቀቁ ትዕዛዞች አልተገኙም።")
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b border-border bg-surface-2/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { label: t("Order", "ትዕዛዝ"), sortKey: "orderNo", current: sortKey, dir: sortDir, onSort: handleSort }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { label: t("Table", "ጠረጴዛ"), sortKey: "tableNumber", current: sortKey, dir: sortDir, onSort: handleSort }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap", children: t("Waiter", "አስተናጋጅ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { label: t("Items", "ዕቃዎች"), sortKey: "items", current: sortKey, dir: sortDir, onSort: handleSort }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap", children: t("Stations", "ጣቢያዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { label: t("Time", "ጊዜ"), sortKey: "sentAt", current: sortKey, dir: sortDir, onSort: handleSort }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { label: t("Status", "ሁኔታ"), sortKey: "status", current: sortKey, dir: sortDir, onSort: handleSort }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border/50", children: paginated.map((order) => {
        const relevantTickets = order.stationTickets.filter((tk) => isManager || userStations.length === 0 || userStations.includes(tk.station));
        const ready = relevantTickets.filter((tk) => tk.status === "READY").length;
        const total = relevantTickets.length;
        const isExpanded = expandedId === order.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `hover:bg-surface-2/60 transition-colors cursor-pointer ${isExpanded ? "bg-surface-2/40" : ""}`, onClick: () => setExpandedId(isExpanded ? null : order.id), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap", children: order.orderNo }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-semibold whitespace-nowrap", children: [
              order.tableNumber,
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-normal text-muted-foreground", children: order.area })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: order.waiter }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center font-semibold", children: order.items.length }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              ready,
              "/",
              total,
              " ",
              t("ready", "ዝግጁ")
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap", children: order.sentAt }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: STATUS_TONE[order.status] ?? "muted", children: statusLabel(order.status, t) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `size-4 text-muted-foreground transition-transform duration-200 inline-block ${isExpanded ? "rotate-180" : ""}` }) })
          ] }, order.id),
          isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-surface-2/30 animate-in fade-in duration-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Cashier", "ካሸር") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: order.enteredByCashier }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Source", "ምንጭ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: order.source }),
              order.cancelledAt && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Cancelled at", "የተሰረዘበት ጊዜ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ember font-medium", children: order.cancelledAt })
              ] }),
              order.cancelledBy && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Cancelled by", "የሰረዘው") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ember font-medium", children: order.cancelledBy })
              ] }),
              order.receipt && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Receipt #", "ደረሰኝ #") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-mono", children: order.receipt.receiptNumber }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Total", "ጠቅላላ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-semibold", children: [
                  order.receipt.grandTotal.toLocaleString(),
                  " ",
                  order.receipt.currency ?? "ETB"
                ] })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2", children: t("Items", "ዕቃዎች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: order.items.filter((item) => isManager || userStations.length === 0 || userStations.includes(item.station)).map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-7 rounded-lg bg-surface-2 grid place-items-center font-display font-semibold text-xs shrink-0", children: item.qty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium leading-tight", children: item.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-muted-foreground shrink-0", children: item.station })
              ] }, `${order.id}-item-${i}`)) })
            ] })
          ] }) }) }, `${order.id}-detail`)
        ] });
      }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        filtered.length,
        " ",
        t("of", "ከ"),
        " ",
        completedOrders.length,
        " ",
        t("orders", "ትዕዛዞች")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPage((p) => Math.max(1, p - 1)), disabled: page === 1, className: "size-8 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-surface-2 hover:text-foreground disabled:opacity-40 disabled:pointer-events-none transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }) }),
        Array.from({
          length: totalPages
        }, (_, i) => i + 1).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPage(p), className: `size-8 rounded-lg border text-xs font-semibold transition-colors ${p === page ? "bg-foreground text-background border-foreground" : "border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`, children: p }, p)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPage((p) => Math.min(totalPages, p + 1)), disabled: page === totalPages, className: "size-8 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-surface-2 hover:text-foreground disabled:opacity-40 disabled:pointer-events-none transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" }) })
      ] })
    ] })
  ] });
}
export {
  KdsHistory as component
};
