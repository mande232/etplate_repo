import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DateRangePicker } from "./date-range-picker-q2Gia-_z.mjs";
import { d as useModuleRecords, ad as CATERING_JOBS, u as useAuth, c as useStore, ae as useT, af as defaultDateRangeValue, ag as loadSystemSettings, ah as resolveDateRange, ai as isDateInResolvedRange, P as PageHeader, aj as RealtimeBadge, O as Card, N as Stat, X as formatETB, Q as Chip, W as showSuccess } from "./router-Dl6hUJaj.mjs";
import "../_libs/sonner.mjs";
import { ah as UserPlus, k as Plus, ai as User, t as Pencil, a7 as ArrowRight, T as Trash2, U as UtensilsCrossed, X } from "../_libs/lucide-react.mjs";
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
const STATUS_CYCLE = {
  Quotation: "Confirmed",
  Confirmed: "Packing",
  Packing: "Delivered"
};
const STATUS_TONE = {
  Quotation: "muted",
  Confirmed: "teff",
  Packing: "gold",
  Delivered: "muted"
};
function jobStatusLabel(status, t) {
  if (status === "Quotation") return t("Quotation", "ዋጋ ጥያቄ");
  if (status === "Confirmed") return t("Confirmed", "ተረጋግጧል");
  if (status === "Packing") return t("Packing", "እየተሸገገ");
  return t("Delivered", "ተላልፏል");
}
const CATERING_DISPATCH_ROLES = ["Event Coordinator", "Storekeeper", "Branch Manager"];
const LEGACY_STAFF_PREFIX = "legacy:";
const CATERING_PAGE_SIZE = 8;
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
function normalizeJob(job) {
  return {
    ...job,
    id: job.id,
    client: job.client.trim(),
    event: job.event.trim(),
    date: job.date.trim(),
    guests: cleanNumber(job.guests),
    location: job.location.trim(),
    value: cleanNumber(job.value),
    driver: job.driver.trim(),
    driverId: job.driverId?.trim() || void 0,
    vehicle: job.vehicle.trim(),
    items: job.items.map((item) => item.trim()).filter(Boolean),
    notes: job.notes.trim()
  };
}
function upsertJob(records, job) {
  const next = normalizeJob(job);
  return records.some((record) => record.id === next.id) ? records.map((record) => record.id === next.id ? next : record) : [...records, next];
}
function Catering() {
  const {
    records: jobs,
    setRecords: setJobs
  } = useModuleRecords("catering_jobs", CATERING_JOBS.map((j) => ({
    ...j
  })));
  const {
    users
  } = useAuth();
  const store = useStore();
  const t = useT();
  const dispatchStaff = reactExports.useMemo(() => staffOptions(users, CATERING_DISPATCH_ROLES), [users]);
  const [selected, setSelected] = reactExports.useState(null);
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("ALL");
  const [page, setPage] = reactExports.useState(1);
  const [dateRange, setDateRange] = reactExports.useState(defaultDateRangeValue);
  const datePrefs = loadSystemSettings().calendar;
  const resolvedRange = reactExports.useMemo(() => resolveDateRange(dateRange, datePrefs), [dateRange, datePrefs]);
  const pipeline = jobs.reduce((s, j) => s + j.value, 0);
  const confirmed = jobs.filter((j) => j.status === "Confirmed" || j.status === "Packing").length;
  const canCreateJob = dispatchStaff.length > 0;
  const filteredJobs = reactExports.useMemo(() => {
    const query = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesSearch = !query || [job.client, job.event, job.location, job.driver, job.vehicle, ...job.items, job.notes].filter(Boolean).some((value) => value.toLowerCase().includes(query));
      const matchesStatus = statusFilter === "ALL" || job.status === statusFilter;
      const matchesDate = isDateInResolvedRange(job.date, resolvedRange);
      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [jobs, search, statusFilter, resolvedRange]);
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / CATERING_PAGE_SIZE));
  const paginatedJobs = reactExports.useMemo(() => filteredJobs.slice((page - 1) * CATERING_PAGE_SIZE, page * CATERING_PAGE_SIZE), [filteredJobs, page]);
  reactExports.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);
  function advance(id) {
    setJobs((prev) => prev.map((j) => j.id === id && STATUS_CYCLE[j.status] ? normalizeJob({
      ...j,
      status: STATUS_CYCLE[j.status]
    }) : j));
    showSuccess(t("Catering job updated.", "የውጭ ስራው ተዘምኗል።"));
  }
  function cancel(id) {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    showSuccess(t("Catering job removed.", "የውጭ ስራው ተሰርዟል።"));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Catering & Offsite", "የውጭ አገልግሎት እና ከሱቅ ውጪ"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DateRangePicker, { value: dateRange, onChange: setDateRange, preferences: datePrefs, compact: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      !canCreateJob && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/staff", search: {
        tab: "accounts"
      }, className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
        t("Staff Management", "የሰራተኞች አስተዳደር")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), disabled: !canCreateJob, title: canCreateJob ? void 0 : t("Create dispatch staff login accounts in Staff Management first.", "መጀመሪያ በሰራተኞች አስተዳደር ውስጥ የመላኪያ ሰራተኞች መለያ ይፍጠሩ።"), className: `h-10 px-4 rounded-lg text-sm font-medium inline-flex items-center gap-2 ${canCreateJob ? "bg-ember text-ember-foreground" : "bg-surface-2 text-muted-foreground cursor-not-allowed"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " ",
        t("New job", "አዲስ ስራ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 xl:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Search jobs", "ስራዎችን ፈልግ") }),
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
          ["Quotation", "Confirmed", "Packing", "Delivered"].map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: status, children: status }, status))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Matched jobs", "የተገኙ ስራዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: String(filteredJobs.length), disabled: true, className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm opacity-70" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Pipeline", "በሂደት ላይ"), value: formatETB(pipeline), tone: "ember", icon: "UtensilsCrossed" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Active jobs", "ንቁ ስራዎች"), value: `${confirmed}`, tone: "teff", icon: "Truck" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Packing now", "አሁን እየተሸገገ"), value: `${jobs.filter((j) => j.status === "Packing").length}`, tone: "gold", icon: "Package" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Quotations", "ዋጋ ጥያቄዎች"), value: `${jobs.filter((j) => j.status === "Quotation").length}`, icon: "FileText" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-4", children: [
      paginatedJobs.map((j) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: j.client }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: j.event }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-0.5", children: [
              j.date,
              " - ",
              j.location,
              " - ",
              j.guests,
              " ",
              t("guests", "እንግዶች")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: STATUS_TONE[j.status] ?? "muted", children: jobStatusLabel(j.status, t) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Value", "ዋጋ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold mt-0.5", children: formatETB(j.value).replace("ETB ", "") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Vehicle", "ተሽከርካሪ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold mt-0.5", children: j.vehicle || "-" })
          ] })
        ] }),
        j.driver && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-3.5" }),
          " ",
          t("Assigned", "ተመድቧል"),
          ": ",
          j.driver
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-1", children: t("Packing list", "የማሸጊያ ዝርዝር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: j.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: item }, i)) })
        ] }),
        j.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground bg-surface-2 rounded-lg px-3 py-2 mb-3 italic", children: [
          '"',
          j.notes,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSelected(j), className: "flex-1 h-9 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center justify-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4" }),
            " Edit"
          ] }),
          STATUS_CYCLE[j.status] && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => advance(j.id), className: "flex-1 h-9 rounded-lg bg-ember/10 text-ember text-sm font-medium hover:bg-ember/20 transition-colors inline-flex items-center justify-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" }),
            " ",
            jobStatusLabel(STATUS_CYCLE[j.status], t)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => cancel(j.id), className: "size-9 grid place-items-center rounded-lg border border-border hover:bg-destructive/5 hover:text-destructive transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }) })
        ] })
      ] }, j.id)),
      filteredJobs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 text-center py-16 text-muted-foreground text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "size-10 mx-auto mb-3 opacity-30" }),
        t("No jobs", "ስራዎች የሉም")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between gap-3 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
        "Showing ",
        filteredJobs.length === 0 ? 0 : (page - 1) * CATERING_PAGE_SIZE + 1,
        "-",
        Math.min(page * CATERING_PAGE_SIZE, filteredJobs.length),
        " of ",
        filteredJobs.length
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
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(JobModal, { staff: dispatchStaff, onClose: () => setShowAdd(false), onSave: (j) => {
      setJobs((prev) => upsertJob(prev, j));
      setShowAdd(false);
      showSuccess(t("Catering job created successfully.", "የውጭ ስራው በትክክል ተፈጥሯል።"));
    } }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(JobModal, { job: selected, staff: dispatchStaff, onClose: () => setSelected(null), onSave: (j) => {
      setJobs((prev) => upsertJob(prev, j));
      setSelected(null);
      showSuccess(t("Catering job updated successfully.", "የውጭ ስራው በትክክል ተዘምኗል።"));
    } })
  ] });
}
function JobModal({
  job,
  staff,
  onClose,
  onSave
}) {
  const defaultStaff = staff[0];
  const t = useT();
  const blank = {
    id: `cj${Date.now()}`,
    client: "",
    event: "",
    date: "",
    guests: 50,
    location: "",
    status: "Quotation",
    value: 0,
    driver: defaultStaff?.name ?? "",
    driverId: defaultStaff?.id,
    vehicle: "",
    items: [],
    notes: ""
  };
  const [form, setForm] = reactExports.useState(job ? {
    ...job
  } : blank);
  const [itemInput, setItemInput] = reactExports.useState("");
  const staffForSelection = reactExports.useMemo(() => selectionOptions(staff, form.driver, form.driverId), [staff, form.driver, form.driverId]);
  const staffValue = selectedStaffId(staffForSelection, form.driver, form.driverId);
  const canSave = Boolean(form.client.trim() && form.event.trim() && form.date.trim() && form.driver.trim());
  function selectStaff(selection) {
    const selected = staffFromSelection(staffForSelection, selection);
    setForm({
      ...form,
      driverId: selected.id || void 0,
      driver: selected.name
    });
  }
  function addItem() {
    if (!itemInput.trim()) return;
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, itemInput.trim()]
    }));
    setItemInput("");
  }
  function submit() {
    if (!canSave) return;
    onSave(form);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: job ? t("Edit Job", "ስራ አስተካክል") : t("New Catering Job", "አዲስ የውጭ ስራ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Client", "ደንበኛ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.client, onChange: (e) => setForm({
          ...form,
          client: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Event", "ዝግጅት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.event, onChange: (e) => setForm({
          ...form,
          event: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Date", "ቀን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.date, onChange: (e) => setForm({
          ...form,
          date: e.target.value
        }), placeholder: "e.g. Hidar 20", className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Location", "ቦታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.location, onChange: (e) => setForm({
          ...form,
          location: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Dispatch staff", "የሚልኩ ሰራተኛ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: staffValue, onChange: (e) => selectStaff(e.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: staffForSelection.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id, children: s.name }, s.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Vehicle", "ተሽከርካሪ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.vehicle, onChange: (e) => setForm({
          ...form,
          vehicle: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("None", "የለም") }),
          ["Truck-01", "Van-02", "Van-03"].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: v, children: v }, v))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Status", "ሁኔታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.status, onChange: (e) => setForm({
          ...form,
          status: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: ["Quotation", "Confirmed", "Packing", "Delivered"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: t(s, s === "Quotation" ? "ዋጋ ጥያቄ" : s === "Confirmed" ? "ተረጋግጧል" : s === "Packing" ? "እየተሸገገ" : "ተላልፏል") }, s)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Packing list", "የማሸጊያ ዝርዝር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: itemInput, onChange: (e) => setItemInput(e.target.value), onKeyDown: (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addItem();
          }
        }, placeholder: t("e.g. Doro Wat x 100", "ለምሳሌ፣ ዶሮ ወጥ x 100"), className: "flex-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: addItem, className: "h-9 px-3 rounded-lg bg-ember/10 text-ember text-sm hover:bg-ember/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) })
      ] }),
      form.items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mt-2", children: form.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 h-6 rounded-full text-xs bg-surface-2", children: [
        item,
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setForm((prev) => ({
          ...prev,
          items: prev.items.filter((_, j) => j !== i)
        })), className: "hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-2.5" }) })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Notes", "ማስታወሻዎች") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: form.notes, onChange: (e) => setForm({
        ...form,
        notes: e.target.value
      }), rows: 2, className: "w-full mt-1 px-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, disabled: !canSave, className: `flex-1 h-10 rounded-lg text-sm font-semibold ${canSave ? "bg-ember text-ember-foreground" : "bg-surface-2 text-muted-foreground cursor-not-allowed"}`, children: t("Save", "አስቀምጥ") })
    ] })
  ] }) });
}
export {
  Catering as component
};
