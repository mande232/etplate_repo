import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { r as reactDomExports } from "../_libs/react-dom.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useVirtualizer } from "../_libs/tanstack__react-virtual.mjs";
import { c as useStore, u as useAuth, ae as useT, a as useLang, aS as isBackendConfigured, k as canApproveOrderReturns, q as canApproveOrderVoids, aL as canApproveWaiterBillTransfers, K as assignedWaiterMatches, p as useStockManagementModule, aT as computeOrdersSummary, a1 as isOrderToday, I as buildDashboardTodaySlice, aU as preferSettledOrder, aV as filterOrders, aW as countOrdersByTab, aX as paginateOrders, j as connectOrdersSocket, s as subscribeOrdersSocket, z as dateKey, aY as fetchOrdersPage, V as showError, A as openBillsOwnedByWaiter, aM as ordersWithPendingWaiterTransfer, aK as canApproveReturnOrder, aZ as parseOrderDayKey, a_ as summarizeWaiterUnpaid, a$ as orderOutstandingAmount, b0 as getModuleRecordsSnapshot, bj as EMPTY_STOCK_LEDGER, bk as STOCK_MODULE_KEYS, X as formatETB, P as PageHeader, aj as RealtimeBadge, O as Card, aG as summarizeReturnRequestedLines, ar as SEATING_AREAS, b1 as ORDER_PRIORITIES, b2 as compactOrderStations, b3 as orderClockLabel, b4 as statusBadgeClass, a3 as orderLineName, b5 as orderLineClockLabel, L as isFinalOrderStatus, T as canRequestReturnOrder, b6 as buildOrderTimeline, b7 as orderPriority, b8 as canGenerateReceipt, b9 as orderHasManualDeliveryStations, ba as PAYMENT_METHODS, bb as EMPTY_ORDERS_FILTERS, W as showSuccess, bc as returnQtyMapFromLines, bd as exportOrdersCsv, be as isOrderDelayed, bf as delayedElapsedMinutes, bg as bonoTicketsAwaitingPickup, bh as displayPaymentStatus, bi as paymentBadgeClass, aR as cn } from "./router-Dl6hUJaj.mjs";
import { R as Root2, T as Trigger, P as Portal2, C as Content2, I as Item2, S as Separator2, a as SubTrigger2, b as SubContent2, c as CheckboxItem2, d as ItemIndicator2, e as RadioItem2, L as Label2 } from "../_libs/radix-ui__react-dropdown-menu.mjs";
import { B as BonoStationActions } from "./bono-station-actions-BTAX_xIU.mjs";
import { B as BillDialog, R as ReceiptDialog } from "./order-bill-dialogs-Cbza_2jT.mjs";
import { S as StationTicketPreviewDialog } from "./station-ticket-preview-CX1SD6mj.mjs";
import "../_libs/sonner.mjs";
import "../_libs/seroval.mjs";
import { aa as ArrowRightLeft, k as Plus, y as CalendarDays, a8 as Receipt, aI as Wallet, o as Search, aJ as Funnel, X, D as Download, aF as Ticket, aK as Archive, au as Ban, J as ChevronLeft, G as ChevronRight, aj as Send, aE as ReceiptText, a6 as Store, R as RotateCcw, aC as ShieldCheck, u as TriangleAlert, aL as Minus, aA as Ellipsis, E as Eye, H as History, t as Pencil, aM as Merge, aN as Split, ak as CircleCheck, ao as Printer, aO as UserRoundCog, aP as Flag, T as Trash2, am as Check, a4 as Circle } from "../_libs/lucide-react.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__virtual-core.mjs";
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
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/@radix-ui/react-use-is-hydrated+[...].mjs";
import "./server-CmLFZvB9.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
const DropdownMenu = Root2;
const DropdownMenuTrigger = Trigger;
const DropdownMenuSubTrigger = reactExports.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  SubTrigger2,
  {
    ref,
    className: cn(
      "flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "ml-auto" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = SubTrigger2.displayName;
const DropdownMenuSubContent = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  SubContent2,
  {
    ref,
    className: cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
));
DropdownMenuSubContent.displayName = SubContent2.displayName;
const DropdownMenuContent = reactExports.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content2,
  {
    ref,
    sideOffset,
    className: cn(
      "z-[9999] max-h-80 min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
) }));
DropdownMenuContent.displayName = Content2.displayName;
const DropdownMenuItem = reactExports.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Item2,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props
  }
));
DropdownMenuItem.displayName = Item2.displayName;
const DropdownMenuCheckboxItem = reactExports.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  CheckboxItem2,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    checked,
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) }) }),
      children
    ]
  }
));
DropdownMenuCheckboxItem.displayName = CheckboxItem2.displayName;
const DropdownMenuRadioItem = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  RadioItem2,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-2 w-2 fill-current" }) }) }),
      children
    ]
  }
));
DropdownMenuRadioItem.displayName = RadioItem2.displayName;
const DropdownMenuLabel = reactExports.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Label2,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
    ...props
  }
));
DropdownMenuLabel.displayName = Label2.displayName;
const DropdownMenuSeparator = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Separator2,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
DropdownMenuSeparator.displayName = Separator2.displayName;
const ACTION_BTN = "h-9 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap inline-flex items-center gap-1.5";
const ORDERS_ROW_GRID = "grid grid-cols-[minmax(7.5rem,1.2fr)_minmax(5.5rem,0.9fr)_minmax(5rem,0.8fr)_minmax(6.5rem,0.9fr)_minmax(5.5rem,0.7fr)] lg:grid-cols-[minmax(8rem,1.2fr)_minmax(6rem,0.9fr)_minmax(5.5rem,0.8fr)_minmax(6rem,0.85fr)_minmax(6.5rem,0.9fr)_minmax(5.5rem,0.7fr)] gap-3 px-4";
const ORDERS_ROW_GRID_SELECT = "grid grid-cols-[2rem_minmax(7.5rem,1.2fr)_minmax(5.5rem,0.9fr)_minmax(5rem,0.8fr)_minmax(6.5rem,0.9fr)_minmax(5.5rem,0.7fr)] lg:grid-cols-[2rem_minmax(8rem,1.2fr)_minmax(6rem,0.9fr)_minmax(5.5rem,0.8fr)_minmax(6rem,0.85fr)_minmax(6.5rem,0.9fr)_minmax(5.5rem,0.7fr)] gap-3 px-4";
const ORDERS_TABLE_MIN_WIDTH = "min-w-[760px]";
const WORKSPACE_TABS = [{
  id: "active",
  en: "Active",
  am: "ንቁ"
}, {
  id: "ready",
  en: "Ready",
  am: "ዝግጁ"
}, {
  id: "payment",
  en: "Payment",
  am: "ክፍያ"
}, {
  id: "completed",
  en: "Completed",
  am: "ተጠናቀቀ"
}, {
  id: "cancelled",
  en: "Cancelled",
  am: "ተሰርዟል"
}, {
  id: "returned",
  en: "Returned",
  am: "ተመልሷል"
}, {
  id: "all",
  en: "All",
  am: "ሁሉም"
}];
const STATUS_BAR = [{
  id: "All",
  en: "All",
  am: "ሁሉም"
}, {
  id: "PENDING_CASHIER",
  en: "Waiting Cashier",
  am: "ካሸርን እየጠበቀ"
}, {
  id: "NEW",
  en: "New",
  am: "አዲስ"
}, {
  id: "ACCEPTED",
  en: "Accepted",
  am: "ተቀባይነት አግኝቷል"
}, {
  id: "PREPARING",
  en: "Preparing",
  am: "በዝግጅት"
}, {
  id: "PARTIALLY READY",
  en: "Partially Ready",
  am: "በከፊል ዝግጁ"
}, {
  id: "READY TO SERVE",
  en: "Ready to Serve",
  am: "ለማቅረብ ዝግጁ"
}, {
  id: "SERVED",
  en: "Served",
  am: "ቀርቧል"
}, {
  id: "RECEIPT_GENERATED",
  en: "Receipt Generated",
  am: "ደረሰኝ ተፈጥሯል"
}, {
  id: "PAYMENT_PENDING",
  en: "Payment Pending",
  am: "ክፍያ እየጠበቀ"
}, {
  id: "CLOSED",
  en: "Closed",
  am: "ተዘግቷል"
}, {
  id: "CANCELLED",
  en: "Cancelled",
  am: "ተሰርዟል"
}, {
  id: "RETURNED",
  en: "Returned",
  am: "ተመልሷል"
}];
const QUICK_FILTERS = [{
  id: "today",
  en: "Today's Orders",
  am: "የዛሬ ትዕዛዞች"
}, {
  id: "active",
  en: "Active Orders",
  am: "ንቁ ትዕዛዞች"
}, {
  id: "completed",
  en: "Completed Orders",
  am: "የተጠናቀቁ"
}, {
  id: "cancelled",
  en: "Cancelled Orders",
  am: "የተሰረዙ"
}, {
  id: "returned",
  en: "Returned Orders",
  am: "የተመለሱ"
}, {
  id: "vip",
  en: "VIP Orders",
  am: "VIP ትዕዛዞች"
}, {
  id: "mine",
  en: "My Orders",
  am: "የእኔ ትዕዛዞች"
}];
function useNow(intervalMs = 1e3) {
  const [now, setNow] = reactExports.useState(() => Date.now());
  reactExports.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}
