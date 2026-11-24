import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { R as RotateCcw, y as CalendarDays, be as Users, J as ChevronLeft, G as ChevronRight, aB as ReceiptText, p as Icons, K as CalendarRange } from "../_libs/lucide-react.mjs";
import { a as useAuth, u as useStore, a6 as useT, b as useLang, d as useCalendar, C as isFinalOrderStatus, dG as stockLocationLabel, P as PageHeader, ab as RealtimeBadge, cG as Button, F as Card, dH as Popover, dI as PopoverTrigger, dJ as PopoverContent, dK as Calendar, bg as OPERATIONAL_STOCK_LOCATIONS, D as Stat, L as formatETB, G as Chip, dt as Dialog, du as DialogContent, dv as DialogHeader, dw as DialogTitle, dx as DialogDescription, am as stationToOperationalLocation, a8 as loadSystemSettings, k as formatEthiopic, df as formatTime$1, ac as formatDateTime$1, dL as toEthiopic, aJ as cn } from "./router-Vb911OjB.mjs";
import { D as Drawer$1 } from "../_libs/vaul.mjs";
import { C as ChartContainer, a as ChartTooltip, b as ChartTooltipContent } from "./chart-7-XF2kDb.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, T as Table, e as TableHeader, f as TableRow, g as TableHead, h as TableBody, i as TableCell } from "./table-Bve4Hk_5.mjs";
import "../_libs/sonner.mjs";
import { H as subDays, I as eachDayOfInterval, f as format, J as endOfDay, C as startOfDay, F as startOfWeek, m as endOfWeek, l as endOfMonth, E as startOfMonth, K as isValid } from "../_libs/date-fns.mjs";
import { B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, a as Bar } from "../_libs/recharts.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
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
const Drawer = ({
  shouldScaleBackground = true,
  ...props
}) => /* @__PURE__ */ jsxRuntimeExports.jsx(Drawer$1.Root, { shouldScaleBackground, ...props });
Drawer.displayName = "Drawer";
const DrawerTrigger = Drawer$1.Trigger;
const DrawerPortal = Drawer$1.Portal;
const DrawerOverlay = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Drawer$1.Overlay,
  {
    ref,
    className: cn("fixed inset-0 z-50 bg-black/80", className),
    ...props
  }
));
DrawerOverlay.displayName = Drawer$1.Overlay.displayName;
const DrawerContent = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerPortal, { children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerOverlay, {}),
  /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Drawer$1.Content,
    {
      ref,
      className: cn(
        "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted" }),
        children
      ]
    }
  )
] }));
DrawerContent.displayName = "DrawerContent";
const DrawerTitle = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Drawer$1.Title,
  {
    ref,
    className: cn("text-lg font-semibold leading-none tracking-tight", className),
    ...props
  }
));
DrawerTitle.displayName = Drawer$1.Title.displayName;
const DrawerDescription = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Drawer$1.Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
DrawerDescription.displayName = Drawer$1.Description.displayName;
const ALL_ROLES = "__all_roles__";
const ALL_STAFF = "__all_staff__";
const ALL_DEPARTMENTS = "__all_departments__";
const DEPARTMENT_OPTIONS = [...OPERATIONAL_STOCK_LOCATIONS];
function departmentLabel(location, t) {
  const label = stockLocationLabel(location);
  return t(label, label);
}
const ROLE_PRIORITY = ["Administrator", "Waiter", "Cashier", "Branch Manager", "Supervisor", "Reception", "Hotel Staff", "Inventory Staff", "Bartender", "Bar Staff", "Butcher House Staff", "Butcher Staff", "Coffee House Staff", "Kitchen Staff", "Chef", "Accountant", "Storekeeper", "Procurement Officer", "Collected By", "Closed By"];
function compactAmount(value) {
  const amount = Math.abs(value);
  if (amount >= 1e6) return `${(value / 1e6).toFixed(amount % 1e6 === 0 ? 0 : 1)}M`;
  if (amount >= 1e3) return `${(value / 1e3).toFixed(amount % 1e3 === 0 ? 0 : 1)}K`;
  return `${Math.round(value)}`;
}
function cleanText(value) {
  const trimmed = value?.trim();
  if (!trimmed) return "";
  const lowered = trimmed.toLowerCase();
  if (lowered === "pending cashier" || lowered === "pending waiter" || lowered === "unassigned" || lowered === "unassigned waiter" || lowered === "unknown" || lowered === "-") {
    return "";
  }
  return trimmed;
}
function parseFlexibleDateTime(value) {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  const iso = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s].*)?$/);
  if (iso) {
    const parsed2 = new Date(trimmed);
    return isValid(parsed2) ? parsed2 : null;
  }
  const gb = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?:\s*(AM|PM))?)?$/i) ?? null;
  if (gb) {
    const day = Number(gb[1]);
    const month = Number(gb[2]) - 1;
    const year = Number(gb[3]);
    let hour = Number(gb[4] ?? "0");
    const minute = Number(gb[5] ?? "0");
    const period = gb[6]?.toUpperCase();
    if (period === "PM" && hour < 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;
    const parsed2 = new Date(year, month, day, hour, minute, 0, 0);
    return isValid(parsed2) ? parsed2 : null;
  }
  const parsed = new Date(trimmed);
  return isValid(parsed) ? parsed : null;
}
function getOrderWindow(order) {
  if (order.status === "CANCELLED") {
    return parseFlexibleDateTime(order.cancelledAt) ?? parseFlexibleDateTime(order.payment?.closedAt) ?? parseFlexibleDateTime(order.payment?.paymentReceivedAt) ?? parseFlexibleDateTime(order.paymentReceivedAt) ?? parseFlexibleDateTime(order.receiptGeneratedAt) ?? parseFlexibleDateTime(order.sentAt);
  }
  if (order.status === "CLOSED" || order.paymentStatus === "Paid") {
    return parseFlexibleDateTime(order.payment?.closedAt) ?? parseFlexibleDateTime(order.payment?.paymentReceivedAt) ?? parseFlexibleDateTime(order.paymentReceivedAt) ?? parseFlexibleDateTime(order.receiptGeneratedAt) ?? parseFlexibleDateTime(order.sentAt);
  }
  return parseFlexibleDateTime(order.receiptGeneratedAt) ?? parseFlexibleDateTime(order.sentAt);
}
function orderStatusLabel(order, t) {
  if (order.status === "CANCELLED") return t("Cancelled", "ተሰርዟል");
  if (order.status === "CLOSED" || order.paymentStatus === "Paid") return t("Completed", "ተጠናቋል");
  return order.status;
}
function orderStatusTone(order) {
  if (order.status === "CANCELLED") return "destructive";
  return "teff";
}
function roleSortIndex(role) {
  const index = ROLE_PRIORITY.indexOf(role);
  return index === -1 ? 999 : index;
}
function sortRoleNames(a, b) {
  const diff = roleSortIndex(a) - roleSortIndex(b);
  if (diff !== 0) return diff;
  return a.localeCompare(b);
}
function formatDisplayDate(date, lang, calendar) {
  if (calendar === "ethiopian") {
    return formatEthiopic(date, lang);
  }
  return date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function formatDisplayDateTime(date, lang, calendar) {
  const prefs = loadSystemSettings().calendar;
  if (calendar === "ethiopian") {
    return `${formatEthiopic(date, lang)} ${formatTime$1(date, prefs)}`;
  }
  return formatDateTime$1(date, prefs, lang);
}
function normalizeRange(start, end) {
  return start.getTime() <= end.getTime() ? {
    start,
    end
  } : {
    start: end,
    end: start
  };
}
function resolveCustomRange(customDate, customRange) {
  const from = customRange?.from ?? customDate;
  const to = customRange?.to ?? customRange?.from ?? customDate;
  return normalizeRange(from, to);
}
function periodBounds(period, customDate, customRange) {
  if (period === "today") {
    return {
      start: startOfDay(customDate),
      end: endOfDay(customDate),
      bucket: "hour"
    };
  }
  if (period === "week") {
    const start = startOfWeek(customDate, {
      weekStartsOn: 1
    });
    return {
      start,
      end: endOfWeek(customDate, {
        weekStartsOn: 1
      }),
      bucket: "day"
    };
  }
  if (period === "month") {
    return {
      start: startOfMonth(customDate),
      end: endOfMonth(customDate),
      bucket: "day"
    };
  }
  if (period === "custom-date") {
    return {
      start: startOfDay(customDate),
      end: endOfDay(customDate),
      bucket: "hour"
    };
  }
  const normalized = resolveCustomRange(customDate, customRange);
  return {
    start: startOfDay(normalized.start),
    end: endOfDay(normalized.end),
    bucket: "day"
  };
}
function periodLabel(period, customDate, customRange, lang, calendar, t) {
  if (period === "today") return t("Today", "ዛሬ");
  if (period === "week") return t("This week", "ይህ ሳምንት");
  if (period === "month") return t("This month", "ይህ ወር");
  if (period === "custom-date") return formatDisplayDate(customDate, lang, calendar);
  const range = resolveCustomRange(customDate, customRange);
  return `${formatDisplayDate(range.start, lang, calendar)} - ${formatDisplayDate(range.end, lang, calendar)}`;
}
function bucketLabel(date, period, lang, calendar) {
  const prefs = loadSystemSettings().calendar;
  if (period === "today" || period === "custom-date") return formatTime$1(date, prefs);
  if (period === "week") {
    return date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
      weekday: "short"
    });
  }
  if (calendar === "ethiopian") {
    const eth = toEthiopic(date);
    if (period === "month") return String(eth.day);
    return `${eth.day} ${lang === "am" ? eth.monthNameAm : eth.monthNameEn}`;
  }
  if (period === "month") return format(date, "d");
  return format(date, "d MMM");
}
function buildAssignments(order, roleByName) {
  const candidates = [{
    slot: "Waiter",
    name: cleanText(order.waiter) || cleanText(order.orderedByWaiter)
  }, {
    slot: "Cashier",
    name: cleanText(order.payment?.receivedByCashier) || cleanText(order.enteredByCashier) || cleanText(order.payment?.closedByCashier) || cleanText(order.closedByCashier)
  }, {
    slot: "Collected By",
    name: cleanText(order.payment?.collectedByWaiter)
  }, {
    slot: "Closed By",
    name: cleanText(order.payment?.closedByCashier) || cleanText(order.closedByCashier)
  }, ...(order.stationTickets ?? []).map((ticket) => ({
    slot: "Station",
    name: cleanText(ticket.assignedStaff)
  }))];
  const seen = /* @__PURE__ */ new Set();
  return candidates.flatMap((item) => {
    if (!item.name) return [];
    const role = roleByName.get(item.name.toLowerCase()) ?? item.slot;
    const key = `${item.slot}::${item.name.toLowerCase()}`;
    if (seen.has(key)) return [];
    seen.add(key);
    return [{
      slot: item.slot,
      name: item.name,
      role,
      key
    }];
  });
}
function itemOperationalLocation(item) {
  return stationToOperationalLocation(item.stockDeductionLocation) ?? stationToOperationalLocation(item.finalStation ?? item.station);
}
function orderTouchesLocations(order, locations) {
  if (locations.size === 0) return false;
  for (const item of order.items ?? []) {
    const mapped = itemOperationalLocation(item);
    if (mapped && locations.has(mapped)) return true;
  }
  for (const ticket of order.stationTickets ?? []) {
    const mapped = stationToOperationalLocation(ticket.station);
    if (mapped && locations.has(mapped)) return true;
  }
  return false;
}
function departmentLineTotal(order, locations) {
  return (order.items ?? []).reduce((sum, item) => {
    const mapped = itemOperationalLocation(item);
    if (!mapped || !locations.has(mapped)) return sum;
    return sum + (item.unitPrice ?? 0) * item.qty;
  }, 0);
}
function departmentItems(order, locations) {
  if (locations.size === 0) return order.items ?? [];
  return (order.items ?? []).filter((item) => {
    const mapped = itemOperationalLocation(item);
    return mapped != null && locations.has(mapped);
  });
}
function departmentStations(order, locations) {
  const stations = /* @__PURE__ */ new Set();
  for (const item of departmentItems(order, locations)) {
    stations.add(item.finalStation ?? item.station);
  }
  for (const ticket of order.stationTickets ?? []) {
    const mapped = stationToOperationalLocation(ticket.station);
    if (mapped && locations.has(mapped)) stations.add(ticket.station);
  }
  return Array.from(stations);
}
function assignmentDisplayRole(assignment, t) {
  return assignment.role === assignment.slot ? t(assignment.role, assignment.role) : `${t(assignment.slot, assignment.slot)} · ${t(assignment.role, assignment.role)}`;
}
function transactionLines(order, locations) {
  const lines = order.items.map((item, index) => ({
    key: `${order.id}-${item.menuItemId ?? item.name}-${index}`,
    name: item.name,
    qty: item.qty,
    station: item.finalStation ?? item.station,
    unitPrice: item.unitPrice,
    unitLabel: item.unitLabel,
    done: item.done
  }));
  if (!locations || locations.size === 0) return lines;
  return lines.filter((line) => {
    const mapped = stationToOperationalLocation(line.station);
    return mapped != null && locations.has(mapped);
  });
}
function uniqueStationsForOrder(order, locations) {
  if (locations && locations.size > 0) return departmentStations(order, locations);
  return Array.from(new Set(order.stationTickets.map((ticket) => ticket.station).filter(Boolean)));
}
function formatLineQty(line) {
  const qty = Number.isInteger(line.qty) ? String(line.qty) : line.qty.toFixed(2);
  return line.unitLabel ? `${qty} ${line.unitLabel}` : qty;
}
function summarizeStations(orders, locations) {
  const rows = /* @__PURE__ */ new Map();
  orders.forEach((row) => {
    const items = locations && locations.size > 0 ? departmentItems(row.order, locations) : row.order.items;
    items.forEach((item) => {
      const station = item.finalStation ?? item.station;
      const current = rows.get(station) ?? {
        station,
        qty: 0,
        revenue: 0
      };
      current.qty += item.qty;
      current.revenue += (item.unitPrice ?? 0) * item.qty;
      rows.set(station, current);
    });
  });
  return Array.from(rows.values()).sort((a, b) => b.revenue - a.revenue);
}
function summarizeItems(orders, locations) {
  const rows = /* @__PURE__ */ new Map();
  orders.forEach((row) => {
    const items = locations && locations.size > 0 ? departmentItems(row.order, locations) : row.order.items;
    items.forEach((item) => {
      const key = `${item.menuItemId ?? item.name}:${item.finalStation ?? item.station}`;
      const current = rows.get(key) ?? {
        name: item.name,
        station: item.finalStation ?? item.station,
        qty: 0,
        revenue: 0
      };
      current.qty += item.qty;
      current.revenue += (item.unitPrice ?? 0) * item.qty;
      rows.set(key, current);
    });
  });
  return Array.from(rows.values()).sort((a, b) => b.revenue - a.revenue);
}
function summarizeStaff(orders) {
  const rows = /* @__PURE__ */ new Map();
  orders.forEach((row) => {
    const seen = /* @__PURE__ */ new Set();
    const assignments = "assignments" in row && row.assignments.length > 0 ? row.assignments : "assignment" in row ? [row.assignment] : [];
    assignments.forEach((assignment) => {
      const nameKey = assignment.name.trim().toLowerCase();
      if (!nameKey || seen.has(nameKey)) return;
      seen.add(nameKey);
      const current = rows.get(nameKey) ?? {
        name: assignment.name,
        role: assignment.role,
        orderIds: /* @__PURE__ */ new Set(),
        revenue: 0
      };
      if (!current.orderIds.has(row.order.id)) {
        current.orderIds.add(row.order.id);
        if (row.status === "Completed") current.revenue += row.total;
      }
      if (assignment.role !== assignment.slot) current.role = assignment.role;
      rows.set(nameKey, current);
    });
  });
  return Array.from(rows.values()).map((row) => ({
    name: row.name,
    role: row.role,
    orders: row.orderIds.size,
    revenue: row.revenue
  })).sort((a, b) => b.revenue - a.revenue || a.name.localeCompare(b.name));
}
function canViewAllStaffSales(role) {
  if (!role) return false;
  const lowered = role.trim().toLowerCase();
  return lowered === "administrator" || lowered.includes("manager");
}
function useCompactRangePicker() {
  const [isCompact, setIsCompact] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsCompact(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);
  return isCompact;
}
const RangePickerButton = reactExports.forwardRef(({
  active,
  label,
  onOpen,
  ...props
}, ref) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { ref, type: "button", variant: active ? "default" : "outline", size: "sm", ...props, onClick: (e) => {
    onOpen();
    props.onClick?.(e);
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarRange, { className: "size-4" }),
    label
  ] });
});
RangePickerButton.displayName = "RangePickerButton";
function RangePickerPanel({
  customRange,
  customDate,
  active,
  calendar,
  lang,
  open,
  onActivate,
  setOpen,
  t,
  onRangeChange
}) {
  const range = resolveCustomRange(customDate, customRange);
  const triggerLabel = t("Custom Range", "ብጁ ክልል");
  const triggerTitle = active || open ? `${formatDisplayDate(range.start, lang, calendar)} - ${formatDisplayDate(range.end, lang, calendar)}` : t("Custom Date Range", "ብጁ የቀን ክልል");
  const isCompact = useCompactRangePicker();
  const fromDate = range.start;
  const toDate = range.end;
  const [activeField, setActiveField] = reactExports.useState("from");
  function setRangeField(field, date) {
    const nextDate = startOfDay(date);
    const currentFrom = startOfDay(customRange.from ?? fromDate);
    const currentTo = endOfDay(customRange.to ?? toDate);
    if (field === "from") {
      const normalized2 = normalizeRange(nextDate, currentTo);
      onRangeChange({
        from: startOfDay(normalized2.start),
        to: endOfDay(normalized2.end)
      });
      setActiveField("to");
      return;
    }
    const normalized = normalizeRange(currentFrom, endOfDay(nextDate));
    onRangeChange({
      from: startOfDay(normalized.start),
      to: endOfDay(normalized.end)
    });
  }
  const body = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 p-2.5 sm:p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b border-border pb-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold sm:text-sm", children: t("Custom Date Range", "ብጁ የቀን ክልል") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", size: "sm", className: "h-7 px-2 text-[11px]", onClick: () => setOpen(false), children: t("Done", "ተከናውኗል") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: activeField === "from" ? "default" : "outline", className: "h-10 w-full justify-between px-3 py-2 text-left", onClick: () => setActiveField("from"), title: formatDisplayDate(fromDate, lang, calendar), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] leading-none text-muted-foreground", children: t("From", "ከ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 block truncate text-sm font-medium", children: formatDisplayDate(fromDate, lang, calendar) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-4 shrink-0" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: activeField === "to" ? "default" : "outline", className: "h-10 w-full justify-between px-3 py-2 text-left", onClick: () => setActiveField("to"), title: formatDisplayDate(toDate, lang, calendar), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] leading-none text-muted-foreground", children: t("To", "እስከ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 block truncate text-sm font-medium", children: formatDisplayDate(toDate, lang, calendar) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-4 shrink-0" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border bg-card p-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center justify-between px-1 text-[10px] text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: activeField === "from" ? t("From", "ከ") : t("To", "እስከ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: activeField === "from" ? t("Start date", "መነሻ ቀን") : t("End date", "መጨረሻ ቀን") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { mode: "single", selected: activeField === "from" ? fromDate : toDate, onSelect: (date) => {
        if (!date) return;
        setRangeField(activeField, date);
      }, captionLayout: "dropdown", initialFocus: true, className: "[--cell-size:1.6rem] sm:[--cell-size:1.7rem]", numberOfMonths: 1 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] leading-4 text-muted-foreground sm:text-[11px]", children: [
      t("Selected range", "የተመረጠ ክልል"),
      ": ",
      formatDisplayDate(fromDate, lang, calendar),
      " -",
      " ",
      formatDisplayDate(toDate, lang, calendar)
    ] })
  ] });
  if (isCompact) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Drawer, { open, onOpenChange: (nextOpen) => {
      if (nextOpen) onActivate();
      setOpen(nextOpen);
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(RangePickerButton, { active: active || open, label: triggerLabel, title: triggerTitle, onOpen: () => {
        onActivate();
      } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerContent, { className: "max-h-[92vh] overflow-y-auto px-0 pb-0", children: body })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Popover, { open, onOpenChange: (nextOpen) => {
    if (nextOpen) onActivate();
    setOpen(nextOpen);
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(RangePickerButton, { active: active || open, label: triggerLabel, title: triggerTitle, onOpen: () => {
      onActivate();
    } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverContent, { className: "w-[min(23rem,calc(100vw-1rem))] p-0", align: "start", children: body })
  ] });
}
function StaffSales() {
  const {
    user,
    users
  } = useAuth();
  const store = useStore();
  const t = useT();
  const lang = useLang();
  const calendar = useCalendar();
  const canViewAll = canViewAllStaffSales(user?.role);
  const currentUserName = (user?.name ?? "").trim().toLowerCase();
  const today = reactExports.useMemo(() => /* @__PURE__ */ new Date(), []);
  const [period, setPeriod] = reactExports.useState("today");
  const [selectedRole, setSelectedRole] = reactExports.useState(ALL_ROLES);
  const [selectedStaff, setSelectedStaff] = reactExports.useState(ALL_STAFF);
  const [selectedDepartment, setSelectedDepartment] = reactExports.useState(ALL_DEPARTMENTS);
  const [customDate, setCustomDate] = reactExports.useState(today);
  const [customRange, setCustomRange] = reactExports.useState({
    from: subDays(today),
    to: today
  });
  const [datePickerOpen, setDatePickerOpen] = reactExports.useState(false);
  const [rangePickerOpen, setRangePickerOpen] = reactExports.useState(false);
  const [historyPage, setHistoryPage] = reactExports.useState(1);
  const [selectedTransaction, setSelectedTransaction] = reactExports.useState(null);
  const [selectedInsight, setSelectedInsight] = reactExports.useState(null);
  const departmentLocations = reactExports.useMemo(() => {
    if (!canViewAll || selectedDepartment === ALL_DEPARTMENTS) return /* @__PURE__ */ new Set();
    return /* @__PURE__ */ new Set([selectedDepartment]);
  }, [canViewAll, selectedDepartment]);
  const scopeByDepartment = departmentLocations.size > 0;
  const roleByName = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    users.forEach((item) => {
      map.set(item.name.trim().toLowerCase(), item.role);
    });
    return map;
  }, [users]);
  const {
    start,
    end,
    bucket
  } = reactExports.useMemo(() => periodBounds(period, customDate, customRange), [customDate, customRange, period]);
  const periodOrders = reactExports.useMemo(() => {
    return store.orders.filter((order) => isFinalOrderStatus(order.status) || order.paymentStatus === "Paid").map((order) => {
      const timestamp = getOrderWindow(order);
      if (!timestamp || timestamp < start || timestamp > end) return null;
      const assignments = buildAssignments(order, roleByName);
      const touchesDepartment = scopeByDepartment && orderTouchesLocations(order, departmentLocations);
      if (scopeByDepartment) {
        if (!touchesDepartment) return null;
      } else if (assignments.length === 0) {
        return null;
      }
      const departmentAssignment = scopeByDepartment ? !canViewAll && user ? {
        slot: "Station",
        name: user.name,
        role: user.role,
        key: `station::${user.name.trim().toLowerCase()}::${[...departmentLocations].join(",")}`
      } : {
        slot: "Station",
        name: [...departmentLocations].map((loc) => stockLocationLabel(loc)).join(", "),
        role: "Department",
        key: `department::${[...departmentLocations].join(",")}`
      } : null;
      const primaryAssignment = assignments.find((assignment) => assignment.slot === "Waiter") || assignments.find((assignment) => assignment.slot === "Cashier") || assignments.find((assignment) => assignment.slot === "Station") || departmentAssignment || assignments[0];
      if (!primaryAssignment) return null;
      const fullTotal = order.payment?.totalAmount ?? order.receipt?.grandTotal ?? order.total;
      const total = scopeByDepartment ? departmentLineTotal(order, departmentLocations) : fullTotal;
      if (scopeByDepartment && total <= 0) return null;
      return {
        order,
        timestamp,
        total,
        receiptNumber: cleanText(order.receiptNumber) || cleanText(order.receipt?.receiptNumber) || order.orderNo,
        status: order.status === "CANCELLED" ? "Cancelled" : order.status === "CLOSED" || order.paymentStatus === "Paid" ? "Completed" : "Completed",
        customer: cleanText(order.customerName) || (order.source === "QR" ? t("Guest", "እንግዳ") : order.source === "Delivery" ? t("Delivery customer", "የማድረሻ ደንበኛ") : order.source === "Room" ? t("Room guest", "የክፍል እንግዳ") : order.source === "Takeaway" ? t("Takeaway customer", "የመውሰጃ ደንበኛ") : t("Walk-in", "በመጣ ደንበኛ")),
        table: `${order.area} ${order.tableNumber}`.trim(),
        dateTime: formatDisplayDateTime(timestamp, lang, calendar),
        assignments: departmentAssignment ? [...assignments, departmentAssignment].filter((assignment, index, list) => list.findIndex((row) => row.key === assignment.key) === index) : assignments,
        primaryAssignment,
        matchedByName: assignments.some((assignment) => assignment.name.trim().toLowerCase() === currentUserName),
        matchedByDepartment: Boolean(touchesDepartment)
      };
    }).filter((item) => item !== null).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [canViewAll, calendar, currentUserName, departmentLocations, end, lang, period, roleByName, scopeByDepartment, start, store.orders, t, user]);
  const orderRows = reactExports.useMemo(() => {
    return periodOrders.filter((row) => {
      const matchedByName = row.assignments.some((assignment) => assignment.name.trim().toLowerCase() === currentUserName);
      const matchedByDepartment = scopeByDepartment && row.matchedByDepartment;
      if (!canViewAll && !matchedByName && !matchedByDepartment) {
        return false;
      }
      const matchesRole = selectedRole === ALL_ROLES || row.assignments.some((assignment) => assignment.slot === selectedRole || assignment.role === selectedRole);
      if (!matchesRole) return false;
      const matchesStaff = selectedStaff === ALL_STAFF || row.assignments.some((assignment) => assignment.key === selectedStaff);
      return matchesStaff;
    }).map((row) => {
      const assignment = selectedStaff !== ALL_STAFF && row.assignments.find((item) => item.key === selectedStaff) || selectedRole !== ALL_ROLES && row.assignments.find((item) => item.slot === selectedRole || item.role === selectedRole) || !canViewAll && row.assignments.find((item) => item.name.trim().toLowerCase() === currentUserName) || row.primaryAssignment;
      return {
        ...row,
        assignment
      };
    }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [canViewAll, currentUserName, periodOrders, scopeByDepartment, selectedRole, selectedStaff]);
  const historyPageSize = 10;
  const historyPageCount = Math.max(1, Math.ceil(orderRows.length / historyPageSize));
  const activeHistoryPage = Math.min(historyPage, historyPageCount);
  const historyPageStart = (activeHistoryPage - 1) * historyPageSize;
  const historyRows = orderRows.slice(historyPageStart, historyPageStart + historyPageSize);
  const historyFrom = orderRows.length === 0 ? 0 : historyPageStart + 1;
  const historyTo = historyPageStart + historyRows.length;
  reactExports.useEffect(() => {
    setHistoryPage((page) => Math.min(page, historyPageCount));
  }, [historyPageCount]);
  const roleOptions = reactExports.useMemo(() => {
    const roles = /* @__PURE__ */ new Set();
    periodOrders.forEach((row) => {
      row.assignments.forEach((assignment) => {
        roles.add(assignment.slot);
        roles.add(assignment.role);
      });
    });
    roles.add(selectedRole);
    roles.delete(ALL_ROLES);
    return [ALL_ROLES, ...Array.from(roles).filter(Boolean).sort(sortRoleNames)];
  }, [periodOrders, selectedRole]);
  const staffOptions = reactExports.useMemo(() => {
    const byKey = /* @__PURE__ */ new Map();
    periodOrders.forEach((row) => {
      row.assignments.forEach((assignment) => {
        if (selectedRole !== ALL_ROLES && assignment.slot !== selectedRole && assignment.role !== selectedRole) {
          return;
        }
        if (!byKey.has(assignment.key)) {
          byKey.set(assignment.key, {
            key: assignment.key,
            label: `${assignment.name} · ${assignmentDisplayRole(assignment, t)}`,
            role: assignment.role
          });
        }
      });
    });
    return Array.from(byKey.values()).sort((a, b) => {
      const roleDiff = sortRoleNames(a.role, b.role);
      if (roleDiff !== 0) return roleDiff;
      return a.label.localeCompare(b.label);
    });
  }, [periodOrders, selectedRole, t]);
  reactExports.useEffect(() => {
    if (selectedStaff === ALL_STAFF) return;
    if (!staffOptions.some((option) => option.key === selectedStaff)) {
      setSelectedStaff(ALL_STAFF);
    }
  }, [selectedStaff, staffOptions]);
  const completedOrders = orderRows.filter((row) => row.status === "Completed" && (row.order.status === "CLOSED" || row.order.paymentStatus === "Paid"));
  const cancelledOrders = orderRows.filter((row) => row.status === "Cancelled");
  const totalSales = completedOrders.reduce((sum, row) => sum + row.total, 0);
  const totalOrders = completedOrders.length + cancelledOrders.length;
  const averageOrderValue = completedOrders.length > 0 ? totalSales / completedOrders.length : 0;
  const topStations = reactExports.useMemo(() => summarizeStations(completedOrders, scopeByDepartment ? departmentLocations : void 0), [completedOrders, departmentLocations, scopeByDepartment]);
  const topItems = reactExports.useMemo(() => summarizeItems(completedOrders, scopeByDepartment ? departmentLocations : void 0), [completedOrders, departmentLocations, scopeByDepartment]);
  const topStaff = reactExports.useMemo(() => {
    if (canViewAll && selectedStaff === ALL_STAFF && selectedRole === ALL_ROLES) {
      return summarizeStaff(orderRows);
    }
    return summarizeStaff(orderRows.map((row) => ({
      ...row,
      assignments: row.assignments.filter((assignment) => {
        if (!canViewAll) {
          return assignment.name.trim().toLowerCase() === currentUserName;
        }
        if (selectedStaff !== ALL_STAFF) return assignment.key === selectedStaff;
        return assignment.slot === selectedRole || assignment.role === selectedRole;
      })
    })));
  }, [canViewAll, currentUserName, orderRows, selectedRole, selectedStaff]);
  const chartData = reactExports.useMemo(() => {
    if (bucket === "hour") {
      const points2 = Array.from({
        length: 24
      }, (_, hour) => ({
        label: `${String(hour).padStart(2, "0")}:00`,
        sales: 0
      }));
      completedOrders.forEach((row) => {
        const point = points2[row.timestamp.getHours()];
        if (point) point.sales += row.total;
      });
      return points2;
    }
    const points = eachDayOfInterval({
      start,
      end
    }).map((date) => ({
      date,
      label: bucketLabel(date, period, lang, calendar),
      sales: 0
    }));
    const index = new Map(points.map((point) => [format(point.date, "yyyy-MM-dd"), point]));
    completedOrders.forEach((row) => {
      const key = format(row.timestamp, "yyyy-MM-dd");
      const point = index.get(key);
      if (point) point.sales += row.total;
    });
    return points.map(({
      date: _date,
      ...point
    }) => point);
  }, [bucket, calendar, completedOrders, end, lang, period, start]);
  const headerTitle = t("Staff Sales", "የሰራተኞች ሽያጭ");
  function resetFilters() {
    const nextToday = /* @__PURE__ */ new Date();
    setPeriod("today");
    setSelectedRole(ALL_ROLES);
    setSelectedStaff(ALL_STAFF);
    setSelectedDepartment(ALL_DEPARTMENTS);
    setCustomDate(nextToday);
    setCustomRange({
      from: subDays(nextToday),
      to: nextToday
    });
    setDatePickerOpen(false);
    setRangePickerOpen(false);
  }
  function periodButton(value, label, icon, onClick) {
    const active = period === value;
    const Icon = Icons[icon];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: active ? "default" : "outline", size: "sm", onClick: (() => setPeriod(value)), className: "justify-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4" }),
      label
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: headerTitle, action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: resetFilters, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-4" }),
        t("Reset", "ዳግም አስጀምር")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        periodButton("today", t("Today", "ዛሬ"), "Clock3"),
        periodButton("week", t("This Week", "ይህ ሳምንት"), "CalendarRange"),
        periodButton("month", t("This Month", "ይህ ወር"), "CalendarDays"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Popover, { open: datePickerOpen, onOpenChange: (nextOpen) => {
          if (nextOpen) setPeriod("custom-date");
          setDatePickerOpen(nextOpen);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: period === "custom-date" ? "default" : "outline", size: "sm", onClick: () => {
            setPeriod("custom-date");
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-4" }),
            period === "custom-date" ? formatDisplayDate(customDate, lang, calendar) : t("Custom Date", "ብጁ ቀን")
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverContent, { className: "w-auto p-0", align: "start", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { mode: "single", selected: customDate, onSelect: (date) => {
            if (!date) return;
            setCustomDate(date);
            setDatePickerOpen(false);
          }, initialFocus: true }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RangePickerPanel, { customRange, customDate, active: period === "custom-range", calendar, lang, open: rangePickerOpen, onActivate: () => setPeriod("custom-range"), setOpen: setRangePickerOpen, t, onRangeChange: (range) => {
          setCustomRange(range);
          setPeriod("custom-range");
        } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]", children: [
        canViewAll ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedDepartment, onValueChange: setSelectedDepartment, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("All departments", "ሁሉም ክፍሎች") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "min-w-[16rem]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ALL_DEPARTMENTS, children: t("All departments", "ሁሉም ክፍሎች") }),
              DEPARTMENT_OPTIONS.map((department) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: department, children: departmentLabel(department, t) }, department))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedStaff, onValueChange: setSelectedStaff, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("All staff", "ሁሉም ሰራተኞች") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "min-w-[18rem]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ALL_STAFF, children: t("All staff", "ሁሉም ሰራተኞች") }),
              staffOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: option.key, children: option.label }, option.key))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedRole, onValueChange: setSelectedRole, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("All roles", "ሁሉም ሚናዎች") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "min-w-[18rem]", children: roleOptions.map((role) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: role, children: role === ALL_ROLES ? t("All roles", "ሁሉም ሚናዎች") : t(role, role) }, role)) })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-10 items-center justify-between gap-3 rounded-md border border-border bg-surface/40 px-3 py-2 text-sm md:col-span-2 xl:col-span-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Scope", "ክልል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
            user?.name ?? t("Own sales only", "የራስ ሽያጭ ብቻ"),
            scopeByDepartment ? ` · ${[...departmentLocations].map((loc) => departmentLabel(loc, t)).join(", ")}` : ` · ${t("Own sales only", "የራስ ሽያጭ ብቻ")}`
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-md border border-border bg-surface/40 px-3 py-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Period", "ጊዜ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: periodLabel(period, customDate, customRange, lang, calendar, t) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Total Sales", "ጠቅላላ ሽያጭ"), value: formatETB(totalSales, lang), tone: "ember", icon: "BadgeDollarSign" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Total Orders", "ጠቅላላ ትዕዛዞች"), value: String(totalOrders), tone: "teff", icon: "Receipt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Average Order Value", "አማካይ የትዕዛዝ ዋጋ"), value: formatETB(averageOrderValue, lang), tone: "gold", icon: "TrendingUp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Completed Orders", "የተጠናቀቁ ትዕዛዞች"), value: String(completedOrders.length), icon: "BadgeCheck" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Cancelled Orders", "የተሰረዙ ትዕዛዞች"), value: String(cancelledOrders.length), tone: "ember", icon: "Ban" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 xl:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-ember/20 bg-gradient-to-br from-ember/5 via-card to-card p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "w-full cursor-pointer p-6 text-left transition hover:bg-ember/10", onClick: () => setSelectedInsight("stations"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Stations", "ጣቢያዎች") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "ember", children: topStations.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topStations.map((station, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg bg-surface-2/70 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-md bg-card text-xs font-semibold", children: index + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: station.station }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              station.qty,
              " ",
              t("items sold", "እቃዎች ተሸጡ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right font-mono text-sm", children: formatETB(station.revenue, lang) })
        ] }, station.station)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-teff/20 bg-gradient-to-br from-teff/5 via-card to-card p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "w-full cursor-pointer p-6 text-left transition hover:bg-teff/10", onClick: () => setSelectedInsight("items"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Sold items", "የተሸጡ እቃዎች") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: topItems.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topItems.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg bg-surface-2/70 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-md bg-card text-xs font-semibold", children: index + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              item.station,
              " · ",
              item.qty,
              " ",
              t("sold", "ተሸጠ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right font-mono text-sm", children: formatETB(item.revenue, lang) })
        ] }, `${item.name}-${item.station}`)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-gold/20 bg-gradient-to-br from-gold/5 via-card to-card p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "w-full cursor-pointer p-6 text-left transition hover:bg-gold/10", onClick: () => setSelectedInsight("staff"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Staff totals", "የሰራተኞች ጠቅላላ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: topStaff.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topStaff.length > 0 ? topStaff.map((staff, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg bg-surface-2/70 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-md bg-card text-xs font-semibold", children: index + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: staff.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              t(staff.role, staff.role),
              " · ",
              staff.orders,
              " ",
              t("orders", "ትዕዛዞች")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right font-mono text-sm font-semibold", children: formatETB(staff.revenue, lang) })
        ] }, `${staff.name}-${staff.role}`)) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-surface-2/70 p-3 text-sm text-muted-foreground", children: t("No staff sales", "የሰራተኛ ሽያጭ የለም") }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Total sales by staff", "ጠቅላላ ሽያጭ በሰራተኛ") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: topStaff.length > 0 ? "gold" : "muted", children: topStaff.length })
      ] }),
      topStaff.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { className: "min-w-[640px] text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { className: "bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3 w-12", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Staff Name", "የሰራተኛ ስም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Role", "ሚና") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3 text-right", children: t("Orders", "ትዕዛዞች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3 text-right", children: t("Total Sales", "ጠቅላላ ሽያጭ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableBody, { children: [
          topStaff.map((staff, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 text-muted-foreground", children: index + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 font-medium", children: staff.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 text-muted-foreground", children: t(staff.role, staff.role) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 text-right font-mono", children: staff.orders }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 text-right font-mono font-semibold", children: formatETB(staff.revenue, lang) })
          ] }, `staff-total-${staff.name}-${staff.role}`)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-surface-2/80 font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3", colSpan: 3, children: canViewAll ? t("All staff", "ሁሉም ሰራተኞች") : t("My total", "የእኔ ጠቅላላ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 text-right font-mono", children: completedOrders.length }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 text-right font-mono", children: formatETB(totalSales, lang) })
          ] })
        ] })
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid place-items-center gap-2 px-5 py-12 text-center text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("No staff sales", "የሰራተኛ ሽያጭ የለም") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Sales Trend", "የሽያጭ አዝማሚያ") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
          completedOrders.length,
          " ",
          t("completed", "ተጠናቋል")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[340px] w-full px-3 py-4 sm:px-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChartContainer, { className: "h-[308px] w-full", config: {
          sales: {
            label: t("Total Sales", "ጠቅላላ ሽያጭ"),
            color: "var(--ember)"
          }
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: chartData, margin: {
          left: 0,
          right: 8,
          top: 8,
          bottom: 8
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false, strokeDasharray: "3 3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "label", tickLine: false, axisLine: false, tickMargin: 8, interval: "preserveStartEnd" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tickLine: false, axisLine: false, tickMargin: 8, width: 56, tickFormatter: (value) => compactAmount(Number(value)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartTooltip, { cursor: false, content: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartTooltipContent, { indicator: "dot", labelFormatter: (label) => String(label), formatter: (value) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full items-center justify-between gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Sales", "ሽያጭ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium", children: formatETB(Number(value), lang) })
          ] }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "sales", fill: "var(--color-sales)", radius: [4, 4, 0, 0] })
        ] }) }),
        completedOrders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-5 text-center text-sm text-muted-foreground", children: t("No sales", "ሽያጭ የለም") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Transaction History", "የግብይት ታሪክ") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: totalOrders > 0 ? "teff" : "muted", children: totalOrders })
      ] }),
      orderRows.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { className: "min-w-[1100px] text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { className: "bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Receipt Number", "የደረሰኝ ቁጥር") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Date & Time", "ቀን እና ሰዓት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Staff Name", "የሰራተኛ ስም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Table", "ጠረጴዛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Customer", "ደንበኛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Menu & Stations", "ምናሌ እና ጣቢያዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3", children: t("Order Status", "የትዕዛዝ ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "px-4 py-3 text-right", children: t("Total", "ጠቅላላ") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: historyRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "cursor-pointer hover:bg-surface-2/60", onClick: () => setSelectedTransaction(row), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs font-semibold", children: row.receiptNumber }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: row.dateTime }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: row.assignment.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: assignmentDisplayRole(row.assignment, t) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 whitespace-nowrap", children: row.table }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3", children: row.customer }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[220px] space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: uniqueStationsForOrder(row.order, scopeByDepartment ? departmentLocations : void 0).map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: station }, `${row.order.id}-${station}`)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: (() => {
                const lines = transactionLines(row.order, scopeByDepartment ? departmentLocations : void 0);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  lines.slice(0, 2).map((line) => `${line.name} (${formatLineQty(line)})`).join(", "),
                  lines.length > 2 ? ` +${lines.length - 2} ${t("more", "ተጨማሪ")}` : ""
                ] });
              })() })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: orderStatusTone(row.order), children: orderStatusLabel(row.order, t) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "px-4 py-3 text-right font-mono font-semibold", children: formatETB(row.total, lang) })
          ] }, row.order.id)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t(`Showing ${historyFrom}-${historyTo} of ${orderRows.length} transactions`, `Showing ${historyFrom}-${historyTo} of ${orderRows.length} transactions`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", className: "gap-1", onClick: () => setHistoryPage((page) => Math.max(1, page - 1)), disabled: activeHistoryPage === 1, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Previous", "Previous") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-[5.5rem] text-center text-xs text-muted-foreground", children: t(`Page ${activeHistoryPage} of ${historyPageCount}`, `Page ${activeHistoryPage} of ${historyPageCount}`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", className: "gap-1", onClick: () => setHistoryPage((page) => Math.min(historyPageCount, page + 1)), disabled: activeHistoryPage >= historyPageCount, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Next", "Next") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" })
            ] })
          ] })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid place-items-center gap-2 px-5 py-12 text-center text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptText, { className: "size-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("No transactions", "ግብይቶች የሉም") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: Boolean(selectedTransaction), onOpenChange: (open) => !open && setSelectedTransaction(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContent, { className: "max-w-4xl max-h-[90vh] overflow-y-auto", children: selectedTransaction ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { children: [
          t("Transaction Details", "የግብይት ዝርዝሮች"),
          " · ",
          selectedTransaction.receiptNumber
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
          selectedTransaction.dateTime,
          " · ",
          selectedTransaction.table
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Staff", "ሰራተኛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: selectedTransaction.assignment.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Role", "ሚና") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: assignmentDisplayRole(selectedTransaction.assignment, t) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Customer", "ደንበኛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: selectedTransaction.customer })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Order status", "የትዕዛዝ ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: orderStatusTone(selectedTransaction.order), children: orderStatusLabel(selectedTransaction.order, t) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Payment method", "የክፍያ ዘዴ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: selectedTransaction.order.payment?.method ?? "-" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Total", "ጠቅላላ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(selectedTransaction.total, lang) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium mb-2", children: t("Serving stations", "የማቅረቢያ ጣቢያዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: uniqueStationsForOrder(selectedTransaction.order, scopeByDepartment ? departmentLocations : void 0).map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: station }, `modal-${selectedTransaction.order.id}-${station}`)) })
          ] }),
          canViewAll ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium mb-2", children: t("All assigned staff", "ሁሉም የተመደቡ ሰራተኞች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 text-sm", children: selectedTransaction.assignments.map((assignment) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: assignment.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: assignmentDisplayRole(assignment, t) })
            ] }, assignment.key)) })
          ] }) : null
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold", children: t("Menu item details", "የምናሌ እቃ ዝርዝሮች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: transactionLines(selectedTransaction.order, scopeByDepartment ? departmentLocations : void 0).length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { className: "min-w-[720px] text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Item", "እቃ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Station", "ጣቢያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Qty", "ብዛት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: t("Unit Price", "የነጠላ ዋጋ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: t("Line Total", "ጠቅላላ ዋጋ") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: transactionLines(selectedTransaction.order, scopeByDepartment ? departmentLocations : void 0).map((line) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: line.name }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: line.station }),
              line.done ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-teff", children: t("Served", "ቀርቧል") }) : null
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatLineQty(line) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-mono", children: line.unitPrice !== void 0 ? formatETB(line.unitPrice, lang) : "-" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-mono font-semibold", children: line.unitPrice !== void 0 ? formatETB(line.unitPrice * line.qty, lang) : "-" })
          ] }, line.key)) })
        ] }) })
      ] })
    ] }) : null }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: Boolean(selectedInsight), onOpenChange: (open) => !open && setSelectedInsight(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-3xl max-h-[85vh] overflow-y-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: selectedInsight === "stations" ? t("Station details", "የጣቢያ ዝርዝሮች") : selectedInsight === "items" ? t("Sold item details", "የተሸጡ እቃዎች ዝርዝር") : t("Staff details", "የሰራተኞች ዝርዝር") }) }),
      selectedInsight === "stations" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topStations.map((station, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg border border-border bg-surface-2/70 p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-8 place-items-center rounded-md bg-card text-xs font-semibold", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: station.station }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            station.qty,
            " ",
            t("items sold", "እቃዎች ተሸጡ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right font-mono text-sm font-semibold", children: formatETB(station.revenue, lang) })
      ] }, `insight-station-${station.station}`)) }) : selectedInsight === "items" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topItems.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg border border-border bg-surface-2/70 p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-8 place-items-center rounded-md bg-card text-xs font-semibold", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            item.station,
            " · ",
            item.qty,
            " ",
            t("sold", "ተሸጠ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right font-mono text-sm font-semibold", children: formatETB(item.revenue, lang) })
      ] }, `insight-item-${item.name}-${item.station}`)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topStaff.map((staff, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg border border-border bg-surface-2/70 p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-8 place-items-center rounded-md bg-card text-xs font-semibold", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: staff.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            t(staff.role, staff.role),
            " · ",
            staff.orders,
            " ",
            t("orders", "ትዕዛዞች")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right font-mono text-sm font-semibold", children: formatETB(staff.revenue, lang) })
      ] }, `insight-staff-${staff.name}-${staff.role}`)) })
    ] }) })
  ] });
}
export {
  StaffSales as component
};
