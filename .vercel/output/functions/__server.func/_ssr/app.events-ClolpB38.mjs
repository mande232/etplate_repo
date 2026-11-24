import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DateRangePicker } from "./date-range-picker-CE2z7ljj.mjs";
import { i as useModuleRecords, ai as EVENTS, a as useAuth, u as useStore, a6 as useT, a7 as defaultDateRangeValue, a8 as loadSystemSettings, a9 as resolveDateRange, aa as isDateInResolvedRange, P as PageHeader, ab as RealtimeBadge, F as Card, D as Stat, L as formatETB, G as Chip, K as showSuccess, aj as SEATING_AREAS } from "./router-Vb911OjB.mjs";
import "../_libs/sonner.mjs";
import { ae as UserPlus, k as Plus, F as FileText, a8 as ArrowRight, T as Trash2, X } from "../_libs/lucide-react.mjs";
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
const EVENT_COORDINATOR_ROLES = ["Event Coordinator"];
const LEGACY_STAFF_PREFIX = "legacy:";
const EVENTS_PAGE_SIZE = 8;
function staffOptions(users, roles) {
  const roleSet = new Set(roles);
  return users.filter((user) => roleSet.has(user.role)).map((user) => ({
    id: user.id,
    name: user.name.trim()
  })).filter((user) => user.name).sort((a, b) => a.name.localeCompare(b.name));
}
function legacyStaffId(name) {
  return `${LEGACY_STAFF_PREFIX}${name}`;
}
function selectionOptions(options, currentName, currentId) {
  const name = currentName?.trim() ?? "";
  if (!name) return options;
  if (options.some((option) => option.id === currentId || option.name === name)) return options;
  return [{
    id: currentId || legacyStaffId(name),
    name
  }, ...options];
}
function selectedStaffId(options, currentName, currentId) {
  const name = currentName?.trim() ?? "";
  if (currentId && options.some((option) => option.id === currentId)) return currentId;
  const matched = options.find((option) => option.name === name);
  if (matched) return matched.id;
  return name ? currentId || legacyStaffId(name) : "";
}
function staffFromSelection(options, selection) {
  const matched = options.find((option) => option.id === selection);
  if (matched) return {
    id: matched.id,
    name: matched.name
  };
  if (selection.startsWith(LEGACY_STAFF_PREFIX)) {
    return {
      id: "",
      name: selection.slice(LEGACY_STAFF_PREFIX.length)
    };
  }
  return {
    id: "",
    name: ""
  };
}
function cleanNumber(value) {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}
function uniqueTextOptions(values) {
  const seen = /* @__PURE__ */ new Set();
  return values.flatMap((value) => {
    const next = value.trim();
    if (!next || seen.has(next.toLowerCase())) return [];
    seen.add(next.toLowerCase());
    return next;
  });
}
function eventAreaOptions(tableAreas) {
  const configuredAreas = tableAreas.filter((area) => area !== "All");
  return uniqueTextOptions(configuredAreas.length > 0 ? configuredAreas : [...SEATING_AREAS]);
}
function hallSelectionOptions(options, current) {
  const value = current?.trim() ?? "";
  if (!value || options.some((option) => option.toLowerCase() === value.toLowerCase())) {
    return options;
  }
  return [value, ...options];
}
function normalizeEvent(event) {
  return {
    ...event,
    id: event.id,
    name: event.name.trim(),
    date: event.date.trim(),
    hall: event.hall.trim() || SEATING_AREAS[0],
    guests: cleanNumber(event.guests),
    value: cleanNumber(event.value),
    deposit: cleanNumber(event.deposit),
    menu: event.menu.trim(),
    coordinator: event.coordinator.trim(),
    coordinatorId: event.coordinatorId?.trim() || void 0,
    notes: event.notes.trim()
  };
}
function upsertEvent(records, event) {
  const next = normalizeEvent(event);
  return records.some((record) => record.id === next.id) ? records.map((record) => record.id === next.id ? next : record) : [...records, next];
}
function Events() {
  const {
    records: events,
    setRecords: setEvents
  } = useModuleRecords("events", EVENTS.map((e) => ({
    ...e
  })));
  const {
    users
  } = useAuth();
  const store = useStore();
  const t = useT();
  const coordinators = reactExports.useMemo(() => staffOptions(users, EVENT_COORDINATOR_ROLES), [users]);
  const eventAreas = reactExports.useMemo(() => eventAreaOptions(store.tableAreas), [store.tableAreas]);
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [beo, setBeo] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("ALL");
  const [hallFilter, setHallFilter] = reactExports.useState("ALL");
  const [page, setPage] = reactExports.useState(1);
  const [dateRange, setDateRange] = reactExports.useState(defaultDateRangeValue);
  const datePrefs = loadSystemSettings().calendar;
  const resolvedRange = reactExports.useMemo(() => resolveDateRange(dateRange, datePrefs), [dateRange, datePrefs]);
  const pipeline = events.reduce((s, e) => s + e.value, 0);
  const confirmed = events.filter((e) => e.status === "Confirmed").length;
  const depositPending = events.filter((e) => e.status === "Deposit").length;
  const inquiries = events.filter((e) => e.status === "Inquiry").length;
  const canCreateBooking = coordinators.length > 0;
  const hallOptions = reactExports.useMemo(() => Array.from(new Set(events.map((event) => event.hall))).sort((a, b) => a.localeCompare(b)), [events]);
  const filteredEvents = reactExports.useMemo(() => {
    const query = search.trim().toLowerCase();
    return events.filter((event) => {
      const matchesSearch = !query || [event.name, event.hall, event.coordinator, event.menu, event.notes].filter(Boolean).some((value) => value.toLowerCase().includes(query));
      const matchesStatus = statusFilter === "ALL" || event.status === statusFilter;
      const matchesHall = hallFilter === "ALL" || event.hall === hallFilter;
      const matchesDate = isDateInResolvedRange(event.date, resolvedRange);
      return matchesSearch && matchesStatus && matchesHall && matchesDate;
    });
  }, [events, hallFilter, search, statusFilter, resolvedRange]);
  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / EVENTS_PAGE_SIZE));
  const paginatedEvents = reactExports.useMemo(() => filteredEvents.slice((page - 1) * EVENTS_PAGE_SIZE, page * EVENTS_PAGE_SIZE), [filteredEvents, page]);
  reactExports.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);
  function advance(id) {
    setEvents((prev) => prev.map((e) => {
      if (e.id !== id) return e;
      if (e.status === "Inquiry") return normalizeEvent({
        ...e,
        status: "Deposit"
      });
      if (e.status === "Deposit") return normalizeEvent({
        ...e,
        status: "Confirmed"
      });
      return e;
    }));
    showSuccess(t("Event status updated.", "የዝግጅቱ ሁኔታ ተዘምኗል።"));
  }
  function cancel(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    showSuccess(t("Event removed successfully.", "ዝግጅቱ ተሰርዟል።"));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Events", "ዝግጅቶች"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DateRangePicker, { value: dateRange, onChange: setDateRange, preferences: datePrefs, compact: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      !canCreateBooking && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/staff", search: {
        tab: "accounts"
      }, className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
        t("Staff Management", "የሰራተኞች አስተዳደር")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), disabled: !canCreateBooking, title: canCreateBooking ? void 0 : t("Create an Event Coordinator login account in Staff Management first.", "መጀመሪያ በሰራተኞች አስተዳደር ውስጥ የዝግጅት አስተባባሪ መለያ ይፍጠሩ።"), className: `h-10 px-4 rounded-lg text-sm font-medium inline-flex items-center gap-2 ${canCreateBooking ? "bg-ember text-ember-foreground" : "bg-surface-2 text-muted-foreground cursor-not-allowed"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        t("New booking", "አዲስ ማስያዣ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 xl:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Search events", "ዝግጅቶችን ፈልግ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: search, onChange: (e) => {
          setSearch(e.target.value);
          setPage(1);
        }, className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Status", "ሁኔታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: statusFilter, onChange: (e) => {
          setStatusFilter(e.target.value);
          setPage(1);
        }, className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "ALL", children: t("All statuses", "ሁሉም ሁኔታዎች") }),
          ["Inquiry", "Deposit", "Confirmed", "Completed"].map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: status, children: status }, status))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Event area", "የዝግጅት ቦታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: hallFilter, onChange: (e) => {
          setHallFilter(e.target.value);
          setPage(1);
        }, className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "ALL", children: t("All areas", "ሁሉም ቦታዎች") }),
          hallOptions.map((hall) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: hall, children: hall }, hall))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Matched events", "የተገኙ ዝግጅቶች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: String(filteredEvents.length), disabled: true, className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm opacity-70" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Pipeline", "በሂደት ላይ"), value: formatETB(pipeline), tone: "ember", icon: "TrendingUp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Confirmed", "ተረጋግጧል"), value: `${confirmed}`, tone: "teff", icon: "CheckCircle" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Deposit pending", "ቅድመ ክፍያ ይጠብቃል"), value: `${depositPending}`, tone: "gold", icon: "Clock" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Inquiries", "ጥያቄዎች"), value: `${inquiries}`, icon: "MailQuestion" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-4", children: [
      paginatedEvents.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: e.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              e.date,
              " - ",
              e.hall
            ] }),
            e.coordinator && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-0.5", children: [
              t("Coordinator", "አስተባባሪ"),
              ": ",
              e.coordinator
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: e.status === "Confirmed" ? "teff" : e.status === "Deposit" ? "gold" : "muted", children: e.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 text-center mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Guests", "እንግዶች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl font-semibold", children: e.guests })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Value", "ዋጋ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl font-semibold", children: formatETB(e.value).replace("ETB ", "") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Deposit", "ቅድመ ክፍያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `font-display text-xl font-semibold ${e.deposit > 0 ? "text-teff" : "text-muted-foreground"}`, children: formatETB(e.deposit).replace("ETB ", "") })
          ] })
        ] }),
        e.menu && e.menu !== "TBD" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground bg-surface-2 rounded-lg px-3 py-2 mb-3 italic", children: [
          '"',
          e.menu,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setBeo(e), className: "flex-1 h-9 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center justify-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "size-4" }),
            t("Open BEO", "BEO ክፈት")
          ] }),
          e.status !== "Confirmed" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => advance(e.id), className: "flex-1 h-9 rounded-lg bg-ember/10 text-ember text-sm font-medium hover:bg-ember/20 transition-colors inline-flex items-center justify-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" }),
            e.status === "Inquiry" ? t("Request deposit", "ቅድመ ክፍያ ይጠይቁ") : t("Confirm", "አረጋግጥ")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => cancel(e.id), className: "size-9 grid place-items-center rounded-lg border border-border hover:bg-destructive/5 hover:text-destructive transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }) })
        ] })
      ] }, e.id)),
      filteredEvents.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 text-center text-muted-foreground py-16 text-sm", children: t("No events", "ዝግጅቶች የሉም") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between gap-3 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
        "Showing ",
        filteredEvents.length === 0 ? 0 : (page - 1) * EVENTS_PAGE_SIZE + 1,
        "-",
        Math.min(page * EVENTS_PAGE_SIZE, filteredEvents.length),
        " of ",
        filteredEvents.length
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPage(Math.max(1, page - 1)), disabled: page <= 1, className: "h-8 px-3 rounded-lg border border-border bg-card disabled:opacity-50", children: "Prev" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[88px] text-center text-muted-foreground", children: [
          "Page ",
          page,
          " / ",
          totalPages
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPage(Math.min(totalPages, page + 1)), disabled: page >= totalPages, className: "h-8 px-3 rounded-lg border border-border bg-card disabled:opacity-50", children: "Next" })
      ] })
    ] }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(EventModal, { coordinators, eventAreas, onClose: () => setShowAdd(false), onSave: (e) => {
      setEvents((prev) => upsertEvent(prev, e));
      setShowAdd(false);
      showSuccess(t("Booking created successfully.", "ማስያዣው በትክክል ተፈጥሯል።"));
    } }),
    beo && /* @__PURE__ */ jsxRuntimeExports.jsx(BEOModal, { event: beo, coordinators, eventAreas, onClose: () => setBeo(null), onSave: (e) => {
      setEvents((prev) => upsertEvent(prev, e));
      setBeo(null);
      showSuccess(t("Event updated successfully.", "ዝግጅቱ በትክክል ተዘምኗል።"));
    } })
  ] });
}
function BEOModal({
  event,
  coordinators,
  eventAreas,
  onClose,
  onSave
}) {
  const [e, setE] = reactExports.useState({
    ...event
  });
  const t = useT();
  const areaOptions = reactExports.useMemo(() => hallSelectionOptions(eventAreas, e.hall), [eventAreas, e.hall]);
  const coordinatorOptions = reactExports.useMemo(() => selectionOptions(coordinators, e.coordinator, e.coordinatorId), [coordinators, e.coordinator, e.coordinatorId]);
  const coordinatorValue = selectedStaffId(coordinatorOptions, e.coordinator, e.coordinatorId);
  function selectCoordinator(selection) {
    const selected = staffFromSelection(coordinatorOptions, selection);
    setE({
      ...e,
      coordinatorId: selected.id || void 0,
      coordinator: selected.name
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-xl font-semibold", children: [
          t("BEO", "የዝግጅት ዝርዝር"),
          " - ",
          event.name
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          event.date,
          " - ",
          event.hall
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Event name", "የዝግጅት ስም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: e.name, onChange: (ev) => setE({
          ...e,
          name: ev.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Date", "ቀን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: e.date, onChange: (ev) => setE({
          ...e,
          date: ev.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Event area", "የዝግጅት ቦታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: e.hall, onChange: (ev) => setE({
          ...e,
          hall: ev.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: areaOptions.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h, children: h }, h)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Guests", "እንግዶች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: e.guests, onChange: (ev) => setE({
          ...e,
          guests: Number(ev.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Total value (ETB)", "ጠቅላላ ዋጋ (ብር)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: e.value, onChange: (ev) => setE({
          ...e,
          value: Number(ev.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Deposit (ETB)", "ቅድመ ክፍያ (ብር)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: e.deposit, onChange: (ev) => setE({
          ...e,
          deposit: Number(ev.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Coordinator", "አስተባባሪ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: coordinatorValue, onChange: (ev) => selectCoordinator(ev.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Unassigned", "ያልተመደበ") }),
          coordinatorOptions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id, children: s.name }, s.id))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Status", "ሁኔታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: e.status, onChange: (ev) => setE({
          ...e,
          status: ev.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: ["Inquiry", "Deposit", "Confirmed", "Completed"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Menu / Package", "ሜኑ / ፓኬጅ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: e.menu, onChange: (ev) => setE({
        ...e,
        menu: ev.target.value
      }), rows: 2, className: "w-full mt-1 px-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Notes", "ማስታወሻዎች") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: e.notes, onChange: (ev) => setE({
        ...e,
        notes: ev.target.value
      }), rows: 3, className: "w-full mt-1 px-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(e), className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Save BEO", "BEO አስቀምጥ") })
    ] })
  ] }) });
}
function EventModal({
  coordinators,
  eventAreas,
  onClose,
  onSave
}) {
  const defaultCoordinator = coordinators[0];
  const defaultArea = eventAreas[0] ?? SEATING_AREAS[0];
  const t = useT();
  const [form, setForm] = reactExports.useState({
    id: `e${Date.now()}`,
    name: "",
    date: "",
    hall: defaultArea,
    guests: 50,
    status: "Inquiry",
    value: 0,
    deposit: 0,
    menu: "",
    coordinator: defaultCoordinator?.name ?? "",
    coordinatorId: defaultCoordinator?.id,
    notes: ""
  });
  const areaOptions = reactExports.useMemo(() => hallSelectionOptions(eventAreas, form.hall), [eventAreas, form.hall]);
  const canSave = Boolean(form.name.trim() && form.date.trim() && form.hall.trim() && form.coordinator.trim());
  function selectCoordinator(selection) {
    const selected = staffFromSelection(coordinators, selection);
    setForm({
      ...form,
      coordinatorId: selected.id || void 0,
      coordinator: selected.name
    });
  }
  function submit() {
    if (!canSave) return;
    onSave(form);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("New Booking", "አዲስ ማስያዣ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Event name", "የዝግጅት ስም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Date", "ቀን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.date, onChange: (e) => setForm({
          ...form,
          date: e.target.value
        }), placeholder: t("e.g. Hidar 20", "ለምሳሌ፣ ህዳር 20"), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Event area", "የዝግጅት ቦታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.hall, onChange: (e) => setForm({
          ...form,
          hall: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: areaOptions.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h, children: h }, h)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Guests", "እንግዶች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: form.guests, onChange: (e) => setForm({
          ...form,
          guests: Number(e.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Value (ETB)", "ዋጋ (ብር)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: form.value, onChange: (e) => setForm({
          ...form,
          value: Number(e.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Coordinator", "አስተባባሪ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.coordinatorId ?? "", onChange: (e) => selectCoordinator(e.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: coordinators.map((coordinator) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: coordinator.id, children: coordinator.name }, coordinator.id)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, disabled: !canSave, className: `flex-1 h-10 rounded-lg text-sm font-semibold ${canSave ? "bg-ember text-ember-foreground" : "bg-surface-2 text-muted-foreground cursor-not-allowed"}`, children: t("Create", "ፍጠር") })
    ] })
  ] }) });
}
export {
  Events as component
};