function stockOutcomeLabel(outcome, t) {
  if (!outcome) return null;
  if (outcome === "release_only") return t("Released reservation", "ቦታ ማስያዝ ተለቋል");
  if (outcome === "wastage") return t("Recorded as wastage", "እንደ ብክነት ተመዝግቧል");
  if (outcome === "reversal") return t("Stock reversed", "ክምችት ተመልሷል");
  if (outcome === "packaged_return") return t("Packaged stock restored", "የታሸገ ክምችት ተመልሷል");
  return outcome;
}
function formatQty(qty, unitLabel) {
  const value = qty.toLocaleString(void 0, {
    maximumFractionDigits: 3
  });
  return unitLabel ? `${value} ${unitLabel}` : `${value}x`;
}
function shiftDateKey(base, days) {
  const [y, m, d] = base.split("-").map(Number);
  const date = new Date(y, (m ?? 1) - 1, d ?? 1);
  date.setDate(date.getDate() + days);
  return dateKey(date);
}
function defaultOrdersFilters() {
  const today = dateKey();
  return {
    ...EMPTY_ORDERS_FILTERS,
    dateFrom: today,
    dateTo: today
  };
}
function statusesForServerFetch(tab, status) {
  if (status === "PAYMENT_PENDING") return void 0;
  if (status !== "All") return [status];
  switch (tab) {
    case "completed":
      return ["CLOSED"];
    case "cancelled":
      return ["CANCELLED"];
    case "returned":
      return ["RETURNED"];
    case "ready":
      return ["READY TO SERVE"];
    case "payment":
      return ["RECEIPT_GENERATED", "SERVED", "READY TO SERVE"];
    case "active":
      return ["PENDING_CASHIER", "NEW", "ACCEPTED", "PREPARING", "PARTIALLY READY", "SERVED"];
    default:
      return void 0;
  }
}
function Orders() {
  const store = useStore();
  const {
    user,
    users
  } = useAuth();
  const t = useT();
  const lang = useLang();
  const navigate = useNavigate();
  const now = useNow(3e4);
  const [tab, setTab] = reactExports.useState("active");
  const [filters, setFilters] = reactExports.useState(() => defaultOrdersFilters());
  const [filtersOpen, setFiltersOpen] = reactExports.useState(false);
  const [drawerId, setDrawerId] = reactExports.useState(null);
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Set());
  const [focusSelection, setFocusSelection] = reactExports.useState(false);
  const [actionMenuId, setActionMenuId] = reactExports.useState(null);
  const [voidDialog, setVoidDialog] = reactExports.useState(null);
  const [voidReason, setVoidReason] = reactExports.useState("");
  const reasonRef = reactExports.useRef(null);
  const [approveDialog, setApproveDialog] = reactExports.useState(null);
  const [voidReusablePackaged, setVoidReusablePackaged] = reactExports.useState(false);
  const [voidQtys, setVoidQtys] = reactExports.useState({});
  const [returnDialog, setReturnDialog] = reactExports.useState(null);
  const [returnReason, setReturnReason] = reactExports.useState("");
  const [returnQtys, setReturnQtys] = reactExports.useState({});
  const returnReasonRef = reactExports.useRef(null);
  const [restorePackagedStock, setRestorePackagedStock] = reactExports.useState(false);
  const [waiterDialog, setWaiterDialog] = reactExports.useState(null);
  const [priorityDialog, setPriorityDialog] = reactExports.useState(null);
  const [billOrder, setBillOrder] = reactExports.useState(null);
  const [receiptView, setReceiptView] = reactExports.useState(null);
  const [bulkPayOpen, setBulkPayOpen] = reactExports.useState(false);
  const [bulkPayMethod, setBulkPayMethod] = reactExports.useState("Cash");
  const [bulkPayWaiter, setBulkPayWaiter] = reactExports.useState("");
  const [bulkPayAmount, setBulkPayAmount] = reactExports.useState(0);
  const [bulkPayIds, setBulkPayIds] = reactExports.useState([]);
  const [ticketPreview, setTicketPreview] = reactExports.useState(null);
  const [skippedStockItems, setSkippedStockItems] = reactExports.useState([]);
  const [transferDialog, setTransferDialog] = reactExports.useState(null);
  const [mergeDialog, setMergeDialog] = reactExports.useState(null);
  const [splitDialog, setSplitDialog] = reactExports.useState(null);
  const [transferOpen, setTransferOpen] = reactExports.useState(false);
  const [transferFrom, setTransferFrom] = reactExports.useState("");
  const [transferTo, setTransferTo] = reactExports.useState("");
  const [transferSelectedIds, setTransferSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [serverMode, setServerMode] = reactExports.useState(() => isBackendConfigured);
  const [serverPage, setServerPage] = reactExports.useState(1);
  const [serverTotal, setServerTotal] = reactExports.useState(0);
  const [serverLoading, setServerLoading] = reactExports.useState(false);
  const [serverRows, setServerRows] = reactExports.useState([]);
  const tableScrollRef = reactExports.useRef(null);
  const tableHeaderScrollRef = reactExports.useRef(null);
  const isWaiter = user?.role === "Waiter";
  const isManager = user?.role === "Branch Manager";
  const canApproveReturns = canApproveOrderReturns(user?.role);
  const canApproveVoids = canApproveOrderVoids(user?.role);
  const canApproveTransfers = canApproveWaiterBillTransfers(user?.role);
  const canManageBills = user?.role === "Cashier" || isManager || canApproveVoids;
  const canTransferBills = isWaiter || canManageBills || canApproveTransfers;
  const canViewInventory = isManager || user?.role === "Inventory Administrator" || user?.role === "Store Manager" || user?.role === "Auditor";
  const canAccept = canManageBills;
  const scopedOrders = reactExports.useMemo(() => isWaiter && user ? store.orders.filter((order) => assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)) : store.orders, [isWaiter, user, store.orders]);
  const stockModule = useStockManagementModule();
  const summary = reactExports.useMemo(() => {
    const base = computeOrdersSummary(scopedOrders, now);
    const todayOrderCount = scopedOrders.filter((order) => isOrderToday(order)).length;
    const todaySales = buildDashboardTodaySlice(store.salesRecords, [], store.payments, stockModule.closings).summary.revenue;
    const waiterScoped = isWaiter && user ? buildDashboardTodaySlice(store.salesRecords.filter((row) => assignedWaiterMatches(row.waiter, user)), [], [], stockModule.closings).summary.revenue : todaySales;
    return {
      ...base,
      totalToday: todayOrderCount,
      salesToday: waiterScoped
    };
  }, [isWaiter, now, scopedOrders, stockModule.closings, store.payments, store.salesRecords, user]);
  const workspaceOrders = reactExports.useMemo(() => {
    if (!serverMode || !isBackendConfigured) return scopedOrders;
    const localById = new Map(store.orders.map((order) => [order.id, order]));
    const overlayed = serverRows.map((row) => {
      const local = localById.get(row.id);
      return local ? preferSettledOrder(local, row) : row;
    });
    const seen = new Set(overlayed.map((order) => order.id));
    const extras = scopedOrders.filter((order) => !seen.has(order.id));
    return [...extras, ...overlayed];
  }, [scopedOrders, serverMode, serverRows, store.orders]);
  const selectedOrders = reactExports.useMemo(() => {
    const byId = /* @__PURE__ */ new Map();
    for (const order of workspaceOrders) byId.set(order.id, order);
    for (const order of store.orders) {
      if (!byId.has(order.id)) byId.set(order.id, order);
    }
    return [...selected].map((id) => byId.get(id)).filter((order) => Boolean(order));
  }, [selected, store.orders, workspaceOrders]);
  const list = reactExports.useMemo(() => {
    const waiterScoped = isWaiter && user ? workspaceOrders.filter((order) => assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)) : workspaceOrders;
    const filtered = filterOrders(waiterScoped, filters, {
      currentUserName: user?.name,
      tab
    });
    if (!focusSelection || selected.size === 0) return filtered;
    const focused = filtered.filter((order) => selected.has(order.id));
    if (focused.length > 0) return focused;
    return waiterScoped.filter((order) => selected.has(order.id));
  }, [filters, focusSelection, isWaiter, selected, tab, user, workspaceOrders]);
  const tabCounts = reactExports.useMemo(() => countOrdersByTab(filterOrders(workspaceOrders, {
    ...filters,
    status: "All"
  }, {
    currentUserName: user?.name,
    tab: "all"
  })), [workspaceOrders, filters, user?.name]);
  const todayCounts = reactExports.useMemo(() => countOrdersByTab(scopedOrders.filter((order) => isOrderToday(order))), [scopedOrders]);
  const pageSize = serverMode ? 50 : 100;
  const [page, setPage] = reactExports.useState(1);
  const paged = reactExports.useMemo(() => paginateOrders(list, page, pageSize), [list, page, pageSize]);
  const pageRows = serverMode ? list : paged.rows;
  const ordersGrid = canManageBills ? ORDERS_ROW_GRID_SELECT : ORDERS_ROW_GRID;
  const pageAllSelected = pageRows.length > 0 && pageRows.every((order) => selected.has(order.id));
  reactExports.useEffect(() => {
    setPage(1);
    setServerPage(1);
  }, [tab, filters, serverMode]);
  reactExports.useEffect(() => {
    let active = true;
    let disconnect;
    void connectOrdersSocket().then((fn) => {
      if (active) disconnect = fn;
      else fn?.();
    });
    const unsubscribe = subscribeOrdersSocket(() => {
    });
    return () => {
      active = false;
      unsubscribe();
      disconnect?.();
    };
  }, []);
  reactExports.useEffect(() => {
    if (!serverMode || !isBackendConfigured) return;
    let cancelled = false;
    const today = dateKey();
    const fromDate = filters.quick === "today" ? today : filters.dateFrom || filters.dateTo || void 0;
    const toDate = filters.quick === "today" ? today : filters.dateTo || filters.dateFrom || void 0;
    setServerLoading(true);
    void fetchOrdersPage({
      page: serverPage,
      pageSize: 50,
      statuses: statusesForServerFetch(tab, filters.status),
      fromDate,
      toDate
    }).then((result) => {
      if (cancelled) return;
      setServerTotal(result.total);
      setServerRows(result.rows);
    }).catch((error) => {
      if (!cancelled) {
        setServerRows([]);
        showError(error instanceof Error ? error.message : t("Server page load failed", "የሰርቨር ገጽ መጫን አልተሳካም"));
      }
    }).finally(() => {
      if (!cancelled) setServerLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [filters.dateFrom, filters.dateTo, filters.quick, filters.status, serverMode, serverPage, t, tab]);
  const virtualizer = useVirtualizer({
    count: pageRows.length,
    getScrollElement: () => tableScrollRef.current,
    estimateSize: () => 88,
    overscan: 10
  });
  const drawerOrder = drawerId ? scopedOrders.find((order) => order.id === drawerId) ?? serverRows.find((order) => order.id === drawerId) ?? store.orders.find((order) => order.id === drawerId) ?? null : null;
  const waiterNames = reactExports.useMemo(() => {
    const fromStaff = users.filter((staffUser) => staffUser.role === "Waiter").map((staffUser) => staffUser.name);
    const fromOrders = scopedOrders.map((order) => order.waiter).filter(Boolean);
    return Array.from(/* @__PURE__ */ new Set([...fromStaff, ...fromOrders])).sort((a, b) => a.localeCompare(b));
  }, [scopedOrders, users]);
  const stations = reactExports.useMemo(() => store.menuStations, [store.menuStations]);
  const transferSourceWaiter = isWaiter ? user?.name ?? "" : transferFrom;
  const transferCandidateBills = reactExports.useMemo(() => openBillsOwnedByWaiter(store.orders, transferSourceWaiter), [store.orders, transferSourceWaiter]);
  const pendingTransferGroups = reactExports.useMemo(() => {
    if (!canApproveTransfers) return [];
    const pending = ordersWithPendingWaiterTransfer(store.orders);
    const groups = /* @__PURE__ */ new Map();
    for (const order of pending) {
      const from = order.waiter.trim();
      const to = order.waiterTransferRequestedTo?.trim() || "";
      if (!from || !to) continue;
      const key = `${from.toLowerCase()}=>${to.toLowerCase()}`;
      const current = groups.get(key) ?? {
        from,
        to,
        orderIds: [],
        bills: []
      };
      current.orderIds.push(order.id);
      current.bills.push(order);
      groups.set(key, current);
    }
    return [...groups.values()];
  }, [canApproveTransfers, store.orders]);
  const pendingReturnOrders = reactExports.useMemo(() => canApproveReturns ? store.orders.filter((order) => canApproveReturnOrder(order)) : [], [canApproveReturns, store.orders]);
  const waiterUnpaid = reactExports.useMemo(() => {
    const dateScoped = workspaceOrders.filter((order) => {
      if (filters.waiter && order.waiter !== filters.waiter) return false;
      if (!filters.dateFrom && !filters.dateTo) return true;
      const day = parseOrderDayKey(order);
      if (!day) return false;
      if (filters.dateFrom && day < filters.dateFrom) return false;
      if (filters.dateTo && day > filters.dateTo) return false;
      return true;
    });
    return summarizeWaiterUnpaid(dateScoped);
  }, [filters.dateFrom, filters.dateTo, filters.waiter, workspaceOrders]);
  const waiterUnpaidTotal = reactExports.useMemo(() => ({
    bills: waiterUnpaid.reduce((sum, row) => sum + row.bills, 0),
    amount: waiterUnpaid.reduce((sum, row) => sum + row.amount, 0)
  }), [waiterUnpaid]);
  const waiterUnpaidDateLabel = reactExports.useMemo(() => {
    if (!filters.dateFrom && !filters.dateTo) return null;
    return [filters.dateFrom || "…", filters.dateTo || "…"].join(" – ");
  }, [filters.dateFrom, filters.dateTo]);
  const selectedUnpaid = reactExports.useMemo(() => selectedOrders.filter((order) => orderOutstandingAmount(order) > 0), [selectedOrders]);
  const selectedUnpaidAmount = reactExports.useMemo(() => selectedUnpaid.reduce((sum, order) => sum + orderOutstandingAmount(order), 0), [selectedUnpaid]);
  const settleOnUnpaidCard = canManageBills && waiterUnpaid.length > 0;
  const hideBulkBarForUnpaid = settleOnUnpaidCard && selectedUnpaid.length > 0 && selected.size === selectedUnpaid.length;
  function openBillTransfer() {
    const from = isWaiter ? user?.name ?? "" : filters.waiter || waiterNames[0] || "";
    const to = waiterNames.find((name) => !assignedWaiterMatches(name, from)) ?? "";
    setTransferFrom(from);
    setTransferTo(to);
    const bills = openBillsOwnedByWaiter(store.orders, from);
    setTransferSelectedIds(new Set(bills.map((order) => order.id)));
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
    if (!user) return;
    const from = isWaiter ? user.name : transferFrom;
    const selected2 = [...transferSelectedIds];
    if (selected2.length === 0) {
      showError(t("Select at least one bill.", "ቢያንስ አንድ ሂሳብ ይምረጡ።"));
      return;
    }
    if (isWaiter) {
      const result2 = store.requestWaiterBillTransfer(from, transferTo, user.name, selected2);
      if (!result2.ok) {
        showError(result2.error ?? t("Could not request transfer.", "ማስተላለፍ መጠየቅ አልተቻለም።"));
        return;
      }
      showSuccess(t(`${result2.requested} bill(s) sent for cashier/manager approval.`, `${result2.requested} ሂሳብ ለካሸር/ሥራ አስኪያጅ ማፅደቂያ ተልኳል።`));
      setTransferOpen(false);
      return;
    }
    const result = store.transferWaiterBills(from, transferTo, user.name, selected2);
    if (!result.ok) {
      showError(result.error ?? t("Could not transfer bills.", "ሂሳቦችን ማስተላለፍ አልተቻለም።"));
      return;
    }
    showSuccess(t(`${result.transferred} bill(s) transferred to ${transferTo}.`, `${result.transferred} ሂሳብ ወደ ${transferTo} ተላልፏል።`));
    setTransferOpen(false);
  }
  function approvePendingTransfer(fromWaiter, toWaiter, orderIds) {
    if (!user) return;
    const result = store.approveWaiterBillTransfer(fromWaiter, toWaiter, user.name, orderIds);
    if (!result.ok) {
      showError(result.error ?? t("Could not approve transfer.", "ማስተላለፍ ማፅደቅ አልተቻለም።"));
      return;
    }
    showSuccess(t(`${result.transferred} bill(s) transferred to ${toWaiter}.`, `${result.transferred} ሂሳብ ወደ ${toWaiter} ተላልፏል።`));
  }
  function rejectPendingTransfer(orderIds) {
    const result = store.rejectWaiterBillTransfer(orderIds);
    if (!result.ok) {
      showError(result.error ?? t("Could not reject transfer.", "ማስተላለፍ መሰረዝ አልተቻለም።"));
      return;
    }
    showSuccess(t("Transfer request rejected.", "የማስተላለፊያ ጥያቄ ተሰርዟል።"));
  }
  function patchFilters(patch) {
    setFilters((prev) => ({
      ...prev,
      ...patch
    }));
  }
  function statusLabel(status) {
    const found = STATUS_BAR.find((item) => item.id === status);
    if (found) return t(found.en, found.am);
    return status;
  }
  function paymentShort(order) {
    const pay = displayPaymentStatus(order);
    if (pay === "Paid") return t("Paid", "ተከፍሏል");
    if (pay === "Refunded") return t("Refunded", "ተመልሷል");
    if (pay === "Partially Paid" || order.receipt || order.status === "RECEIPT_GENERATED") {
      return t("Pending", "እየጠበቀ");
    }
    return t("Unpaid", "ያልተከፈለ");
  }
  function paymentTone(order) {
    const pay = displayPaymentStatus(order);
    if (pay === "Paid") return "Paid";
    if (pay === "Refunded") return "Refunded";
    if (pay === "Partially Paid" || order.receipt || order.status === "RECEIPT_GENERATED") {
      return "Partially Paid";
    }
    return "Unpaid";
  }
  function renderPaymentPill(order) {
    const tone = paymentTone(order);
    const stronger = tone === "Unpaid" ? "bg-amber-500/20 text-amber-900 dark:text-amber-200 ring-1 ring-amber-500/40 font-semibold" : tone === "Paid" ? "bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 ring-1 ring-emerald-500/35 font-semibold" : `${paymentBadgeClass(tone)} font-semibold ring-1 ring-current/15`;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex h-5 items-center whitespace-nowrap rounded-full px-2 text-[10px] ${stronger}`, children: paymentShort(order) });
  }
  function compactStatusLabel(status) {
    if (status === "READY TO SERVE") return t("Ready", "ዝግጁ");
    if (status === "PENDING_CASHIER") return t("Waiting", "እየጠበቀ");
    if (status === "RECEIPT_GENERATED") return t("Receipt", "ደረሰኝ");
    if (status === "RETURNED") return t("Returned", "ተመልሷል");
    if (status === "CANCELLED") return t("Cancelled", "ተሰርዟል");
    return statusLabel(status);
  }
  function delayHint(order) {
    if (!isOrderDelayed(order, now)) return null;
    const minutes = delayedElapsedMinutes(order, now);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-semibold text-red-600", title: t("Delayed", "ዘግይቷል"), children: [
      minutes,
      " ",
      t("min", "ደቂቃ")
    ] });
  }
  function rowTone(order) {
    if (order.status === "READY TO SERVE" && !order.receipt) return "bg-emerald-500/8";
    if (order.status === "CANCELLED" || order.status === "RETURNED") return "bg-rose-500/5 opacity-90";
    if (order.status === "CLOSED") return "bg-muted/20 text-muted-foreground";
    if (isOrderDelayed(order, now)) return "bg-red-500/5";
    return "bg-card";
  }
  const todayKeyValue = dateKey();
  const isDefaultTodayFilter = filters.dateFrom === todayKeyValue && filters.dateTo === todayKeyValue && filters.quick === "none";
  const hasExtraFilters = filters.status !== "All" || Boolean(filters.station) || Boolean(filters.waiter) || Boolean(filters.area) || Boolean(filters.table.trim()) || Boolean(filters.paymentStatus) || Boolean(filters.search.trim()) || Boolean(filters.dateFrom || filters.dateTo) && !isDefaultTodayFilter || filters.quick !== "none" && filters.quick !== "today";
  const activeFilterChips = reactExports.useMemo(() => {
    const chips = [];
    if (filters.search.trim()) {
      chips.push({
        key: "search",
        label: filters.search.trim(),
        clear: {
          search: "",
          orderNo: ""
        }
      });
    }
    if (filters.status !== "All") {
      chips.push({
        key: "status",
        label: statusLabel(filters.status),
        clear: {
          status: "All"
        }
      });
    }
    if (filters.station) chips.push({
      key: "station",
      label: filters.station,
      clear: {
        station: ""
      }
    });
    if (filters.waiter) chips.push({
      key: "waiter",
      label: filters.waiter,
      clear: {
        waiter: ""
      }
    });
    if (filters.area) chips.push({
      key: "area",
      label: filters.area,
      clear: {
        area: ""
      }
    });
    if (filters.table.trim()) chips.push({
      key: "table",
      label: filters.table.trim(),
      clear: {
        table: ""
      }
    });
    if (filters.paymentStatus) {
      chips.push({
        key: "pay",
        label: filters.paymentStatus,
        clear: {
          paymentStatus: ""
        }
      });
    }
    if (filters.dateFrom || filters.dateTo) {
      const todayOnly = filters.dateFrom === todayKeyValue && filters.dateTo === todayKeyValue;
      chips.push({
        key: "date",
        label: todayOnly ? t("Today", "ዛሬ") : `${t("Date", "ቀን")}: ${[filters.dateFrom || "…", filters.dateTo || "…"].join(" – ")}`,
        clear: {
          dateFrom: "",
          dateTo: ""
        }
      });
    }
    if (filters.quick !== "none") {
      const q = QUICK_FILTERS.find((item) => item.id === filters.quick);
      if (q) chips.push({
        key: "quick",
        label: t(q.en, q.am),
        clear: {
          quick: "none"
        }
      });
    }
    return chips;
  }, [filters, t, todayKeyValue]);
  function acceptOrder(orderId) {
    if (!user) return;
    store.acceptWaiterOrder(orderId, user.name);
  }
  function selectedQtyLines(qtys) {
    return Object.entries(qtys).map(([index, qty]) => ({
      index: Number(index),
      qty: Number(qty)
    })).filter((row) => Number.isInteger(row.index) && row.qty > 0);
  }
  function setVoidLineQty(index, qty, maxQty) {
    const next = Math.min(Math.max(0, qty), maxQty);
    setVoidQtys((prev) => {
      const copy = {
        ...prev
      };
      if (next <= 0) delete copy[index];
      else copy[index] = next;
      return copy;
    });
  }
  function requestVoid(orderId, orderNo, presetQtys) {
    setVoidReason("");
    setVoidQtys(presetQtys ?? {});
    setVoidDialog({
      orderId,
      orderNo
    });
    setTimeout(() => reasonRef.current?.focus(), 50);
  }
  function submitVoidRequest() {
    if (!user || !voidDialog) return;
    const voidLines = selectedQtyLines(voidQtys);
    if (voidLines.length === 0) {
      showError(t("Select at least one item quantity to void.", "ቢያንስ አንድ እቃ መጠን ይምረጡ።"));
      return;
    }
    store.requestVoidOrder(voidDialog.orderId, user.name, voidReason, voidLines);
    showSuccess(t("Void request sent to manager", "የሰረዛ ጥያቄ ለሥራ አስኪያጅ ተልኳል"));
    setVoidDialog(null);
    setVoidQtys({});
  }
  function approveVoid(orderId) {
    if (!user || !canApproveVoids) return;
    const voidLines = selectedQtyLines(voidQtys);
    if (voidLines.length === 0) {
      showError(t("Select at least one item quantity to void.", "ቢያንስ አንድ እቃ መጠን ይምረጡ።"));
      return;
    }
    const result = store.approveVoidOrder(orderId, user.name, {
      reusablePackaged: voidReusablePackaged,
      reason: approveDialog?.reason || voidReason,
      direct: !store.orders.find((row) => row.id === orderId)?.voidRequestedBy,
      voidLines
    });
    if (!result.ok) {
      showError(result.error ?? t("Could not void order", "ትዕዛዙን መሰረዝ አልተቻለም"));
      return;
    }
    showSuccess(t("Selected items voided", "የተመረጡት እቃዎች ተሰርዘዋል"));
    setApproveDialog(null);
    setVoidReusablePackaged(false);
    setVoidQtys({});
  }
  function rejectVoid(orderId) {
    if (!user || !canApproveVoids) return;
    store.rejectVoidOrder(orderId, user.name);
    setApproveDialog(null);
    setVoidReusablePackaged(false);
    setVoidQtys({});
  }
  function openManagerVoid(orderId, orderNo, presetQtys) {
    if (!user || !canApproveVoids) return;
    const order = store.orders.find((row) => row.id === orderId);
    setVoidReusablePackaged(false);
    setVoidQtys(presetQtys ?? (order?.voidRequestedLines?.length ? returnQtyMapFromLines(order.voidRequestedLines) : {}));
    setApproveDialog({
      orderId,
      orderNo,
      requestedBy: order?.voidRequestedBy || user.name,
      reason: order?.voidReason || t("Manager void", "የሥራ አስኪያጅ ሰረዛ")
    });
  }
  function openReturnOrder(order, presetQtys) {
    if (canApproveReturns) {
      if (!canRequestReturnOrder(order) && !canApproveReturnOrder(order)) return;
    } else if (!canRequestReturnOrder(order)) {
      return;
    }
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    setReturnReason(fresh.returnReason ?? "");
    const pending = Boolean(fresh.returnRequestedBy);
    if (presetQtys) {
      setReturnQtys(presetQtys);
    } else if (pending && fresh.returnRequestedLines?.length) {
      setReturnQtys(returnQtyMapFromLines(fresh.returnRequestedLines));
    } else {
      setReturnQtys({});
    }
    setRestorePackagedStock(false);
    setReturnDialog({
      orderId: fresh.id,
      orderNo: fresh.orderNo,
      requestedBy: fresh.returnRequestedBy,
      pending
    });
    setTimeout(() => returnReasonRef.current?.focus(), 50);
  }
  function renderOrderLineQtyPicker(orderId, qtys, setQty, titleEn, titleAm) {
    const order = store.orders.find((row) => row.id === orderId);
    if (!order?.items.length) return null;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-medium text-muted-foreground", children: t(titleEn, titleAm) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-xs font-medium text-ember hover:underline", onClick: () => (titleEn.includes("void") ? setVoidQtys : setReturnQtys)(Object.fromEntries(order.items.map((line, index) => [index, line.qty]))), children: t("All", "ሁሉም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-xs font-medium text-muted-foreground hover:underline", onClick: () => titleEn.includes("void") ? setVoidQtys({}) : setReturnQtys({}), children: t("None", "ምንም") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-56 space-y-1.5 overflow-y-auto rounded-lg border border-border p-2", children: order.items.map((line, index) => {
        const selectedQty = qtys[index] ?? 0;
        const checked = selectedQty > 0;
        const step = Number.isInteger(line.qty) ? 1 : 0.1;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-md px-2 py-1.5 text-sm ${checked ? "bg-ember/5" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4", checked, onChange: () => setQty(index, checked ? 0 : line.qty, line.qty) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate", children: [
              line.qty,
              line.unitLabel ? ` ${line.unitLabel}` : "x",
              " ",
              line.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-mono text-xs text-muted-foreground", children: formatETB((line.unitPrice ?? 0) * (selectedQty || line.qty)) })
          ] }),
          checked ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center justify-between gap-2 pl-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: t("Qty", "መጠን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "inline-flex size-7 items-center justify-center rounded-md border border-border", onClick: () => setQty(index, selectedQty - step, line.qty), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-3.5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: step, max: line.qty, step, value: selectedQty, onChange: (e) => setQty(index, Number(e.target.value) || 0, line.qty), className: "h-7 w-16 rounded-md border border-border bg-card px-1.5 text-center text-xs font-semibold tabular-nums" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "inline-flex size-7 items-center justify-center rounded-md border border-border", onClick: () => setQty(index, selectedQty + step, line.qty), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
                "/ ",
                line.qty,
                line.unitLabel ? ` ${line.unitLabel}` : ""
              ] })
            ] })
          ] }) : null
        ] }, `${line.name}-${index}`);
      }) })
    ] });
  }
  function setReturnLineQty(index, qty, maxQty) {
    const next = Math.min(Math.max(0, qty), maxQty);
    setReturnQtys((prev) => {
      const copy = {
        ...prev
      };
      if (next <= 0) delete copy[index];
      else copy[index] = next;
      return copy;
    });
  }
  function closeReturnDialog() {
    setReturnDialog(null);
    setReturnQtys({});
    setReturnReason("");
    setRestorePackagedStock(false);
  }
  function submitReturnOrder() {
    if (!user || !returnDialog) return;
    if (!returnReason.trim()) return;
    const returnLines = Object.entries(returnQtys).map(([index, qty]) => ({
      index: Number(index),
      qty: Number(qty)
    })).filter((row) => Number.isInteger(row.index) && row.qty > 0);
    if (returnLines.length === 0) {
      showError(t("Select at least one item quantity to return.", "ቢያንስ አንድ እቃ መጠን ይምረጡ።"));
      return;
    }
    if (!canApproveReturns) {
      store.requestReturnOrder(returnDialog.orderId, user.name, returnReason.trim(), returnLines);
      showSuccess(t("Return request sent to manager", "የመልስ ጥያቄ ለሥራ አስኪያጅ ተልኳል"));
      closeReturnDialog();
      return;
    }
    const orderBefore = store.orders.find((order) => order.id === returnDialog.orderId);
    const returningAll = !!orderBefore && returnLines.length === orderBefore.items.length && returnLines.every((row) => row.qty >= (orderBefore.items[row.index]?.qty ?? 0));
    const result = store.approveReturnOrder(returnDialog.orderId, user.name, {
      restorePackagedStock,
      reason: returnReason.trim(),
      direct: !returnDialog.pending,
      returnLines
    });
    if (!result.ok) {
      showError(result.error ?? t("Could not return order", "ትዕዛዙን መመለስ አልተቻለም"));
      return;
    }
    showSuccess(returningAll ? t("Order returned", "ትዕዛዙ ተመልሷል") : t("Selected quantity returned", "የተመረጠው መጠን ተመልሷል"));
    closeReturnDialog();
  }
  function rejectReturn(orderId) {
    store.rejectReturnOrder(orderId);
    if (returnDialog?.orderId === orderId) closeReturnDialog();
  }
  function applyDateRange(dateFrom, dateTo) {
    setTab("all");
    patchFilters({
      dateFrom,
      dateTo,
      quick: "none"
    });
  }
  function applySummaryFilter(status) {
    {
      setTab("completed");
      setFilters(defaultOrdersFilters());
      return;
    }
  }
  function clearSelection() {
    setSelected(/* @__PURE__ */ new Set());
    setFocusSelection(false);
  }
  function unpaidInDateRange() {
    return workspaceOrders.filter((order) => {
      if (orderOutstandingAmount(order) <= 0) return false;
      if (!filters.dateFrom && !filters.dateTo) return true;
      const day = parseOrderDayKey(order);
      if (!day) return false;
      if (filters.dateFrom && day < filters.dateFrom) return false;
      if (filters.dateTo && day > filters.dateTo) return false;
      return true;
    });
  }
  function toggleSelectedIds(ids, force) {
    setSelected((prev) => {
      const next = new Set(prev);
      const allOn = ids.length > 0 && ids.every((id) => next.has(id));
      const turnOn = force === "on" || force !== "off" && !allOn;
      for (const id of ids) {
        if (turnOn) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }
  function toggleOrderSelected(orderId) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(orderId)) next.delete(orderId);
      else next.add(orderId);
      return next;
    });
  }
  function bulkExport() {
    exportOrdersCsv(selectedOrders.length ? selectedOrders : list);
  }
  function bulkPriority(priority) {
    for (const order of selectedOrders) store.updateOrderPriority(order.id, priority);
    clearSelection();
  }
  function bulkAssignWaiter(waiter) {
    if (!waiter.trim()) return;
    for (const order of selectedOrders) store.updateOrderWaiter(order.id, waiter.trim());
    clearSelection();
  }
  function bulkPrintKitchen() {
    const targets = selectedOrders.filter(orderHasManualDeliveryStations);
    if (targets.length === 0) {
      showError(t("No station Bono items in selection.", "በምርጫው ውስጥ የጣቢያ ቦኖ እቃ የለም።"));
      return;
    }
    setTicketPreview({
      orders: targets
    });
    clearSelection();
  }
  function openTicketPreview(order) {
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    if (fresh.items.length === 0 && fresh.stationTickets.length === 0) return;
    setTicketPreview({
      orders: [fresh]
    });
  }
  function bulkCancelSelected() {
    if (!user || !isManager) return;
    const result = store.bulkCancelOrders(selectedOrders.map((order) => order.id), user.name, t("Bulk cancel", "ጅምላ ሰረዛ"));
    if (result.failed.length) {
      showError(`${result.cancelled} cancelled, ${result.failed.length} failed`);
    }
    clearSelection();
  }
  function bulkCloseSelected() {
    if (!user || !canManageBills) return;
    const result = store.bulkCloseOrders(selectedOrders.map((order) => order.id), user.name);
    if (result.failed.length) {
      showError(`${result.closed} closed, ${result.failed.length} failed (payment required)`);
    }
    clearSelection();
  }
  function unpaidOrdersForWaiter(waiterName) {
    const key = waiterName.trim().toLowerCase();
    return workspaceOrders.filter((order) => {
      if (orderOutstandingAmount(order) <= 0) return false;
      if (filters.dateFrom || filters.dateTo) {
        const day = parseOrderDayKey(order);
        if (!day) return false;
        if (filters.dateFrom && day < filters.dateFrom) return false;
        if (filters.dateTo && day > filters.dateTo) return false;
      }
      const waiter = order.waiter?.trim() || "Unassigned";
      if (key === "unassigned") return !order.waiter?.trim();
      return waiter.toLowerCase() === key;
    });
  }
  function selectWaiterUnpaid(waiterName) {
    const unpaid = unpaidOrdersForWaiter(waiterName);
    if (unpaid.length === 0) {
      showError(t("No unpaid bills for this waiter.", "ለዚህ አስተናጋጅ ያልተከፈለ ሂሳብ የለም።"));
      return;
    }
    setTab("all");
    patchFilters({
      waiter: "",
      paymentStatus: "",
      status: "All",
      quick: "none"
    });
    toggleSelectedIds(unpaid.map((order) => order.id));
    setFocusSelection(true);
    showSuccess(t(`${unpaid.length} unpaid bill(s) selected for ${waiterName}`, `${unpaid.length} ያልተከፈሉ ሂሳቦች ለ ${waiterName} ተመርጠዋል`));
  }
  function selectAllUnpaidBills() {
    const unpaid = unpaidInDateRange();
    if (unpaid.length === 0) {
      showError(t("No unpaid bills for this date range.", "ለዚህ የቀን ክልል ያልተከፈለ ሂሳብ የለም።"));
      return;
    }
    const ids = unpaid.map((order) => order.id);
    const allOn = ids.every((id) => selected.has(id));
    setTab("all");
    patchFilters({
      waiter: "",
      paymentStatus: "",
      status: "All",
      quick: "none"
    });
    toggleSelectedIds(ids, allOn ? "off" : "on");
    setFocusSelection(!allOn);
    if (!allOn) {
      showSuccess(t(`${unpaid.length} unpaid bill(s) selected`, `${unpaid.length} ያልተከፈሉ ሂሳቦች ተመርጠዋል`));
    }
  }
  function bulkGenerateReceipts(orders = selectedOrders) {
    if (!user || !canManageBills) return;
    let generated = 0;
    let already = 0;
    let skipped = 0;
    const receiptOpts = {
      generatedBy: user.name,
      allowPendingCashier: true
    };
    for (const order of orders) {
      const fresh = store.orders.find((row) => row.id === order.id) ?? order;
      if (fresh.receipt) {
        already += 1;
        continue;
      }
      if (!canGenerateReceipt(fresh, {
        allowPendingCashier: true
      })) {
        skipped += 1;
        continue;
      }
      const receipt = store.generateReceipt(fresh.id, receiptOpts, fresh);
      if (receipt) generated += 1;
      else skipped += 1;
    }
    if (generated === 0 && already === 0) {
      showError(t("No selected orders are ready for a receipt yet.", "ከተመረጡት ትዕዛዞች ደረሰኝ ለመፍጠር ዝግጁ የሆነ የለም።"));
      return;
    }
    showSuccess(t(`Receipts: ${generated} new, ${already} already had one${skipped ? `, ${skipped} skipped` : ""}.`, `ደረሰኞች: ${generated} አዲስ, ${already} ቀድሞ ነበራቸው${skipped ? `, ${skipped} ተዘለዋል` : ""}።`));
  }
  function openBulkPayment(orders = selectedOrders) {
    if (!user || !canManageBills) return;
    const payableIds = [];
    let dueTotal = 0;
    const waiters = /* @__PURE__ */ new Set();
    let skipped = 0;
    const receiptOpts = {
      generatedBy: user.name,
      allowPendingCashier: true
    };
    for (const order of orders) {
      const fresh = store.orders.find((row) => row.id === order.id) ?? order;
      if (orderOutstandingAmount(fresh) <= 0) {
        skipped += 1;
        continue;
      }
      let working = fresh;
      if (!working.receipt) {
        if (!canGenerateReceipt(working, {
          allowPendingCashier: true
        })) {
          skipped += 1;
          continue;
        }
        const receipt = store.generateReceipt(working.id, receiptOpts, working);
        if (!receipt) {
          skipped += 1;
          continue;
        }
        working = {
          ...working,
          receipt,
          receiptNumber: receipt.receiptNumber,
          total: receipt.grandTotal,
          status: "RECEIPT_GENERATED",
          paymentStatus: "Unpaid",
          lockedForEditing: true
        };
      }
      payableIds.push(working.id);
      dueTotal += working.receipt?.grandTotal ?? working.total;
      if (working.waiter?.trim()) waiters.add(working.waiter.trim());
    }
    if (payableIds.length === 0) {
      showError(t("Select unpaid orders that are ready for payment.", "ለክፍያ ዝግጁ የሆኑ ያልተከፈሉ ትዕዛዞችን ይምረጡ።"));
      return;
    }
    const defaultWaiter = (filters.waiter && filters.waiter !== "All" ? filters.waiter : "") || (waiters.size === 1 ? [...waiters][0] : "") || [...waiters][0] || "";
    setBulkPayIds(payableIds);
    setBulkPayWaiter(defaultWaiter);
    setBulkPayMethod("Cash");
    setBulkPayAmount(Math.ceil(dueTotal / 10) * 10);
    setDrawerId(null);
    setActionMenuId(null);
    setBulkPayOpen(true);
    if (skipped > 0) {
      showError(t(`${skipped} order(s) skipped (already paid or not ready).`, `${skipped} ትዕዛዞች ተዘለዋል (ተከፍለዋል ወይም ዝግጁ አይደሉም)።`));
    }
  }
  function payWaiterUnpaid(waiterName) {
    const unpaid = unpaidOrdersForWaiter(waiterName);
    if (unpaid.length === 0) {
      showError(t("No unpaid bills for this waiter.", "ለዚህ አስተናጋጅ ያልተከፈለ ሂሳብ የለም።"));
      return;
    }
    setTab("all");
    patchFilters({
      waiter: "",
      paymentStatus: "",
      status: "All",
      quick: "none"
    });
    toggleSelectedIds(unpaid.map((order) => order.id), "on");
    setFocusSelection(true);
    openBulkPayment(unpaid);
  }
  function paySelectedUnpaid() {
    const targets = selectedOrders.filter((order) => orderOutstandingAmount(order) > 0);
    const unpaid = targets.length > 0 ? targets : unpaidInDateRange();
    if (unpaid.length === 0) {
      showError(t("Select unpaid bills first.", "መጀመሪያ ያልተከፈሉ ሂሳቦችን ይምረጡ።"));
      return;
    }
    if (targets.length === 0) {
      toggleSelectedIds(unpaid.map((order) => order.id), "on");
      setFocusSelection(true);
    }
    openBulkPayment(unpaid);
  }
  function submitBulkPayment() {
    if (!user || !canManageBills || bulkPayIds.length === 0) return;
    if (!bulkPayWaiter.trim()) {
      showError(t("Select the waiter who collected payment.", "ክፍያ የሰበሰበውን አስተናጋጅ ይምረጡ።"));
      return;
    }
    const dues = bulkPayIds.map((id) => {
      const order = store.orders.find((row) => row.id === id) ?? workspaceOrders.find((row) => row.id === id);
      return {
        id,
        order,
        due: order?.receipt?.grandTotal ?? order?.total ?? 0
      };
    });
    const totalDue = dues.reduce((sum, row) => sum + row.due, 0);
    if (bulkPayAmount + 1e-3 < totalDue) {
      showError(t(`Amount received must cover ${formatETB(totalDue)}.`, `የተቀበለው መጠን ${formatETB(totalDue)} መሸፈን አለበት።`));
      return;
    }
    let paid = 0;
    let failed = 0;
    const paidIds = /* @__PURE__ */ new Set();
    const skippedStock = [];
    let remainingCash = bulkPayAmount;
    dues.forEach((row, index) => {
      const isLast = index === dues.length - 1;
      const amountForBill = isLast ? remainingCash : row.due;
      remainingCash = Math.max(0, remainingCash - row.due);
      const result = store.closeOrderPayment(row.id, {
        method: bulkPayMethod,
        collectedByWaiter: bulkPayWaiter.trim(),
        receivedByCashier: user.name,
        amountReceived: amountForBill,
        keepAsTip: false,
        closedByCashier: user.name
      }, row.order);
      if (result) {
        paid += 1;
        paidIds.add(row.id);
        if (result.skippedItems.length) skippedStock.push(...result.skippedItems);
      } else {
        failed += 1;
      }
    });
    if (paid === 0) {
      showError(t("Could not record payments.", "ክፍያዎችን መመዝገብ አልተቻለም።"));
      return;
    }
    showSuccess(t(`Recorded payment for ${paid} order(s)${failed ? `, ${failed} failed` : ""}.`, `ለ ${paid} ትዕዛዞች ክፍያ ተመዝግቧል${failed ? `, ${failed} አልተሳካም` : ""}።`));
    if (skippedStock.length) setSkippedStockItems(skippedStock);
    if (paidIds.size > 0) {
      setServerRows((prev) => prev.map((order) => paidIds.has(order.id) ? {
        ...order,
        status: "CLOSED",
        paymentStatus: "Paid"
      } : order));
    }
    setBulkPayOpen(false);
    setBulkPayIds([]);
    clearSelection();
  }
  const bulkPayOrders = reactExports.useMemo(() => bulkPayIds.map((id) => store.orders.find((order) => order.id === id) ?? workspaceOrders.find((order) => order.id === id)).filter((order) => Boolean(order)), [bulkPayIds, store.orders, workspaceOrders]);
  const bulkPayDueTotal = reactExports.useMemo(() => bulkPayOrders.reduce((sum, order) => sum + (order.receipt?.grandTotal ?? order.total), 0), [bulkPayOrders]);
  const ledgerForDrawer = reactExports.useMemo(() => {
    if (!drawerOrder || !canViewInventory) return [];
    const ledger = getModuleRecordsSnapshot(STOCK_MODULE_KEYS.ledger, EMPTY_STOCK_LEDGER);
    return ledger.filter((entry) => entry.referenceNo === drawerOrder.id || entry.referenceNo?.includes(drawerOrder.orderNo) || entry.notes?.includes(drawerOrder.orderNo) || entry.reason?.includes(drawerOrder.orderNo) || entry.notes?.includes(drawerOrder.id));
  }, [drawerOrder, canViewInventory]);
  const summaryCards = [{
    key: "today",
    label: t("Today", "ዛሬ"),
    value: String(summary.totalToday),
    onClick: () => {
      setTab("all");
      setFilters(defaultOrdersFilters());
    }
  }, {
    key: "active",
    label: t("Active", "ንቁ"),
    value: String(todayCounts.active),
    onClick: () => {
      setTab("active");
      setFilters(defaultOrdersFilters());
    }
  }, {
    key: "ready",
    label: t("Ready to Serve", "ለማቅረብ ዝግጁ"),
    value: String(todayCounts.ready),
    onClick: () => {
      setTab("ready");
      setFilters(defaultOrdersFilters());
    }
  }, {
    key: "sales",
    label: t("Today's Sales", "የዛሬ ሽያጭ"),
    value: formatETB(summary.salesToday),
    onClick: () => applySummaryFilter()
  }];
  function openOrderBill(order) {
    if (!canManageBills) return;
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    setBillOrder(fresh);
    setActionMenuId(null);
  }
  function renderOrderActions(order) {
    const canOpenBill = canManageBills && order.status !== "PENDING_CASHIER" && (!isFinalOrderStatus(order.status) || Boolean(order.receipt));
    const itemClass = "cursor-pointer";
    const dangerClass = "cursor-pointer text-destructive focus:text-destructive";
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { modal: false, onOpenChange: (next) => setActionMenuId(next ? order.id : null), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { type: "button", className: "size-8 rounded-lg border border-border hover:bg-surface-2 inline-flex items-center justify-center", "aria-label": t("Quick actions", "ፈጣን እርምጃዎች"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "size-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", side: "bottom", sideOffset: 4, collisionPadding: 8, className: "z-[9999] w-56 max-h-80 animate-none data-[state=open]:animate-none data-[state=closed]:animate-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setDrawerId(order.id);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-3.5" }),
          " ",
          t("View Details", "ዝርዝር ተመልከት")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setDrawerId(order.id);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "size-3.5" }),
          " ",
          t("View Audit Trail", "የኦዲት መዝገብ ተመልከት")
        ] }),
        canOpenBill ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => openOrderBill(order), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptText, { className: "size-3.5" }),
          " ",
          t("Order bill", "የትዕዛዝ ሂሳብ")
        ] }) : null,
        canManageBills && order.receipt ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setReceiptView({
            order,
            receipt: order.receipt
          });
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-3.5" }),
          " ",
          t("Preview receipt", "የደረሰኝ ቅድመ እይታ")
        ] }) : null,
        canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setActionMenuId(null);
          void navigate({
            to: "/app/pos",
            search: {
              table: void 0,
              area: void 0,
              waiter: void 0,
              orderId: order.id,
              mode: void 0
            }
          });
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5" }),
          " ",
          t("Edit / Add Items", "አርትዕ / ዕቃ ጨምር")
        ] }) : null,
        canTransferBills && !isFinalOrderStatus(order.status) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setTransferFrom(order.waiter);
          setTransferTo(waiterNames.find((name) => !assignedWaiterMatches(name, order.waiter)) ?? "");
          setTransferSelectedIds(new Set(openBillsOwnedByWaiter(store.orders, order.waiter).map((row) => row.id)));
          setTransferOpen(true);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "size-3.5" }),
          " ",
          t("Transfer open bills", "ክፍት ሂሳቦችን አስተላልፍ")
        ] }) : null,
        canManageBills && !isFinalOrderStatus(order.status) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setTransferDialog({
            orderId: order.id,
            orderNo: order.orderNo,
            tableNumber: order.tableNumber,
            area: order.area
          });
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "size-3.5" }),
          " ",
          t("Transfer Table", "ጠረጴዛ አስተላልፍ")
        ] }) : null,
        canManageBills && !isFinalOrderStatus(order.status) && !order.receipt ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setMergeDialog({
            primaryId: order.id,
            secondaryId: ""
          });
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Merge, { className: "size-3.5" }),
          " ",
          t("Merge Orders", "ትዕዛዞች አዋህድ")
        ] }) : null,
        canManageBills && !isFinalOrderStatus(order.status) && !order.receipt && order.items.length > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setSplitDialog({
            orderId: order.id,
            selected: /* @__PURE__ */ new Set()
          });
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Split, { className: "size-3.5" }),
          " ",
          t("Split Bill", "ሂሳብ ክፈል")
        ] }) : null,
        canManageBills && orderHasManualDeliveryStations(order) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          openTicketPreview(order);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "size-3.5" }),
          " ",
          t("Print Kitchen/Butcher bono", "የኩሽና/ቡቸር ቦኖ አትም")
        ] }) : null,
        bonoTicketsAwaitingPickup(order).map((ticket) => /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          store.advanceManualDeliveryTickets(order.id, "READY", ticket.id);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3.5" }),
          t("{station} ready for pickup", "{station} ለመውሰድ ዝግጁ").replace("{station}", ticket.station)
        ] }, ticket.id)),
        canManageBills && order.receipt ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          store.recordReceiptPrint(order.id);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5" }),
          " ",
          t("Reprint Receipt", "ደረሰኝ እንደገና አትም")
        ] }) : null,
        isManager ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setWaiterDialog({
            orderId: order.id,
            orderNo: order.orderNo,
            waiter: order.waiter
          });
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserRoundCog, { className: "size-3.5" }),
          " ",
          t("Change Waiter", "አስተናጋጅ ቀይር")
        ] }) : null,
        isManager || canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          setPriorityDialog({
            orderId: order.id,
            orderNo: order.orderNo,
            priority: orderPriority(order)
          });
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "size-3.5" }),
          " ",
          t("Change Priority", "ቅድሚያ ቀይር")
        ] }) : null,
        canRequestReturnOrder(order) || canApproveReturnOrder(order) && canApproveReturns ? /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {}) : null,
        canRequestReturnOrder(order) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          openReturnOrder(order);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-3.5" }),
          canApproveReturns ? t("Return order", "ትዕዛዝ መልስ") : t("Request return", "መልስ ጠይቅ")
        ] }) : null,
        canApproveReturnOrder(order) && canApproveReturns ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: itemClass, onSelect: () => {
          openReturnOrder(order);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-3.5" }),
          " ",
          t("Approve return", "መልስ አፅድቅ")
        ] }) : null,
        !isFinalOrderStatus(order.status) && order.status !== "PENDING_CASHIER" ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: canApproveVoids && order.voidRequestedBy ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: dangerClass, onSelect: () => {
          openManagerVoid(order.id, order.orderNo);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-3.5" }),
          " ",
          t("Approve void", "ሰረዛ አፅድቅ")
        ] }) : canApproveVoids ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: dangerClass, onSelect: () => {
          openManagerVoid(order.id, order.orderNo);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }),
          " ",
          t("Void", "ሰርዝ")
        ] }) : !order.voidRequestedBy ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: dangerClass, onSelect: () => {
          requestVoid(order.id, order.orderNo);
          setActionMenuId(null);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }),
          " ",
          t("Request void", "ሰረዛ ጠይቅ")
        ] }) : null }) : null
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Orders", "ትዕዛዞች"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { compact: true, status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      canTransferBills && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: openBillTransfer, className: "h-10 px-3 rounded-lg border border-border text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "size-4" }),
        " ",
        t("Transfer bills", "ሂሳቦችን አስተላልፍ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " ",
        t("New Order", "አዲስ ትዕዛዝ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4", children: summaryCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: card.onClick, className: "rounded-xl border border-border bg-card px-3 py-2.5 text-left hover:bg-surface-2/70 transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground leading-tight", children: card.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl sm:text-2xl font-semibold mt-0.5 tracking-tight", children: card.value })
    ] }, card.key)) }),
    canManageBills && (waiterUnpaid.length > 0 || Boolean(waiterUnpaidDateLabel)) && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mb-4 !p-0 overflow-x-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 px-4 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("Unpaid expected by waiter", "ያልተከፈለ የሚጠበቅ በአስተናጋጅ") }),
        waiterUnpaidDateLabel ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-3.5" }),
          waiterUnpaidDateLabel
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-y border-border text-left text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10 px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4", checked: waiterUnpaidTotal.bills > 0 && unpaidInDateRange().every((order) => selected.has(order.id)), onChange: selectAllUnpaidBills, "aria-label": t("Select all unpaid", "ሁሉንም ያልተከፈለ ምረጥ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 font-medium", children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-right font-medium", children: t("Unpaid bills", "ያልተከፈሉ ሂሳቦች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-right font-medium", children: t("Amount expected", "የሚጠበቀው መጠን") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          waiterUnpaid.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, className: "px-4 py-6 text-center text-sm text-muted-foreground", children: t("No unpaid bills for this date range.", "ለዚህ የቀን ክልል ያልተከፈለ ሂሳብ የለም።") }) }) : waiterUnpaid.map((row) => {
            const waiterBillIds = unpaidOrdersForWaiter(row.waiter).map((order) => order.id);
            const waiterSelected = waiterBillIds.length > 0 && waiterBillIds.every((id) => selected.has(id));
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/70 last:border-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4", checked: waiterSelected, onChange: () => selectWaiterUnpaid(row.waiter), "aria-label": t("Select unpaid bills", "ያልተከፈሉ ሂሳቦችን ምረጥ") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-medium", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => selectWaiterUnpaid(row.waiter), className: "text-left hover:underline hover:text-ember", title: t("Select unpaid bills", "ያልተከፈሉ ሂሳቦችን ምረጥ"), children: row.waiter === "Unassigned" ? t("Unassigned", "ያልተመደበ") : row.waiter }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-right font-mono", children: row.bills }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center justify-end gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(row.amount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => payWaiterUnpaid(row.waiter), className: `${ACTION_BTN} bg-ember text-ember-foreground`, children: t("Pay & close", "ክፈል እና ዝጋ") })
              ] }) })
            ] }, row.waiter);
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-surface-2/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-semibold", children: t("Total expected", "ጠቅላላ የሚጠበቅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-right font-mono", children: waiterUnpaidTotal.bills }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-right font-mono font-semibold", children: formatETB(waiterUnpaidTotal.amount) })
          ] })
        ] })
      ] }),
      selectedUnpaid.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 border-t border-border bg-ember/5 px-4 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mr-auto text-sm font-medium", children: [
          selectedUnpaid.length,
          " ",
          t("selected", "ተመርጠዋል"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 font-mono text-muted-foreground", children: formatETB(selectedUnpaidAmount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => bulkGenerateReceipts(selectedUnpaid), className: `${ACTION_BTN} border border-border bg-card`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-3.5" }),
          t("Generate receipts", "ደረሰኞች ፍጠር")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: paySelectedUnpaid, className: `${ACTION_BTN} bg-ember text-ember-foreground`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-3.5" }),
          t("Close selected bills", "የተመረጡትን ሂሳቦች ዝጋ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: clearSelection, className: `${ACTION_BTN} text-muted-foreground`, children: t("Clear", "አጽዳ") })
      ] }) : null
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 overflow-x-auto mb-3 pb-1", children: WORKSPACE_TABS.map((item) => {
      const count = tabCounts[item.id];
      const active = tab === item.id;
      const ready = item.id === "ready";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setTab(item.id), className: `h-9 px-3 rounded-lg text-xs font-semibold border whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${active ? ready ? "bg-emerald-600 text-white border-emerald-600" : "bg-foreground text-background border-foreground" : ready && count > 0 ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300" : "bg-card border-border text-muted-foreground hover:text-foreground"}`, children: [
        t(item.en, item.am),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${active ? "bg-white/20" : "bg-black/10 dark:bg-white/10"}`, children: count })
      ] }, item.id);
    }) }),
    canApproveReturns && pendingReturnOrders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mb-3 border-rose-500/40 bg-rose-500/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold text-rose-800 dark:text-rose-200", children: t("Return requests need approval", "የመልስ ጥያቄዎች ማፅደቅ ያስፈልጋቸዋል") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-rose-600 px-2 py-0.5 text-[11px] font-semibold text-white", children: pendingReturnOrders.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pendingReturnOrders.map((order) => {
        const itemsSummary = summarizeReturnRequestedLines(order.items, order.returnRequestedLines);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-card p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: order.orderNo }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              order.area,
              " · ",
              order.tableNumber,
              " · ",
              order.waiter,
              " · ",
              formatETB(order.total)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-xs font-medium text-rose-800 dark:text-rose-200", children: [
              t("Requested by", "የጠየቀ"),
              ": ",
              order.returnRequestedBy,
              order.returnReason ? ` — ${order.returnReason}` : ""
            ] }),
            itemsSummary ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: itemsSummary }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => rejectReturn(order.id), className: `${ACTION_BTN} border border-border`, children: t("Reject", "ውድቅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => openReturnOrder(order), className: `${ACTION_BTN} bg-ember text-ember-foreground`, children: t("Review & approve", "ይገምግሙ እና ያፅድቁ") })
          ] })
        ] }, order.id);
      }) })
    ] }) : null,
    canApproveTransfers && pendingTransferGroups.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mb-3 border-amber-500/30 bg-amber-500/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 font-display text-sm font-semibold", children: t("Pending bill transfers", "በመጠባበቅ ላይ ያሉ የሂሳብ ማስተላለፎች") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pendingTransferGroups.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
            group.from,
            " → ",
            group.to
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: group.bills.map((bill) => `${bill.orderNo} (${bill.tableNumber})`).join(" · ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => rejectPendingTransfer(group.orderIds), className: `${ACTION_BTN} border border-border`, children: t("Reject", "ውድቅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => approvePendingTransfer(group.from, group.to, group.orderIds), className: `${ACTION_BTN} bg-ember text-ember-foreground`, children: t("Approve", "አፅድቅ") })
        ] })
      ] }, `${group.from}->${group.to}`)) })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: filters.search, onChange: (e) => patchFilters({
            search: e.target.value,
            orderNo: e.target.value
          }), placeholder: t("Search order, table, or waiter...", "ትዕዛዝ፣ ጠረጴዛ ወይም አስተናጋጅ ፈልግ..."), className: "h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm" })
        ] }),
        !isWaiter && /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: filters.waiter, onChange: (e) => patchFilters({
          waiter: e.target.value
        }), className: `h-10 min-w-[10rem] rounded-lg border bg-card px-3 text-sm ${filters.waiter ? "border-foreground text-foreground" : "border-border text-muted-foreground"}`, "aria-label": t("Waiter", "አስተናጋጅ"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("All waiters", "ሁሉም አስተናጋጆች") }),
          waiterNames.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setFiltersOpen((open) => !open), className: `h-10 px-4 rounded-lg text-sm font-medium border inline-flex items-center justify-center gap-2 ${filtersOpen || hasExtraFilters ? "bg-foreground text-background border-foreground" : "bg-card border-border"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "size-4" }),
          t("Filters", "ማጣሪያዎች")
        ] })
      ] }),
      activeFilterChips.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: activeFilterChips.map((chip) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => patchFilters(chip.clear), className: "h-7 px-2.5 rounded-full bg-surface-2 border border-border text-xs inline-flex items-center gap-1 hover:bg-muted", children: [
        chip.label,
        /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3" })
      ] }, chip.key)) }),
      filtersOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: t("Filters", "ማጣሪያዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
            setTab("active");
            setFilters(defaultOrdersFilters());
          }, className: "h-8 px-3 rounded-lg text-xs border border-border hover:bg-surface-2", children: t("Clear", "አጽዳ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 rounded-lg border border-border bg-surface-2/50 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs font-medium text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-3.5 shrink-0" }),
            t("Date", "ቀን")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: filters.dateFrom, onChange: (e) => applyDateRange(e.target.value, filters.dateTo && e.target.value && e.target.value > filters.dateTo ? e.target.value : filters.dateTo), className: `h-9 min-w-[9.5rem] flex-1 rounded-lg border bg-card px-2.5 text-sm sm:flex-none ${filters.dateFrom ? "border-foreground" : "border-border"}`, "aria-label": t("From date", "ከቀን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("to", "እስከ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: filters.dateTo, min: filters.dateFrom || void 0, onChange: (e) => applyDateRange(filters.dateFrom, e.target.value), className: `h-9 min-w-[9.5rem] flex-1 rounded-lg border bg-card px-2.5 text-sm sm:flex-none ${filters.dateTo ? "border-foreground" : "border-border"}`, "aria-label": t("To date", "እስከ ቀን") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            [{
              id: "today",
              label: t("Today", "ዛሬ"),
              from: todayKeyValue,
              to: todayKeyValue
            }, {
              id: "yesterday",
              label: t("Yesterday", "ትላንት"),
              from: shiftDateKey(todayKeyValue, -1),
              to: shiftDateKey(todayKeyValue, -1)
            }, {
              id: "week",
              label: t("7 days", "7 ቀን"),
              from: shiftDateKey(todayKeyValue, -6),
              to: todayKeyValue
            }].map((preset) => {
              const active = filters.dateFrom === preset.from && filters.dateTo === preset.to;
              return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                if (preset.id === "today") {
                  setTab("active");
                  patchFilters({
                    dateFrom: preset.from,
                    dateTo: preset.to,
                    quick: "none"
                  });
                  return;
                }
                applyDateRange(preset.from, preset.to);
              }, className: `h-8 rounded-lg border px-2.5 text-xs font-medium ${active ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:bg-muted"}`, children: preset.label }, preset.id);
            }),
            (filters.dateFrom || filters.dateTo) && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
              setTab("all");
              patchFilters({
                dateFrom: "",
                dateTo: "",
                quick: "none"
              });
            }, className: "h-8 rounded-lg border border-border bg-card px-2.5 text-xs font-medium hover:bg-muted", children: t("All dates", "ሁሉም ቀናት") })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: filters.status, onChange: (e) => patchFilters({
            status: e.target.value,
            quick: "none"
          }), className: "h-9 rounded-lg border border-border bg-surface-2 px-3 text-sm", children: STATUS_BAR.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: item.id, children: t(item.en, item.am) }, item.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: filters.station, onChange: (e) => patchFilters({
            station: e.target.value
          }), className: "h-9 rounded-lg border border-border bg-surface-2 px-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Station", "ጣቢያ") }),
            stations.map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: station, children: station }, station))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: filters.waiter, onChange: (e) => patchFilters({
            waiter: e.target.value
          }), className: "h-9 rounded-lg border border-border bg-surface-2 px-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Waiter", "አስተናጋጅ") }),
            waiterNames.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: filters.area, onChange: (e) => patchFilters({
            area: e.target.value
          }), className: "h-9 rounded-lg border border-border bg-surface-2 px-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Area", "ክፍል") }),
            SEATING_AREAS.map((area) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: area, children: area }, area))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: filters.table, onChange: (e) => patchFilters({
            table: e.target.value
          }), placeholder: t("Table", "ጠረጴዛ"), className: "h-9 rounded-lg border border-border bg-surface-2 px-3 text-sm" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: filters.paymentStatus, onChange: (e) => patchFilters({
            paymentStatus: e.target.value
          }), className: "h-9 rounded-lg border border-border bg-surface-2 px-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Payment Status", "የክፍያ ሁኔታ") }),
            ["Unpaid", "Partially Paid", "Paid", "Refunded"].map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: status, children: status }, status))
          ] })
        ] })
      ] })
    ] }),
    selected.size > 0 && !hideBulkBarForUnpaid && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 rounded-xl border border-ember/30 bg-ember/5 px-4 py-3 flex flex-wrap items-center gap-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
        selected.size,
        " ",
        t("selected", "ተመርጠዋል")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: bulkExport, className: `${ACTION_BTN} border border-border bg-card`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-3.5" }),
        " ",
        t("Export Orders", "ትዕዛዞች ላክ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: bulkPrintKitchen, className: `${ACTION_BTN} border border-border bg-card`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "size-3.5" }),
        " ",
        t("Preview Kitchen/Butcher Tickets", "የኩሽና/ቡቸር ቲኬት ቅድመ እይታ")
      ] }),
      canManageBills && !settleOnUnpaidCard && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => bulkGenerateReceipts(), className: `${ACTION_BTN} border border-border bg-card`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-3.5" }),
          " ",
          t("Generate receipts", "ደረሰኞች ፍጠር")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openBulkPayment(), className: `${ACTION_BTN} bg-ember text-ember-foreground`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-3.5" }),
          " ",
          t("Record payment", "ክፍያ መዝግብ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: bulkCloseSelected, className: `${ACTION_BTN} border border-border bg-card`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "size-3.5" }),
          " ",
          t("Close Orders", "ትዕዛዞች ዝጋ")
        ] })
      ] }),
      isManager && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: bulkCancelSelected, className: `${ACTION_BTN} border border-destructive text-destructive`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "size-3.5" }),
          " ",
          t("Cancel Orders", "ትዕዛዞች ሰርዝ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "h-9 rounded-lg border border-border bg-card px-2 text-xs", defaultValue: "", onChange: (e) => {
          if (e.target.value) bulkAssignWaiter(e.target.value);
          e.target.value = "";
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Assign Waiter", "አስተናጋጅ መድብ") }),
          waiterNames.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "h-9 rounded-lg border border-border bg-card px-2 text-xs", defaultValue: "", onChange: (e) => {
          if (e.target.value) bulkPriority(e.target.value);
          e.target.value = "";
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Change Priority", "ቅድሚያ ቀይር") }),
          ORDER_PRIORITIES.map((priority) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: priority, children: priority }, priority))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: clearSelection, className: `${ACTION_BTN} text-muted-foreground`, children: t("Clear selection", "ምርጫ አጽዳ") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: tableHeaderScrollRef, className: "overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${ordersGrid} ${ORDERS_TABLE_MIN_WIDTH} bg-surface-2 py-3 text-[11px] uppercase tracking-wider text-muted-foreground`, children: [
          canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4", checked: pageAllSelected, onChange: () => toggleSelectedIds(pageRows.map((order) => order.id), pageAllSelected ? "off" : "on"), "aria-label": t("Select all", "ሁሉንም ምረጥ") }) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("Order", "ትዕዛዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("Table", "ጠረጴዛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: t("Station", "ጣቢያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("Status", "ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: t("Total", "ጠቅላላ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: tableScrollRef, className: "max-h-[70vh] overflow-auto", onScroll: (event) => {
          const header = tableHeaderScrollRef.current;
          if (header) header.scrollLeft = event.currentTarget.scrollLeft;
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `relative ${ORDERS_TABLE_MIN_WIDTH}`, style: {
          height: virtualizer.getTotalSize()
        }, children: virtualizer.getVirtualItems().map((virtualRow) => {
          const order = pageRows[virtualRow.index];
          if (!order) return null;
          const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0);
          const stationsView = compactOrderStations(order);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-index": virtualRow.index, ref: virtualizer.measureElement, className: `absolute left-0 w-full border-t border-border cursor-pointer hover:bg-surface-2/80 ${ordersGrid} py-2.5 text-sm ${rowTone(order)} ${selected.has(order.id) ? "bg-ember/5" : ""} ${actionMenuId === order.id ? "z-[100]" : "z-0"}`, style: {
            transform: `translateY(${virtualRow.start}px)`
          }, onClick: () => setDrawerId(order.id), children: [
            canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center", onClick: (event) => {
              event.stopPropagation();
              toggleOrderSelected(order.id);
            }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4 pointer-events-none", checked: selected.has(order.id), readOnly: true, "aria-label": t("Select bill", "ሂሳብ ምረጥ") }) }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold text-foreground", children: order.orderNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                itemCount,
                " ",
                itemCount === 1 ? t("item", "ዕቃ") : t("items", "ዕቃዎች"),
                " · ",
                orderClockLabel(order)
              ] }),
              delayHint(order)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-foreground", children: order.tableNumber }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: order.area })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: order.waiter || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:block min-w-0 truncate text-foreground", children: [
              stationsView.primary,
              stationsView.extra > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                " +",
                stationsView.extra
              ] }) : null
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex h-6 items-center whitespace-nowrap rounded-full px-2.5 text-[11px] font-medium ${statusBadgeClass(order.status)}`, children: compactStatusLabel(order.status) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: renderPaymentPill(order) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right font-mono font-semibold text-foreground", children: formatETB(order.total) })
          ] }, order.id);
        }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden divide-y divide-border", children: pageRows.map((order) => {
        const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0);
        const stationsView = compactOrderStations(order);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-full text-left p-4 space-y-1.5 ${rowTone(order)} ${selected.has(order.id) ? "bg-ember/5" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "mt-1 size-4 shrink-0", checked: selected.has(order.id), onChange: () => toggleOrderSelected(order.id), "aria-label": t("Select bill", "ሂሳብ ምረጥ") }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "min-w-0 flex-1 text-left", onClick: () => setDrawerId(order.id), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: order.orderNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: formatETB(order.total) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              order.tableNumber,
              " · ",
              order.area
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              order.waiter || "—",
              " · ",
              stationsView.primary,
              stationsView.extra > 0 ? ` +${stationsView.extra}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-medium ${statusBadgeClass(order.status)}`, children: compactStatusLabel(order.status) }),
              renderPaymentPill(order)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
              itemCount,
              " ",
              itemCount === 1 ? t("item", "ዕቃ") : t("items", "ዕቃዎች"),
              " · ",
              orderClockLabel(order),
              delayHint(order) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2", children: delayHint(order) }) : null
            ] })
          ] })
        ] }) }, order.id);
      }) }),
      list.length === 0 && !serverLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-muted-foreground py-12 text-sm", children: t("No orders", "ትዕዛዞች የሉም") }),
      (paged.pageCount > 1 || serverMode) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: serverLoading ? t("Loading…", "በመጫን ላይ…") : `${paged.from}-${paged.to} ${lang === "am" ? "ከ" : "of"} ${serverMode ? serverTotal || list.length : list.length}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: serverMode ? serverPage === 1 : paged.page === 1, onClick: () => serverMode ? setServerPage((p) => Math.max(1, p - 1)) : setPage((p) => Math.max(1, p - 1)), className: "inline-flex size-9 items-center justify-center rounded-lg border border-border disabled:opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs px-2", children: [
            serverMode ? serverPage : paged.page,
            " /",
            " ",
            serverMode ? Math.max(1, Math.ceil((serverTotal || 1) / 50)) : paged.pageCount
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: serverMode ? serverPage >= Math.max(1, Math.ceil((serverTotal || 1) / 50)) : paged.page === paged.pageCount, onClick: () => serverMode ? setServerPage((p) => p + 1) : setPage((p) => Math.min(paged.pageCount, p + 1)), className: "inline-flex size-9 items-center justify-center rounded-lg border border-border disabled:opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" }) })
        ] })
      ] })
    ] }),
    drawerOrder && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-40 flex justify-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "absolute inset-0 bg-black/40", "aria-label": t("Close", "ዝጋ"), onClick: () => setDrawerId(null) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "relative z-10 h-full w-full max-w-xl bg-card border-l border-border shadow-2xl overflow-y-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border px-5 py-4 flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-lg font-semibold", children: drawerOrder.orderNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-medium ${statusBadgeClass(drawerOrder.status)}`, children: statusLabel(drawerOrder.status) }),
              renderPaymentPill(drawerOrder)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1", children: [
              drawerOrder.tableNumber,
              " · ",
              drawerOrder.area
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            renderOrderActions(drawerOrder),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDrawerId(null), className: "size-9 rounded-lg border border-border inline-flex items-center justify-center hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-6", children: [
          drawerOrder.status === "PENDING_CASHIER" && canAccept ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => acceptOrder(drawerOrder.id), className: "w-full h-11 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
            " ",
            t("Accept", "ተቀበል")
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "space-y-2 text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Table", "ጠረጴዛ"), value: `${drawerOrder.tableNumber} · ${drawerOrder.area}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Waiter", "አስተናጋጅ"), value: drawerOrder.waiter || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Opened by", "የከፈተ"), value: drawerOrder.orderedByWaiter || drawerOrder.waiter || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Created", "ተፈጥሯል"), value: orderClockLabel(drawerOrder) })
          ] }) }),
          (drawerOrder.waiterTransfers?.length ?? 0) > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold", children: t("Transfer history", "የማስተላለፍ ታሪክ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: drawerOrder.waiterTransfers.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2/60 px-3 py-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
                entry.fromWaiter,
                " → ",
                entry.toWaiter
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 text-muted-foreground", children: [
                t("By", "በ"),
                ": ",
                entry.actor,
                " · ",
                new Date(entry.at).toLocaleString()
              ] })
            ] }, entry.id)) })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: t("Items", "ዕቃዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: drawerOrder.items.map((item, index) => {
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-3 text-xs space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                    formatQty(item.qty, item.unitLabel),
                    " ",
                    orderLineName(item, store.menuItems, lang)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB((item.unitPrice ?? 0) * item.qty) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
                  t("Station", "ጣቢያ"),
                  ": ",
                  item.station
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
                  t("Added", "ታክሏል"),
                  ": ",
                  orderLineClockLabel(item, drawerOrder)
                ] }),
                !isFinalOrderStatus(drawerOrder.status) || canRequestReturnOrder(drawerOrder) || canApproveReturnOrder(drawerOrder) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 pt-1", children: [
                  canRequestReturnOrder(drawerOrder) || canApproveReturnOrder(drawerOrder) && canApproveReturns ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "h-7 rounded-md border border-border px-2 text-[11px] font-semibold hover:bg-surface-2", onClick: () => openReturnOrder(drawerOrder, {
                    [index]: item.qty
                  }), children: t("Return item", "እቃ መልስ") }) : null,
                  !isFinalOrderStatus(drawerOrder.status) && drawerOrder.status !== "PENDING_CASHIER" ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "h-7 rounded-md border border-destructive/40 px-2 text-[11px] font-semibold text-destructive hover:bg-destructive/10", onClick: () => canApproveVoids ? openManagerVoid(drawerOrder.id, drawerOrder.orderNo, {
                    [index]: item.qty
                  }) : requestVoid(drawerOrder.id, drawerOrder.orderNo, {
                    [index]: item.qty
                  }), children: t("Void item", "እቃ ሰርዝ") }) : null
                ] }) : null
              ] }, `${item.menuItemId ?? item.name}-${index}`);
            }) })
          ] }),
          canManageBills && drawerOrder.stationTickets.length > 0 && !isFinalOrderStatus(drawerOrder.status) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: t("Print Bono", "ቦኖ አትም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("Paper Bono is how the waitress sends this bill to Bar, Kitchen, Butcher, and Coffee.", "አስተናጋጅቱ ይህን ሂሳብ ወደ ባር፣ ኩሽና፣ ቡቸር እና ቡና የምትልከው በወረቀት ቦኖ ነው።") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(BonoStationActions, { order: drawerOrder, onPreview: () => openTicketPreview(drawerOrder) })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: t("Audit Trail", "የኦዲት መዝገብ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 border-l border-border ml-1.5 pl-4", children: buildOrderTimeline(drawerOrder).map((event, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-[21px] top-1 size-2.5 rounded-full bg-ember" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: event.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: [event.user, event.at].filter(Boolean).join(" · ") || "—" })
            ] }, `${event.label}-${index}`)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: t("Payment", "ክፍያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-3 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Status", "ሁኔታ"), value: paymentShort(drawerOrder) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Subtotal", "ንዑስ ድምር"), value: formatETB(drawerOrder.receipt?.subtotal ?? drawerOrder.total) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Discount", "ቅናሽ"), value: formatETB(drawerOrder.receipt?.discount ?? 0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Service Charge", "የአገልግሎት ክፍያ"), value: formatETB(drawerOrder.receipt?.serviceCharge ?? 0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("VAT", "ተ.እ.ታ"), value: formatETB(drawerOrder.receipt?.vat ?? 0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Total", "ጠቅላላ"), value: formatETB(drawerOrder.receipt?.grandTotal ?? drawerOrder.total) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Paid Amount", "የተከፈለ"), value: formatETB(drawerOrder.payment?.amountReceived ?? (drawerOrder.paymentStatus === "Paid" ? drawerOrder.total : 0)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Method", "ዘዴ"), value: drawerOrder.payment?.method ?? "—" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: t("Station Status", "የጣቢያ ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: (drawerOrder.stationTickets.length ? drawerOrder.stationTickets : compactOrderStations(drawerOrder).all.map((station) => ({
              id: station,
              station,
              status: drawerOrder.status
            }))).map((ticket) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                ticket.station,
                "sentAt" in ticket && ticket.sentAt ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-muted-foreground", children: [
                  "· ",
                  ticket.sentAt
                ] }) : null
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex h-6 items-center rounded-full px-2 text-[11px] font-medium ${statusBadgeClass(ticket.status)}`, children: statusLabel(ticket.status) })
            ] }, ticket.id)) })
          ] }),
          canViewInventory && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: t("Inventory Summary", "የክምችት ማጠቃለያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-3 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Reserved", "ተይዟል"), value: drawerOrder.stockReservedAt ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Deducted", "ተቀንሷል"), value: drawerOrder.stockDeductedAt ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Exception outcome", "የልዩ ውጤት"), value: stockOutcomeLabel(drawerOrder.stockExceptionOutcome, t) ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-1 border-t border-dashed border-border space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: t("Consumed / locations", "ፍጆታ / ቦታዎች") }),
                drawerOrder.items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2 text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: orderLineName(item, store.menuItems, lang) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.stockDeductionLocation ?? item.station })
                ] }, `inv-${index}`))
              ] }),
              ledgerForDrawer.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-1 border-t border-dashed border-border space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: t("Stock ledger refs", "የክምችት መዝገብ") }),
                ledgerForDrawer.slice(0, 8).map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2 text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
                    entry.type,
                    " · ",
                    entry.itemName
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono shrink-0", children: entry.quantity })
                ] }, entry.id))
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: t("Customer Information", "የደንበኛ መረጃ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-3 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Name", "ስም"), value: drawerOrder.customerName ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Phone", "ስልክ"), value: drawerOrder.customerPhone ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Loyalty Status", "የታማኝነት ሁኔታ"), value: orderPriority(drawerOrder) === "VIP" ? "VIP" : t("Standard", "መደበኛ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Notes", "ማስታወሻ"), value: drawerOrder.customerNotes ?? "—" })
            ] })
          ] }),
          canManageBills && drawerOrder.status !== "PENDING_CASHIER" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openOrderBill(drawerOrder), className: "w-full h-11 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptText, { className: "size-4" }),
            drawerOrder.receipt ? t("View Payment", "ክፍያ ተመልከት") : canGenerateReceipt(drawerOrder) ? t("Print Receipt", "ደረሰኝ አትም") : t("View order bill", "የትዕዛዝ ሂሳብ ተመልከት")
          ] }),
          canManageBills && orderHasManualDeliveryStations(drawerOrder) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openTicketPreview(drawerOrder), className: "w-full h-11 rounded-lg border border-border text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-surface-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "size-4" }),
            " ",
            t("Reprint KDS Ticket", "የ KDS ቲኬት እንደገና አትም")
          ] }),
          (canManageBills || isWaiter) && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", className: "w-full h-11 rounded-lg border border-border text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-surface-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "size-4" }),
            " ",
            t("Open in POS", "በ POS ክፈት")
          ] }),
          canRequestReturnOrder(drawerOrder) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openReturnOrder(drawerOrder), className: "w-full h-11 rounded-lg border border-border text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-surface-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-4" }),
            canApproveReturns ? t("Return order", "ትዕዛዝ መልስ") : t("Request return", "መልስ ጠይቅ")
          ] }),
          canApproveReturnOrder(drawerOrder) && canApproveReturns && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openReturnOrder(drawerOrder), className: "w-full h-11 rounded-lg border border-gold/40 bg-gold/10 text-sm font-semibold inline-flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4" }),
            " ",
            t("Approve return", "መልስ አፅድቅ")
          ] })
        ] })
      ] })
    ] }),
    voidDialog && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-lg bg-destructive/10 text-destructive grid place-items-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
          t("Request void", "ሰረዛ ጠይቅ"),
          " — ",
          voidDialog.orderNo
        ] }) })
      ] }),
      renderOrderLineQtyPicker(voidDialog.orderId, voidQtys, setVoidLineQty, "Items to void", "የሚሰረዙ እቃዎች"),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { ref: reasonRef, value: voidReason, onChange: (e) => setVoidReason(e.target.value), rows: 3, placeholder: t("Reason for void", "ሰረዛ መታ መለያ"), className: "w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm resize-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setVoidDialog(null);
          setVoidQtys({});
        }, className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !voidReason.trim() || Object.keys(voidQtys).length === 0, onClick: submitVoidRequest, className: `${ACTION_BTN} bg-destructive text-destructive-foreground disabled:opacity-50`, children: t("Send void request", "ሰረዛ ጥያቄ ላክ") })
      ] })
    ] }),
    approveDialog && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
        t("Approve void", "ሰረዛ አፅድቅ"),
        " — ",
        approveDialog.orderNo
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 border border-border p-3 text-sm space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("Requested by", "የጠየቀ"), value: approveDialog.requestedBy }),
        approveDialog.reason && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-destructive", children: approveDialog.reason }),
        renderOrderLineQtyPicker(approveDialog.orderId, voidQtys, setVoidLineQty, "Items to void", "የሚሰረዙ እቃዎች"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-start gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "mt-0.5", checked: voidReusablePackaged, onChange: (e) => setVoidReusablePackaged(e.target.checked) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Reusable packaged item — reverse stock back to department", "እንደገና የሚሸጥ የታሸገ እቃ — ክምችት ወደ ክፍል ይመለስ") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setApproveDialog(null);
          setVoidReusablePackaged(false);
          setVoidQtys({});
        }, className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => rejectVoid(approveDialog.orderId), className: `${ACTION_BTN} border border-destructive text-destructive`, children: t("Reject", "ውድቅ አድርግ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: Object.keys(voidQtys).length === 0, onClick: () => approveVoid(approveDialog.orderId), className: `${ACTION_BTN} bg-destructive text-destructive-foreground disabled:opacity-50`, children: t("Confirm void", "ሰረዛ አርጋግጥ") })
      ] })
    ] }),
    returnDialog && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
        canApproveReturns ? returnDialog.pending ? t("Approve return", "መልስ አፅድቅ") : t("Return order", "ትዕዛዝ መልስ") : t("Request return", "መልስ ጠይቅ"),
        " ",
        "— ",
        returnDialog.orderNo
      ] }),
      canApproveReturns && returnDialog.pending && returnDialog.requestedBy ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
        t("Requested by", "የጠየቀ"),
        ": ",
        returnDialog.requestedBy
      ] }) : null,
      (() => {
        const returnOrder = store.orders.find((order) => order.id === returnDialog.orderId);
        if (!returnOrder?.items.length) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-medium text-muted-foreground", children: t("Items to return", "የሚመለሱ እቃዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-xs font-medium text-ember hover:underline", onClick: () => setReturnQtys(Object.fromEntries(returnOrder.items.map((line, index) => [index, line.qty]))), children: t("All", "ሁሉም") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-xs font-medium text-muted-foreground hover:underline", onClick: () => setReturnQtys({}), children: t("None", "ምንም") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-56 space-y-1.5 overflow-y-auto rounded-lg border border-border p-2", children: returnOrder.items.map((line, index) => {
            const returnQty = returnQtys[index] ?? 0;
            const checked = returnQty > 0;
            const lineTotal = (line.unitPrice ?? 0) * (returnQty || line.qty);
            const step = Number.isInteger(line.qty) ? 1 : 0.1;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-md px-2 py-1.5 text-sm ${checked ? "bg-ember/5" : ""}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4", checked, onChange: () => setReturnLineQty(index, checked ? 0 : line.qty, line.qty) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate", children: [
                  line.qty,
                  line.unitLabel ? ` ${line.unitLabel}` : "x",
                  " ",
                  line.name
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-mono text-xs text-muted-foreground", children: formatETB(lineTotal) })
              ] }),
              checked ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center justify-between gap-2 pl-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: t("Return qty", "የመመለሻ መጠን") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "inline-flex size-7 items-center justify-center rounded-md border border-border", onClick: () => setReturnLineQty(index, returnQty - step, line.qty), "aria-label": t("Decrease", "ቀንስ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-3.5" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: step, max: line.qty, step, value: returnQty, onChange: (e) => setReturnLineQty(index, Number(e.target.value) || 0, line.qty), className: "h-7 w-16 rounded-md border border-border bg-card px-1.5 text-center text-xs font-semibold tabular-nums" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "inline-flex size-7 items-center justify-center rounded-md border border-border", onClick: () => setReturnLineQty(index, returnQty + step, line.qty), "aria-label": t("Increase", "ጨምር"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
                    "/ ",
                    line.qty,
                    line.unitLabel ? ` ${line.unitLabel}` : ""
                  ] })
                ] })
              ] }) : null
            ] }, `${line.name}-${index}`);
          }) })
        ] });
      })(),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { ref: returnReasonRef, value: returnReason, onChange: (e) => setReturnReason(e.target.value), rows: 3, placeholder: t("Reason for return", "የመልስ ምክንያት"), className: "w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm resize-none" }),
      canApproveReturns ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-start gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "mt-0.5", checked: restorePackagedStock, onChange: (e) => setRestorePackagedStock(e.target.checked) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Restore packaged stock to department (beer/bottle style returns)", "የታሸገ ክምችት ወደ ክፍል ይመለስ") })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("A manager must approve this return before stock and payment are reversed.", "ክምችት እና ክፍያ ከመመለሳቸው በፊት ሥራ አስኪያጅ ይህን መልስ ማጽደቅ አለበት።") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: closeReturnDialog, className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        canApproveReturns && returnDialog.pending ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => rejectReturn(returnDialog.orderId), className: `${ACTION_BTN} border border-border`, children: t("Reject", "ውድቅ አድርግ") }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !returnReason.trim() || Object.keys(returnQtys).length === 0, onClick: submitReturnOrder, className: `${ACTION_BTN} bg-ember text-ember-foreground disabled:opacity-50`, children: canApproveReturns ? t("Confirm return", "መልስ አረጋግጥ") : t("Send request", "ጥያቄ ላክ") })
      ] })
    ] }),
    transferOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold", children: t("Transfer open bills", "ክፍት ሂሳቦችን አስተላልፍ") }),
      isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("Cashier or manager must approve before bills move.", "ሂሳቦቹ ከመዘዋወራቸው በፊት ካሸር ወይም ሥራ አስኪያጅ ማፅደቅ አለባቸው።") }) : null,
      isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
        t("From", "ከ"),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: user?.name })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("From waitress", "ከ አስተናጋጅት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: transferFrom, onChange: (e) => {
          const nextFrom = e.target.value;
          setTransferFrom(nextFrom);
          const bills = openBillsOwnedByWaiter(store.orders, nextFrom);
          setTransferSelectedIds(new Set(bills.map((order) => order.id)));
          if (assignedWaiterMatches(transferTo, nextFrom)) {
            setTransferTo(waiterNames.find((name) => !assignedWaiterMatches(name, nextFrom)) ?? "");
          }
        }, className: "h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm", children: waiterNames.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("To waitress", "ወደ አስተናጋጅት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: transferTo, onChange: (e) => setTransferTo(e.target.value), className: "h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm", children: waiterNames.filter((name) => !assignedWaiterMatches(name, transferSourceWaiter)).map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-48 space-y-1 overflow-y-auto rounded-lg border border-border p-2", children: transferCandidateBills.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-4 text-center text-sm text-muted-foreground", children: t("No open bills on this waitress.", "በዚህ አስተናጋጅት ላይ ክፍት ሂሳብ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center justify-between gap-2 px-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("Select bills to transfer", "የሚተላለፉ ሂሳቦችን ይምረጡ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-[11px] font-semibold text-ember", onClick: () => {
            if (transferSelectedIds.size === transferCandidateBills.length) {
              setTransferSelectedIds(/* @__PURE__ */ new Set());
            } else {
              setTransferSelectedIds(new Set(transferCandidateBills.map((order) => order.id)));
            }
          }, children: transferSelectedIds.size === transferCandidateBills.length ? t("Clear", "አጽዳ") : t("Select all", "ሁሉንም ምረጥ") })
        ] }),
        transferCandidateBills.map((order) => {
          const checked = transferSelectedIds.has(order.id);
          const pending = Boolean(order.waiterTransferRequestedTo);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-2 ${pending ? "opacity-60" : ""}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked, disabled: pending, onChange: () => toggleTransferOrder(order.id), className: "size-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate font-mono", children: [
              order.orderNo,
              " · ",
              order.tableNumber,
              pending ? ` · ${t("Pending", "እየጠበቀ")} → ${order.waiterTransferRequestedTo}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: formatETB(order.total) })
          ] }, order.id);
        })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTransferOpen(false), className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: !transferTo || transferSelectedIds.size === 0, onClick: submitBillTransfer, className: `${ACTION_BTN} bg-ember text-ember-foreground disabled:opacity-50`, children: [
          isWaiter ? t("Request transfer", "ማስተላለፍ ጠይቅ") : t("Hand over bills", "ሂሳቦችን አስረክብ"),
          transferSelectedIds.size > 0 ? ` (${transferSelectedIds.size})` : ""
        ] })
      ] })
    ] }),
    waiterDialog && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
        t("Change Waiter", "አስተናጋጅ ቀይር"),
        " — ",
        waiterDialog.orderNo
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: waiterDialog.waiter, onChange: (e) => setWaiterDialog({
        ...waiterDialog,
        waiter: e.target.value
      }), className: "h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm", list: "orders-waiter-options" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("datalist", { id: "orders-waiter-options", children: waiterNames.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name }, name)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setWaiterDialog(null), className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          store.updateOrderWaiter(waiterDialog.orderId, waiterDialog.waiter);
          setWaiterDialog(null);
        }, className: `${ACTION_BTN} bg-foreground text-background`, children: t("Save", "አስቀምጥ") })
      ] })
    ] }),
    priorityDialog && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
        t("Change Priority", "ቅድሚያ ቀይር"),
        " — ",
        priorityDialog.orderNo
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: priorityDialog.priority, onChange: (e) => setPriorityDialog({
        ...priorityDialog,
        priority: e.target.value
      }), className: "h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm", children: ORDER_PRIORITIES.map((priority) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: priority, children: priority }, priority)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPriorityDialog(null), className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          store.updateOrderPriority(priorityDialog.orderId, priorityDialog.priority);
          setPriorityDialog(null);
        }, className: `${ACTION_BTN} bg-foreground text-background`, children: t("Save", "አስቀምጥ") })
      ] })
    ] }),
    transferDialog && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
        t("Transfer Table", "ጠረጴዛ አስተላልፍ"),
        " — ",
        transferDialog.orderNo
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: transferDialog.area, onChange: (e) => setTransferDialog({
        ...transferDialog,
        area: e.target.value
      }), className: "h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm", children: SEATING_AREAS.map((area) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: area, children: area }, area)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: transferDialog.tableNumber, onChange: (e) => setTransferDialog({
        ...transferDialog,
        tableNumber: e.target.value
      }), className: "h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm", children: store.tables.map((table) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: table.label, children: [
        table.area,
        " · ",
        table.label,
        " (",
        table.status,
        ")"
      ] }, table.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTransferDialog(null), className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          if (!user) return;
          const result = store.transferOrderTable(transferDialog.orderId, {
            tableNumber: transferDialog.tableNumber,
            area: transferDialog.area,
            actor: user.name
          });
          if (!result.ok) showError(result.error ?? "Transfer failed");
          else setTransferDialog(null);
        }, className: `${ACTION_BTN} bg-foreground text-background`, children: t("Transfer", "አስተላልፍ") })
      ] })
    ] }),
    mergeDialog && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold", children: t("Merge Orders", "ትዕዛዞች አዋህድ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: mergeDialog.secondaryId, onChange: (e) => setMergeDialog({
        ...mergeDialog,
        secondaryId: e.target.value
      }), className: "h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Select order to merge in", "ለማዋሃድ ትዕዛዝ ምረጥ") }),
        scopedOrders.filter((order) => order.id !== mergeDialog.primaryId && !isFinalOrderStatus(order.status) && !order.receipt).map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: order.id, children: [
          order.orderNo,
          " · ",
          order.tableNumber,
          " · ",
          formatETB(order.total)
        ] }, order.id))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setMergeDialog(null), className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !mergeDialog.secondaryId, onClick: () => {
          if (!user) return;
          const result = store.mergeOrders(mergeDialog.primaryId, mergeDialog.secondaryId, user.name);
          if (!result.ok) showError(result.error ?? "Merge failed");
          else setMergeDialog(null);
        }, className: `${ACTION_BTN} bg-foreground text-background disabled:opacity-50`, children: t("Merge", "አዋህድ") })
      ] })
    ] }),
    splitDialog && (() => {
      const order = scopedOrders.find((item) => item.id === splitDialog.orderId);
      if (!order) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold", children: [
          t("Split Bill", "ሂሳብ ክፈል"),
          " — ",
          order.orderNo
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-56 overflow-y-auto space-y-2", children: order.items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: splitDialog.selected.has(index), onChange: () => {
            setSplitDialog((prev) => {
              if (!prev) return prev;
              const next = new Set(prev.selected);
              if (next.has(index)) next.delete(index);
              else next.add(index);
              return {
                ...prev,
                selected: next
              };
            });
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            formatQty(item.qty, item.unitLabel),
            " ",
            orderLineName(item, store.menuItems, lang)
          ] })
        ] }, `${item.name}-${index}`)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSplitDialog(null), className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: splitDialog.selected.size === 0, onClick: () => {
            if (!user) return;
            const result = store.splitOrderBill(splitDialog.orderId, Array.from(splitDialog.selected), user.name);
            if (!result.ok) showError(result.error ?? "Split failed");
            else {
              setSplitDialog(null);
              if (result.newOrder) setDrawerId(result.newOrder.id);
            }
          }, className: `${ACTION_BTN} bg-foreground text-background disabled:opacity-50`, children: t("Split", "ክፈል") })
        ] })
      ] });
    })(),
    billOrder && canManageBills && /* @__PURE__ */ jsxRuntimeExports.jsx(BillDialog, { order: billOrder, cashierName: user?.name ?? "Cashier", onClose: () => setBillOrder(null), onReceipt: (order, receipt, reprint) => setReceiptView({
      order,
      receipt,
      reprint
    }), onPaid: (order) => {
      setServerRows((prev) => prev.map((row) => row.id === order.id ? preferSettledOrder(order, row) : row));
      if (order.receipt) setReceiptView({
        order,
        receipt: order.receipt
      });
      setBillOrder(null);
    }, onSkippedStock: (items) => setSkippedStockItems(items) }),
    bulkPayOpen && canManageBills && /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t("Record payment", "ክፍያ መዝግብ"),
      " — ",
      bulkPayOrders.length,
      " ",
      t("orders", "ትዕዛዞች")
    ] }), footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
        setBulkPayOpen(false);
        setBulkPayIds([]);
      }, className: `${ACTION_BTN} border border-border`, children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !bulkPayWaiter.trim() || bulkPayAmount + 1e-3 < bulkPayDueTotal, onClick: submitBulkPayment, className: `${ACTION_BTN} bg-ember text-ember-foreground disabled:opacity-50`, children: t("Confirm payment", "ክፍያ አረጋግጥ") })
    ] }), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-40 space-y-1 overflow-y-auto rounded-lg border border-border p-2 text-sm sm:max-h-52", children: bulkPayOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 px-1 py-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 truncate", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: order.orderNo }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            " ",
            "· ",
            order.area,
            " ",
            order.tableNumber,
            " ·",
            " ",
            order.waiter || t("Unassigned", "ያልተመደበ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-mono font-semibold", children: formatETB(order.receipt?.grandTotal ?? order.total) })
      ] }, order.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Total due", "ጠቅላላ የሚከፈል") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(bulkPayDueTotal) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("Collected by waiter", "የሰበሰበ አስተናጋጅ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: bulkPayWaiter, onChange: (e) => setBulkPayWaiter(e.target.value), className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Select waiter", "አስተናጋጅ ምረጥ") }),
          waiterNames.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("Payment method", "የክፍያ ዘዴ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: bulkPayMethod, onChange: (e) => setBulkPayMethod(e.target.value), className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm", children: PAYMENT_METHODS.filter((method) => method !== "Mixed").map((method) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: method, children: method }, method)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("Amount received", "የተቀበለ መጠን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: bulkPayDueTotal, step: "1", value: bulkPayAmount, onChange: (e) => setBulkPayAmount(Number(e.target.value) || 0), className: "h-10 w-full rounded-lg border border-border bg-card px-3 font-mono text-sm" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("Missing receipts are generated first. Bank verification is done per bill in Order bill.", "የጎደሉ ደረሰኞች መጀመሪያ ይፈጠራሉ። የባንክ ማረጋገጫ በእያንዳንዱ ሂሳብ ላይ ነው።") })
    ] }),
    receiptView && /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptDialog, { view: receiptView, onClose: () => setReceiptView(null) }),
    ticketPreview && /* @__PURE__ */ jsxRuntimeExports.jsx(StationTicketPreviewDialog, { view: ticketPreview, onClose: () => setTicketPreview(null) }),
    skippedStockItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-gold-foreground", children: t("Stock not deducted", "ክምችት አልተቀነሰም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: skippedStockItems.join(", ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSkippedStockItems([]), className: "size-6 grid place-items-center rounded-md hover:bg-gold/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }) })
    ] }) })
  ] });
}
function InfoRow({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right font-medium", children: value })
  ] });
}
function ModalShell({
  children,
  title,
  footer
}) {
  if (typeof document === "undefined") return null;
  return reactDomExports.createPortal(/* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[200] flex items-end justify-center bg-black/50 p-3 sm:items-center sm:p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "dialog", "aria-modal": "true", className: "flex max-h-[min(92dvh,40rem)] w-full max-w-md flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xl", children: [
    title ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 border-b border-border px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold", children: title }) }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4", children }),
    footer ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex shrink-0 justify-end gap-2 border-t border-border bg-card px-5 py-3", children: footer }) : null
  ] }) }), document.body);
}
export {
  Orders as component
};
