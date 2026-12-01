import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { e as useSearch, L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DateRangePicker } from "./date-range-picker-q2Gia-_z.mjs";
import { u as useAuth, c as useStore, d as useModuleRecords, E as EMPTY_MODULE_RECORDS, ae as useT, ag as loadSystemSettings, af as defaultDateRangeValue, P as PageHeader, aj as RealtimeBadge, O as Card, Q as Chip, ak as formatDateTime$1, dk as USER_ROLES, V as showError, W as showSuccess, N as Stat, dl as isStoreAssignmentRole, cN as STOCK_LOCATIONS, dm as locationsFromAuthInput, dn as validateAssignedInventoryLocations } from "./router-Dl6hUJaj.mjs";
import { n as normalizeStaffTab, d as defaultStaffFilters, S as STAFF_SHIFTS_MODULE_KEY, l as loadShiftTemplates, a as STAFF_AUDIT_MODULE_KEY, b as buildStaffDirectory, c as computeStaffSummary, f as filterStaffMembers, e as loadStaffAudit, g as STAFF_TABS, h as hasAssignedShift, i as formatShiftRange, j as attendanceStatusTone, k as accountStatusTone, P as PERMISSION_ACTIONS, m as PERMISSION_MODULES, o as defaultStaffSchedule, p as loadJobTitles, q as exportStaffCsv, r as STAFF_ATTENDANCE_STATUSES, s as accountLabel, t as resolveOperationalAttendanceStatus, C as CENTRAL_STORE_ASSIGNMENT_OPTIONS, u as newStaffAuditEntry, v as STAFF_AUDIT_MAX_ENTRIES, W as WEEKDAY_KEYS, w as validateStoreRoleAssignment } from "./staff-management-Ccr9ifcJ.mjs";
import { a as activeBranchNames, l as loadCachedBranches } from "./branches-DZjMfi2v.mjs";
import { b as buildPaginationSteps, d as downloadTextFile } from "./menu-shared-Crh5DupG.mjs";
import "../_libs/sonner.mjs";
import { a5 as Bell, k as Plus, aA as Ellipsis, bc as KeyRound, y as CalendarDays, D as Download, bd as Shield, o as Search, aB as SlidersHorizontal, X, t as Pencil, be as UserRound, aR as ShieldOff, J as ChevronLeft, G as ChevronRight } from "../_libs/lucide-react.mjs";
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
const QUICK_FILTERS = [
  { id: "all", labelEn: "All", labelAm: "ሁሉም" },
  { id: "working", labelEn: "Working", labelAm: "በስራ ላይ" },
  { id: "scheduled_today", labelEn: "Scheduled Today", labelAm: "ዛሬ የታቀዱ" },
  { id: "late_absent", labelEn: "Late / Absent", labelAm: "ዘግይተው / አልመጡም" },
  { id: "off_today", labelEn: "Off Today", labelAm: "ዛሬ አይሰሩም" }
];
function StaffFiltersPanel({
  filters,
  onChange,
  branches,
  jobTitles,
  shifts,
  stations,
  expanded,
  onToggleExpanded
}) {
  const t = useT();
  function set(key, value) {
    onChange({ ...filters, [key]: value });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-20 -mx-1 px-1 pb-3 bg-background/95 backdrop-blur-sm border-b border-border mb-4 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: filters.search,
            onChange: (e) => set("search", e.target.value),
            placeholder: t("Search staff by name, role, or station", "በስም፣ ሚና ወይም ጣቢያ ፈልግ"),
            className: "w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onToggleExpanded,
          className: "h-10 px-3 rounded-lg border border-border bg-card text-sm inline-flex items-center gap-2 hover:bg-surface-2 shrink-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "size-4" }),
            expanded ? t("Hide filters", "ማጣሪያዎችን ደብቅ") : t("More filters", "ተጨማሪ ማጣሪያ")
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: QUICK_FILTERS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => set("quick", item.id),
        className: `h-8 px-3 rounded-full text-xs font-medium border transition-colors ${filters.quick === item.id ? "bg-ember text-ember-foreground border-ember" : "border-border bg-card text-muted-foreground hover:bg-surface-2"}`,
        children: t(item.labelEn, item.labelAm)
      },
      item.id
    )) }),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-3 grid grid-cols-2 md:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSelect, { label: t("Branch", "ቅርንጫፍ"), value: filters.branch, options: branches, onChange: (v) => set("branch", v) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSelect, { label: t("Station", "ጣቢያ"), value: filters.station, options: stations, onChange: (v) => set("station", v) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSelect, { label: t("Job role", "የስራ መደብ"), value: filters.jobTitle, options: jobTitles, onChange: (v) => set("jobTitle", v) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSelect, { label: t("Shift", "ሽፍት"), value: filters.shift, options: shifts, onChange: (v) => set("shift", v) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect,
        {
          label: t("Attendance", "ተገኝነት"),
          value: filters.attendance,
          options: ["All", ...STAFF_ATTENDANCE_STATUSES],
          onChange: (v) => set("attendance", v)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect,
        {
          label: t("Account", "መለያ"),
          value: filters.account,
          options: ["All", "Active", "Disabled", "Pending Activation", "No Account"],
          onChange: (v) => set("account", v)
        }
      )
    ] })
  ] });
}
function FilterSelect({
  label,
  value,
  options,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] uppercase tracking-wide text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "select",
      {
        value,
        onChange: (e) => onChange(e.target.value),
        className: "w-full mt-1 h-9 px-2 rounded-lg border border-border bg-card text-xs focus:outline-none",
        children: options.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option, children: option }, option))
      }
    )
  ] });
}
function StaffMemberDrawer({
  member,
  authMode,
  canManage,
  canManageAccounts,
  showAudit,
  auditEntries = [],
  onClose,
  onSaveSchedule,
  onClockToggle,
  onEditStaff,
  onManageSchedule,
  onManageAccess,
  onViewFullProfile,
  onEditAccount,
  onDisableAccount
}) {
  const t = useT();
  const prefs = loadSystemSettings().calendar;
  const shiftLabel = hasShift(member) ? formatShiftRange(member.startTime, member.endTime, prefs) : t("No shift today", "ዛሬ ሽፍት የለም");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-40 bg-foreground/30 backdrop-blur-[1px]", onClick: onClose, "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-card border-l border-border shadow-xl flex flex-col animate-in slide-in-from-right duration-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 p-4 border-b border-border shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-full bg-gradient-to-br from-ember to-teff grid place-items-center text-ember-foreground font-semibold shrink-0", children: member.avatar }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold truncate", children: member.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground truncate", children: [
              member.jobTitle,
              member.station && member.station !== "—" ? ` · ${member.station}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 mt-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: attendanceStatusTone(member.attendanceStatus), children: member.attendanceStatus }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: member.employmentStatus })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "size-9 grid place-items-center rounded-lg hover:bg-surface-2 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerSection, { title: t("Today’s Shift", "የዛሬ ሽፍት"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Shift", "ሽፍት"), value: member.shift || t("Unassigned", "አልተመደበም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Hours", "ሰዓት"), value: shiftLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Field,
            {
              label: t("Clock-in", "ግባት"),
              value: member.lastClockIn ? formatDateTime$1(member.lastClockIn, prefs) : "—"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Field,
            {
              label: t("Clock-out", "ውጣት"),
              value: member.lastClockOut ? formatDateTime$1(member.lastClockOut, prefs) : "—"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Attendance", "ተገኝነት"), value: member.attendanceStatus }),
          canManage && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onClockToggle(member),
              className: `mt-2 h-9 px-4 rounded-lg text-sm font-medium border ${member.status === "On shift" ? "border-destructive/40 text-destructive hover:bg-destructive/5" : "border-teff/40 text-teff hover:bg-teff/5"}`,
              children: member.status === "On shift" ? t("Clock out", "ውጣ") : t("Clock in", "ግባ")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerSection, { title: t("Employment", "ቅጥር"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Employee ID", "የሰራተኛ መለያ"), value: member.employeeId }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Job title", "የስራ መደብ"), value: member.jobTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Branch", "ቅርንጫፍ"), value: member.branch }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Station", "ጣቢያ"), value: member.station }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Department", "ክፍል"), value: member.department }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Phone", "ስልክ"), value: member.phone || t("Not set", "አልተመዘገበም") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerSection, { title: t("System Access", "የስርዓት መዳረሻ"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Login account", "የመግቢያ መለያ"), value: accountLabel(member) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("System role", "የስርዓት ሚና"), value: member.hasLoginAccount ? member.role : t("None", "የለም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Field,
            {
              label: t("Permissions", "ፈቃዶች"),
              value: member.hasLoginAccount ? t("Based on system role", "በስርዓት ሚና ላይ የተመሰረተ") : t("No system access", "የስርዓት መዳረሻ የለም")
            }
          ),
          member.hasLoginAccount && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: accountStatusTone(member.accountStatus), children: member.accountStatus }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: authMode === "backend" ? t("Email login", "በኢሜይል") : t("Password / PIN", "በይለፍ ቃል / PIN") })
          ] })
        ] }),
        canManage && /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerSection, { title: t("Actions", "እርምጃዎች"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          onEditStaff && /* @__PURE__ */ jsxRuntimeExports.jsx(ActionButton, { icon: Pencil, label: t("Edit Staff", "ሰራተኛ አስተካክል"), onClick: onEditStaff }),
          onViewFullProfile && /* @__PURE__ */ jsxRuntimeExports.jsx(ActionButton, { icon: UserRound, label: t("Full Profile", "ሙሉ መገለጫ"), onClick: onViewFullProfile }),
          onManageSchedule && /* @__PURE__ */ jsxRuntimeExports.jsx(ActionButton, { icon: CalendarDays, label: t("Manage Schedule", "መርሐ ግብር"), onClick: onManageSchedule }),
          onManageAccess && /* @__PURE__ */ jsxRuntimeExports.jsx(ActionButton, { icon: KeyRound, label: t("Manage Access", "መዳረሻ"), onClick: onManageAccess }),
          canManageAccounts && onEditAccount && member.hasLoginAccount && /* @__PURE__ */ jsxRuntimeExports.jsx(ActionButton, { icon: Shield, label: t("Edit Account", "መለያ አስተካክል"), onClick: onEditAccount }),
          canManageAccounts && onDisableAccount && member.hasLoginAccount && /* @__PURE__ */ jsxRuntimeExports.jsx(ActionButton, { icon: ShieldOff, label: t("Disable Account", "መለያ አሰናክል"), onClick: onDisableAccount, danger: true })
        ] }) }),
        showAudit && /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerSection, { title: t("Recent activity", "የቅርብ እንቅስቃሴ"), children: auditEntries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("No recent activity.", "የቅርብ እንቅስቃሴ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: auditEntries.slice(0, 8).map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "rounded-lg border border-border px-3 py-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: entry.action }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground mt-0.5", children: [
            formatDateTime$1(entry.atIso, prefs),
            " · ",
            entry.performedBy
          ] })
        ] }, entry.id)) }) })
      ] }),
      canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-t border-border shrink-0 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Close", "ዝጋ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onSaveSchedule(member), className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Done", "ጨርስ") })
      ] })
    ] })
  ] });
}
function hasShift(member) {
  return Boolean(member.shift?.trim()) && member.startTime && member.endTime;
}
function DrawerSection({ title, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 rounded-xl border border-border bg-surface-2/40 p-3", children })
  ] });
}
function Field({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-right", children: value })
  ] });
}
function ActionButton({
  icon: Icon,
  label,
  onClick,
  danger
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      className: `h-10 px-3 rounded-lg text-xs border inline-flex items-center justify-center gap-1.5 ${danger ? "border-destructive/30 text-destructive hover:bg-destructive/5" : "border-border hover:bg-card"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-3.5" }),
        label
      ]
    }
  );
}
function readInitialStaffTab() {
  if (typeof window === "undefined") return "overview";
  const params = new URLSearchParams(window.location.search);
  return normalizeStaffTab(params.get("tab"));
}
function staffInitials(name, fallback = "??") {
  return name.split(/\s+/).map((part) => part[0] ?? "").join("").slice(0, 2).toUpperCase() || fallback;
}
const ASSIGNABLE_ROLES = /* @__PURE__ */ new Set([
  "Storekeeper",
  "Inventory Staff",
  "Procurement Officer",
  "Bartender",
  "Bar Staff",
  "Kitchen Staff",
  "Chef",
  "Butcher House Staff",
  "Butcher Staff",
  "Coffee House Staff"
]);
function StaffUserModal({ branch, authMode, user, onClose, onSave }) {
  const t = useT();
  const branchOptions = reactExports.useMemo(() => {
    const configured = activeBranchNames(loadCachedBranches());
    const current = (user?.branch ?? branch).trim();
    if (current && !configured.includes(current)) return [...configured, current].sort((a, b) => a.localeCompare(b));
    return configured;
  }, [branch, user?.branch]);
  const [form, setForm] = reactExports.useState({
    email: user?.email ?? "",
    name: user?.name ?? "",
    role: user?.role ?? "Waiter",
    branch: user?.branch ?? branch,
    staffSalesAll: user?.role === "Administrator" || Boolean(user?.role?.toLowerCase().includes("manager")),
    assignedStore: user?.assignedStore,
    assignedInventoryLocations: user?.assignedInventoryLocations,
    password: authMode === "backend" && user ? "" : user?.password ?? ""
  });
  const [error, setError] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  function toggleLocation(location) {
    const current = new Set(form.assignedInventoryLocations ?? []);
    if (current.has(location)) current.delete(location);
    else current.add(location);
    const next = [...current];
    const central = next.find((loc) => loc === "Store 1" || loc === "Store 2");
    setForm({
      ...form,
      assignedInventoryLocations: next.length ? next : void 0,
      assignedStore: isStoreAssignmentRole(form.role) ? central ?? form.assignedStore : form.assignedStore
    });
  }
  async function submit(e) {
    e.preventDefault();
    setError("");
    const assignedStore = isStoreAssignmentRole(form.role) ? form.assignedStore ?? "Store 1" : form.assignedStore;
    const assignedInventoryLocations = locationsFromAuthInput({
      role: form.role,
      assignedStore,
      assignedInventoryLocations: form.assignedInventoryLocations
    });
    const payload = {
      ...form,
      staffSalesAll: form.role === "Administrator" || form.role.toLowerCase().includes("manager"),
      assignedStore,
      assignedInventoryLocations: assignedInventoryLocations.length ? assignedInventoryLocations : void 0
    };
    const storeAssignmentError = validateStoreRoleAssignment(payload.role, payload.assignedStore);
    if (storeAssignmentError) {
      setError(storeAssignmentError);
      return;
    }
    const locationAssignmentError = validateAssignedInventoryLocations(
      payload.role,
      payload.assignedInventoryLocations
    );
    if (locationAssignmentError) {
      setError(locationAssignmentError);
      return;
    }
    setSaving(true);
    try {
      const err = await onSave(payload);
      if (err) setError(err);
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-5 sm:!p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: user ? t("Edit login account", "መለያ አስተካክል") : t("Create login account", "መለያ ይፍጠሩ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "size-9 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Full name", "ሙሉ ስም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: form.name,
            onChange: (e) => setForm({ ...form, name: e.target.value }),
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40",
            autoFocus: true
          }
        )
      ] }),
      authMode === "backend" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Login email", "የመግቢያ ኢሜይል") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "email",
            value: form.email ?? "",
            onChange: (e) => setForm({ ...form, email: e.target.value }),
            placeholder: user ? t("Existing Auth email", "ያለው የማረጋገጫ ኢሜይል") : t("Auto-generated if blank", "ባዶ ከሆነ በራስ ይፈጠራል"),
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("System role", "የስርዓት ሚና") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: form.role,
              onChange: (e) => {
                const role = e.target.value;
                if (isStoreAssignmentRole(role)) {
                  const assignedStore = form.assignedStore ?? "Store 1";
                  setForm({
                    ...form,
                    role,
                    assignedStore,
                    assignedInventoryLocations: [assignedStore]
                  });
                  return;
                }
                setForm({
                  ...form,
                  role,
                  assignedStore: void 0,
                  assignedInventoryLocations: ASSIGNABLE_ROLES.has(role) ? form.assignedInventoryLocations : void 0
                });
              },
              className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
              children: USER_ROLES.map((role) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: role, children: role }, role))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Branch", "ቅርንጫፍ") }),
          branchOptions.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: form.branch,
              onChange: (e) => setForm({ ...form, branch: e.target.value }),
              className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40",
              children: branchOptions.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: form.branch,
              onChange: (e) => setForm({ ...form, branch: e.target.value }),
              className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
            }
          )
        ] })
      ] }),
      isStoreAssignmentRole(form.role) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Primary assigned store", "ዋና የተመደበ ስቶር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: form.assignedStore ?? "Store 1",
            onChange: (e) => {
              const assignedStore = e.target.value;
              setForm({
                ...form,
                assignedStore,
                assignedInventoryLocations: [assignedStore]
              });
            },
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
            children: CENTRAL_STORE_ASSIGNMENT_OPTIONS.map((store) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: store, children: store }, store))
          }
        )
      ] }),
      ASSIGNABLE_ROLES.has(form.role) && !isStoreAssignmentRole(form.role) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Assigned inventory locations", "የተመደቡ የክምችት ቦታዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-1 gap-2", children: STOCK_LOCATIONS.map((location) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: (form.assignedInventoryLocations ?? []).includes(location),
              onChange: () => toggleLocation(location)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: location === "Butcher" ? "Butcher House" : location })
        ] }, location)) })
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: authMode === "backend" ? t("Login password", "የመግቢያ በይለፍ ቃል") : t("Password", "በይለፍ ቃል") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "password",
            value: form.password,
            onChange: (e) => setForm({ ...form, password: e.target.value }),
            placeholder: authMode === "backend" && user ? t("Leave blank to keep current password", "አሁን ያለውን በይለፍ ቃል ለመጠበቅ ባዶ ይተው") : t("Unique login password", "ልዩ የመግቢያ በይለፍ ቃል"),
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, disabled: saving, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: saving, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: saving ? t("Saving", "እየተቀመጠ") : user ? t("Save changes", "ለውጦችን አስቀምጥ") : t("Create", "ፍጠር") })
      ] })
    ] })
  ] }) });
}
const PAGE_SIZE = 12;
const SHIFTS = ["Morning", "Evening", "All day"];
function useStaffPermissions(role) {
  const canManage = role === "Administrator" || role === "Branch Manager" || role === "Department Manager" || role === "Supervisor";
  const canManageAccounts = role === "Administrator" || role === "Branch Manager";
  const canManageRoles = role === "Administrator";
  return { canManage, canManageAccounts, canManageRoles };
}
function StaffShell(props) {
  const t = useT();
  const prefs = loadSystemSettings().calendar;
  const permissions = useStaffPermissions(props.currentUserRole);
  const [tab, setTab] = reactExports.useState(() => normalizeStaffTab(props.initialTab ?? readInitialStaffTab()));
  const [dateRange, setDateRange] = reactExports.useState(defaultDateRangeValue);
  const [filters, setFilters] = reactExports.useState(() => defaultStaffFilters());
  const [filtersExpanded, setFiltersExpanded] = reactExports.useState(false);
  const [page, setPage] = reactExports.useState(1);
  const [selected, setSelected] = reactExports.useState(null);
  const [showMoreActions, setShowMoreActions] = reactExports.useState(false);
  const [showAddAccount, setShowAddAccount] = reactExports.useState(false);
  const [editingAccount, setEditingAccount] = reactExports.useState(null);
  const [showAddStaff, setShowAddStaff] = reactExports.useState(false);
  const [scheduleSection, setScheduleSection] = reactExports.useState("assignments");
  const [accessSection, setAccessSection] = reactExports.useState("accounts");
  const [removingId, setRemovingId] = reactExports.useState(null);
  const { records: savedShiftTemplates, setRecords: setShiftTemplates } = useModuleRecords(
    STAFF_SHIFTS_MODULE_KEY,
    EMPTY_MODULE_RECORDS
  );
  const shiftTemplates = savedShiftTemplates.length > 0 ? savedShiftTemplates : loadShiftTemplates();
  const { records: auditRecords, setRecords: setAuditRecords } = useModuleRecords(
    STAFF_AUDIT_MODULE_KEY,
    EMPTY_MODULE_RECORDS
  );
  const recordStaffAudit = (entry) => setAuditRecords((prev) => [newStaffAuditEntry(entry), ...prev].slice(0, STAFF_AUDIT_MAX_ENTRIES));
  const [editingShift, setEditingShift] = reactExports.useState(null);
  const staff = reactExports.useMemo(
    () => buildStaffDirectory(props.users, props.scheduleMetadata, props.staffOnly),
    [props.users, props.scheduleMetadata, props.staffOnly]
  );
  const summary = reactExports.useMemo(() => computeStaffSummary(staff), [staff]);
  const filtered = reactExports.useMemo(() => filterStaffMembers(staff, filters), [staff, filters]);
  const auditLog = reactExports.useMemo(() => {
    const synced = new Set(auditRecords.map((row) => row.id));
    return [...auditRecords, ...loadStaffAudit().filter((row) => !synced.has(row.id))].sort(
      (a, b) => b.atIso.localeCompare(a.atIso)
    );
  }, [auditRecords]);
  const branches = reactExports.useMemo(() => ["All", ...new Set(staff.map((row) => row.branch))], [staff]);
  const stations = reactExports.useMemo(() => ["All", ...new Set(staff.map((row) => row.station).filter(Boolean))], [staff]);
  const jobTitles = reactExports.useMemo(() => ["All", ...new Set(staff.map((row) => row.jobTitle))], [staff]);
  const shifts = reactExports.useMemo(() => ["All", ...SHIFTS], []);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = reactExports.useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);
  const pageSteps = reactExports.useMemo(() => buildPaginationSteps(currentPage, totalPages), [currentPage, totalPages]);
  const overviewRows = reactExports.useMemo(() => {
    const priority = (status) => {
      if (status === "Late" || status === "Absent") return 0;
      if (status === "Working" || status === "On Break") return 1;
      if (status === "Shift Completed") return 2;
      return 3;
    };
    return [...staff].sort((a, b) => priority(a.attendanceStatus) - priority(b.attendanceStatus) || a.name.localeCompare(b.name)).slice(0, 8);
  }, [staff]);
  reactExports.useEffect(() => setPage(1), [filters, tab]);
  reactExports.useEffect(() => setPage((p) => Math.min(Math.max(1, p), totalPages)), [totalPages]);
  reactExports.useEffect(() => {
    if (props.initialTab) setTab(normalizeStaffTab(props.initialTab));
  }, [props.initialTab]);
  reactExports.useEffect(() => {
    if (!selected) return;
    const fresh = staff.find((row) => row.id === selected.id);
    if (fresh) setSelected(fresh);
  }, [staff]);
  function upsertSchedule(record) {
    const next = props.scheduleMetadata.some((row) => row.id === record.id) ? props.scheduleMetadata.map((row) => row.id === record.id ? record : row) : [...props.scheduleMetadata, record];
    props.onSaveScheduleMetadata(next);
  }
  function syncUserAssignedStore(user, input) {
    const locations = input.assignedInventoryLocations ?? (input.assignedStore ? [input.assignedStore] : []);
    if (!locations.length) return;
    const existing = props.scheduleMetadata.find((row) => row.id === user.id);
    upsertSchedule({
      ...existing ?? defaultStaffSchedule(user),
      id: user.id,
      inventoryLocation: locations.map((loc) => loc === "Butcher" ? "Butcher House" : loc).join(", ")
    });
  }
  function clockToggle(member) {
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const onShift = member.status !== "On shift";
    const nextRecord = {
      id: member.id,
      phone: member.phone,
      shift: member.shift,
      startTime: member.startTime,
      endTime: member.endTime,
      daysWorked: onShift ? member.daysWorked : member.daysWorked + 1,
      status: onShift ? "On shift" : "Off",
      jobTitle: member.jobTitle,
      department: member.department,
      station: member.station,
      inventoryLocation: member.inventoryLocation,
      employeeId: member.employeeId,
      username: member.username,
      employmentStatus: member.employmentStatus,
      accountStatus: member.accountStatus,
      workingDays: member.workingDays,
      lastClockIn: onShift ? nowIso : member.lastClockIn,
      lastClockOut: onShift ? member.lastClockOut : nowIso
    };
    upsertSchedule(nextRecord);
    recordStaffAudit({
      action: onShift ? "Clock-In" : "Clock-Out",
      staffId: member.id,
      staffName: member.name,
      performedBy: props.currentUserName,
      performedByRole: props.currentUserRole,
      branch: member.branch,
      newValue: onShift ? "On shift" : "Off"
    });
    showSuccess(onShift ? t("Clocked in.", "ተገብቷል።") : t("Clocked out.", "ወጥቷል።"));
    if (selected?.id === member.id) {
      const nextView = {
        ...member,
        status: nextRecord.status,
        daysWorked: nextRecord.daysWorked,
        lastClockIn: nextRecord.lastClockIn,
        lastClockOut: nextRecord.lastClockOut,
        scheduledToday: member.scheduledToday,
        attendanceStatus: "Working"
      };
      nextView.attendanceStatus = resolveOperationalAttendanceStatus(nextView);
      setSelected(nextView);
    }
  }
  function applyOverviewFilter(quick, targetTab = "staff") {
    setFilters((current) => ({ ...current, quick }));
    setTab(targetTab);
  }
  function handleExport() {
    const csv = exportStaffCsv(filtered);
    downloadTextFile(`staff-directory-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`, csv, "text/csv");
    showSuccess(t("Staff directory exported.", "የሰራተኞች ዝርዝር ተላከ።"));
    setShowMoreActions(false);
  }
  async function handleDisableAccount(id) {
    setRemovingId(id);
    try {
      const result = await props.removeUser(id);
      if (!result.ok) showError(result.error);
      else {
        showSuccess(t("Account access revoked (deactivated). Historical records preserved.", "የመለያ መዳረሻ ተሰርዟል። ታሪካዊ መዝገቦች ተጠብቀዋል።"));
        recordStaffAudit({
          action: "Account Disabled",
          staffId: id,
          staffName: staff.find((row) => row.id === id)?.name ?? id,
          performedBy: props.currentUserName,
          performedByRole: props.currentUserRole,
          branch: props.branch
        });
        if (selected?.id === id) setSelected(null);
      }
    } finally {
      setRemovingId(null);
    }
  }
  const selectedAudit = reactExports.useMemo(
    () => selected ? auditLog.filter((entry) => entry.staffId === selected.id) : [],
    [auditLog, selected]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t("Staff Management", "የሰራተኞች አስተዳደር"),
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DateRangePicker, { value: dateRange, onChange: setDateRange, preferences: prefs, compact: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: props.realtimeStatus, lastSyncAt: props.lastSyncAt }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/notifications", className: "size-10 grid place-items-center rounded-lg border border-border bg-card hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "size-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-10 px-3 rounded-lg border border-border bg-card text-sm inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-7 rounded-full bg-gradient-to-br from-ember to-teff grid place-items-center text-ember-foreground text-[10px] font-semibold", children: staffInitials(props.currentUserName) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline max-w-[120px] truncate", children: props.currentUserName })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xl", children: t(
        "Who works here, who is working now, and who is scheduled today.",
        "ማን ይሰራል፣ አሁን ማን በስራ ላይ ነው፣ ዛሬ ማን ታቅዷል።"
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 relative", children: [
        permissions.canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setShowAddStaff(true),
            className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
              " ",
              t("Add Staff", "ሰራተኛ ጨምር")
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setShowMoreActions((open) => !open),
            className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "size-4" }),
              t("More", "ተጨማሪ")
            ]
          }
        ),
        showMoreActions && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-30", onClick: () => setShowMoreActions(false), "aria-hidden": "true" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-0 top-11 z-40 w-56 rounded-xl border border-border bg-card shadow-lg py-1 text-sm", children: [
            permissions.canManageAccounts && /* @__PURE__ */ jsxRuntimeExports.jsx(
              MoreAction,
              {
                icon: KeyRound,
                label: t("Create login account", "መለያ ፍጠር"),
                onClick: () => {
                  setShowAddAccount(true);
                  setTab("access");
                  setAccessSection("accounts");
                  setShowMoreActions(false);
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MoreAction,
              {
                icon: CalendarDays,
                label: t("Build schedule", "መርሐ ግብር"),
                onClick: () => {
                  setTab("schedule");
                  setScheduleSection("assignments");
                  setShowMoreActions(false);
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(MoreAction, { icon: Download, label: t("Export staff", "ሰራተኞችን ላክ"), onClick: handleExport }),
            permissions.canManageRoles && /* @__PURE__ */ jsxRuntimeExports.jsx(
              MoreAction,
              {
                icon: Shield,
                label: t("Manage roles", "ሚናዎችን አስተዳድር"),
                onClick: () => {
                  setTab("access");
                  setAccessSection("roles");
                  setShowMoreActions(false);
                }
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 overflow-x-auto pb-2 mb-4 border-b border-border scrollbar-thin", children: STAFF_TABS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setTab(item.id),
        className: `shrink-0 h-9 px-3 rounded-lg text-sm font-medium transition-colors ${tab === item.id ? "bg-ember text-ember-foreground" : "text-muted-foreground hover:bg-surface-2"}`,
        children: t(item.labelEn, item.labelAm)
      },
      item.id
    )) }),
    (tab === "overview" || tab === "staff" || tab === "attendance") && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StaffFiltersPanel,
      {
        filters,
        onChange: setFilters,
        branches,
        jobTitles,
        shifts,
        stations,
        expanded: filtersExpanded,
        onToggleExpanded: () => setFiltersExpanded((v) => !v)
      }
    ),
    tab === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewCard, { label: t("Total Staff", "ጠቅላላ ሰራተኞች"), value: `${summary.total}`, onClick: () => applyOverviewFilter("all") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewCard, { label: t("Scheduled Today", "ዛሬ የታቀዱ"), value: `${summary.scheduledToday}`, tone: "gold", onClick: () => applyOverviewFilter("scheduled_today") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewCard, { label: t("Working Now", "አሁን በስራ ላይ"), value: `${summary.workingNow}`, tone: "teff", onClick: () => applyOverviewFilter("working") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewCard, { label: t("Late / Absent", "ዘግይተው / አልመጡም"), value: `${summary.lateAbsent}`, onClick: () => applyOverviewFilter("late_absent") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewCard, { label: t("No Login Account", "መለያ የሌላቸው"), value: `${summary.noLogin}`, onClick: () => applyOverviewFilter("no_login") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: t("Completed shifts", "የተጠናቀቁ ሽፍቶች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold mt-1", children: summary.completedShifts })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Today", "ዛሬ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: t("Unassigned staff", "ሽፍት ያልተመደቡ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold mt-1", children: summary.unassigned })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => applyOverviewFilter("unassigned_shift"), className: "text-xs text-ember hover:underline", children: t("View", "እይ") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold", children: t("Today’s floor", "የዛሬ ወለል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTab("staff"), className: "text-xs text-ember hover:underline", children: t("Open staff directory", "የሰራተኞች ዝርዝር ክፈት") })
        ] }),
        overviewRows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { message: t("No staff records yet.", "እስካሁን የሰራተኛ መዝገብ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: overviewRows.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setSelected(member),
            className: "w-full flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5 text-left hover:bg-surface-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: member.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
                  member.jobTitle,
                  " · ",
                  member.station || member.branch,
                  " ·",
                  " ",
                  hasAssignedShift(member) ? formatShiftRange(member.startTime, member.endTime, prefs) : t("No shift today", "ዛሬ ሽፍት የለም")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: attendanceStatusTone(member.attendanceStatus), children: member.attendanceStatus })
            ]
          },
          member.id
        )) })
      ] })
    ] }),
    tab === "staff" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StaffDirectoryTable,
      {
        rows: pageRows,
        prefs,
        canManage: permissions.canManage,
        onOpen: (row) => setSelected(row),
        onClock: clockToggle,
        pagination: {
          currentPage,
          totalPages,
          pageSteps,
          start: filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1,
          end: Math.min(currentPage * PAGE_SIZE, filtered.length),
          total: filtered.length,
          onPage: setPage
        }
      }
    ),
    tab === "schedule" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 rounded-lg border border-border p-0.5 bg-card w-fit", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTab, { active: scheduleSection === "assignments", onClick: () => setScheduleSection("assignments"), children: t("Staff assignments", "የሰራተኛ ምደባ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTab, { active: scheduleSection === "templates", onClick: () => setScheduleSection("templates"), children: t("Shift templates", "የሽፍት አብነቶች") })
      ] }),
      scheduleSection === "assignments" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-4", children: SHIFTS.map((shift) => {
        const members = staff.filter((member) => member.shift === shift);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold mb-3", children: t(`${shift} shift`, shift) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            members.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setSelected(member),
                className: "w-full flex items-center justify-between p-2 rounded-lg bg-surface-2 hover:bg-surface-2/80 text-left",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 rounded-full bg-gradient-to-br from-ember to-teff grid place-items-center text-ember-foreground text-xs font-semibold shrink-0", children: member.avatar || staffInitials(member.name) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium truncate", children: member.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
                        formatShiftRange(member.startTime, member.endTime, prefs),
                        " · ",
                        member.station
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: attendanceStatusTone(member.attendanceStatus), children: member.attendanceStatus })
                ]
              },
              member.id
            )),
            members.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground py-4 text-center", children: t("No staff assigned", "ሰራተኛ አልተመደበም") })
          ] })
        ] }, shift);
      }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-4", children: shiftTemplates.map((shift) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold", children: shift.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              shift.code,
              " · ",
              shift.department
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: shift.active ? "teff" : "muted", children: shift.active ? t("Active", "ንቁ") : t("Inactive", "እንቅስቃሴ የለውም") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold mt-3", children: formatShiftRange(shift.startTime, shift.endTime, prefs) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-xs text-muted-foreground mt-2 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            t("Break", "እረፍት"),
            ": ",
            shift.breakMinutes,
            " ",
            t("min", "ደቂቃ")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            t("Late tolerance", "ዘግይቶ መምጣት"),
            ": ",
            shift.lateToleranceMinutes,
            " ",
            t("min", "ደቂቃ")
          ] })
        ] }),
        permissions.canManage && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setEditingShift(shift), className: "mt-3 h-8 px-3 rounded-lg text-xs border border-border hover:bg-surface-2", children: t("Edit shift", "ሽፍት አስተካክል") })
      ] }, shift.id)) })
    ] }),
    tab === "attendance" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto hidden md:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[880px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Staff", "ሰራተኛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Scheduled", "ታቅዷል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Clock-in", "ግባት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Clock-out", "ውጣት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Status", "ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pageRows.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-surface-2/60 cursor-pointer", onClick: () => setSelected(member), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: member.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: hasAssignedShift(member) ? formatShiftRange(member.startTime, member.endTime, prefs) : t("No shift today", "ዛሬ ሽፍት የለም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: member.lastClockIn ? formatDateTime$1(member.lastClockIn, prefs) : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: member.lastClockOut ? formatDateTime$1(member.lastClockOut, prefs) : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: attendanceStatusTone(member.attendanceStatus), children: member.attendanceStatus }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", onClick: (e) => e.stopPropagation(), children: permissions.canManage && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => clockToggle(member), className: "h-8 px-3 rounded-lg text-xs border border-border hover:bg-surface-2", children: member.status === "On shift" ? t("Clock out", "ውጣ") : t("Clock in", "ግባ") }) })
        ] }, member.id)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden divide-y divide-border", children: pageRows.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setSelected(member), className: "w-full text-left p-4 space-y-2 hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: member.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: member.jobTitle })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: attendanceStatusTone(member.attendanceStatus), children: member.attendanceStatus })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: hasAssignedShift(member) ? formatShiftRange(member.startTime, member.endTime, prefs) : t("No shift today", "ዛሬ ሽፍት የለም") })
      ] }, member.id)) }),
      pageRows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { message: t("No attendance rows for this filter.", "ለዚህ ማጣሪያ የተገኝነት የለም።") })
    ] }),
    tab === "access" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 rounded-lg border border-border p-0.5 bg-card w-fit", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTab, { active: accessSection === "accounts", onClick: () => setAccessSection("accounts"), children: t("System accounts", "የስርዓት መለያዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTab, { active: accessSection === "roles", onClick: () => setAccessSection("roles"), children: t("Roles & permissions", "ሚናዎች እና ፈቃዶች") })
      ] }),
      accessSection === "accounts" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[820px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("User", "ተጠቃሚ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("System role", "ሚና") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Branch", "ቅርንጫፍ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Account status", "ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: props.authMode === "backend" ? t("Email", "ኢሜይል") : t("Sign-in", "መግቢያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: t("Actions", "እርምጃ") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: props.users.map((u) => {
            const view = staff.find((row) => row.id === u.id);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 rounded-full bg-gradient-to-br from-ember to-teff grid place-items-center text-ember-foreground text-[10px] font-semibold", children: u.avatar }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: u.name }),
                  u.id === props.currentUserId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: t("You", "እርስዎ") })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: u.role === "Branch Manager" ? "ember" : "muted", children: u.role }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: u.branch }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: accountStatusTone(view?.accountStatus ?? "Active"), children: view?.accountStatus ?? "Active" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: props.authMode === "backend" ? u.email ?? t("No email", "ኢሜይል የለም") : "••••••" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                permissions.canManageAccounts && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setEditingAccount(u), className: "h-8 px-3 rounded-lg text-xs border border-border hover:bg-surface-2", children: t("Edit", "አስተካክል") }),
                permissions.canManageAccounts && u.id !== props.currentUserId && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleDisableAccount(u.id),
                    disabled: removingId === u.id,
                    className: "h-8 px-3 rounded-lg text-xs border border-destructive/30 text-destructive hover:bg-destructive/5",
                    children: removingId === u.id ? t("Disabling", "እየተሰናከለ") : t("Disable", "አሰናክል")
                  }
                )
              ] }) })
            ] }, u.id);
          }) })
        ] }) }),
        props.users.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { message: t("No system accounts yet.", "እስካሁን የስርዓት መለያ የለም።") })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold mb-2", children: t("System roles", "የስርዓት ሚናዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: USER_ROLES.map((role) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: role.includes("Manager") || role === "Administrator" ? "ember" : "muted", children: role }, role)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[900px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 uppercase text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 sticky left-0 bg-surface-2", children: t("Module", "ሞዱል") }),
            PERMISSION_ACTIONS.slice(0, 6).map((action) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-center", children: action }, action))
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: PERMISSION_MODULES.slice(0, 12).map((module) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium sticky left-0 bg-card", children: module }),
            PERMISSION_ACTIONS.slice(0, 6).map((action) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-2 text-center text-muted-foreground", children: module === "Staff" || module === "Settings" ? action === "View" || action === "Edit" ? "✓" : "—" : action === "View" ? "✓" : "—" }, action))
          ] }, module)) })
        ] }) }) })
      ] })
    ] }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StaffMemberDrawer,
      {
        member: selected,
        authMode: props.authMode,
        canManage: permissions.canManage,
        canManageAccounts: permissions.canManageAccounts,
        showAudit: permissions.canManageRoles,
        auditEntries: selectedAudit,
        onClose: () => setSelected(null),
        onSaveSchedule: () => setSelected(null),
        onClockToggle: clockToggle,
        onEditStaff: () => {
          setSelected(null);
          setShowAddStaff(true);
        },
        onManageSchedule: () => {
          setSelected(null);
          setTab("schedule");
          setScheduleSection("assignments");
        },
        onManageAccess: () => {
          if (selected.hasLoginAccount) {
            const user = props.users.find((u) => u.id === selected.id);
            if (user) setEditingAccount(user);
          } else {
            setShowAddAccount(true);
            setTab("access");
            setAccessSection("accounts");
          }
        },
        onViewFullProfile: () => {
        },
        onEditAccount: selected.hasLoginAccount ? () => {
          const user = props.users.find((u) => u.id === selected.id);
          if (user) setEditingAccount(user);
        } : void 0,
        onDisableAccount: permissions.canManageAccounts && selected.hasLoginAccount && selected.id !== props.currentUserId ? () => handleDisableAccount(selected.id) : void 0
      }
    ),
    showAddAccount && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StaffUserModal,
      {
        branch: props.branch,
        authMode: props.authMode,
        onClose: () => setShowAddAccount(false),
        onSave: async (input) => {
          const result = await props.addUser(input);
          if (!result.ok) {
            showError(result.error);
            return result.error;
          }
          syncUserAssignedStore(result.user, input);
          recordStaffAudit({
            action: "Account Created",
            staffId: result.user.id,
            staffName: result.user.name,
            performedBy: props.currentUserName,
            performedByRole: props.currentUserRole,
            branch: result.user.branch
          });
          showSuccess(`${result.user.name} ${t("account created.", "መለያ ተፈጥሯል።")}`);
          setShowAddAccount(false);
          return null;
        }
      }
    ),
    editingAccount && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StaffUserModal,
      {
        branch: props.branch,
        authMode: props.authMode,
        user: editingAccount,
        onClose: () => setEditingAccount(null),
        onSave: async (input) => {
          const result = await props.updateUser(editingAccount.id, input);
          if (!result.ok) {
            showError(result.error);
            return result.error;
          }
          syncUserAssignedStore(result.user, input);
          recordStaffAudit({
            action: "Account Updated",
            staffId: result.user.id,
            staffName: result.user.name,
            performedBy: props.currentUserName,
            performedByRole: props.currentUserRole,
            branch: result.user.branch
          });
          showSuccess(`${result.user.name} ${t("updated.", "ተሻሽሏል።")}`);
          setEditingAccount(null);
          return null;
        }
      }
    ),
    showAddStaff && /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddStaffWizard,
      {
        branch: props.branch,
        authMode: props.authMode,
        jobTitles: loadJobTitles(),
        shifts: shiftTemplates,
        onClose: () => setShowAddStaff(false),
        onCreateStaffOnly: (member, schedule) => {
          props.onSaveStaffOnly([...props.staffOnly, member]);
          upsertSchedule(schedule);
          recordStaffAudit({
            action: "Staff Created",
            staffId: member.id,
            staffName: member.name,
            performedBy: props.currentUserName,
            performedByRole: props.currentUserRole,
            branch: member.branch
          });
          showSuccess(t("Staff member added.", "ሰራተኛ ተጨምሯል።"));
          setShowAddStaff(false);
          setTab("staff");
        },
        onCreateWithAccount: async (member, schedule, accountInput) => {
          const result = await props.addUser(accountInput);
          if (!result.ok) {
            showError(result.error);
            return;
          }
          props.onSaveStaffOnly([...props.staffOnly, { ...member, linkedUserId: result.user.id }]);
          upsertSchedule({
            ...schedule,
            id: result.user.id,
            inventoryLocation: accountInput.assignedStore ?? defaultStaffSchedule(result.user).inventoryLocation
          });
          recordStaffAudit({
            action: "Staff Created",
            staffId: result.user.id,
            staffName: result.user.name,
            performedBy: props.currentUserName,
            performedByRole: props.currentUserRole,
            branch: result.user.branch
          });
          showSuccess(t("Staff member and login account created.", "ሰራተኛ እና መለያ ተፈጥረዋል።"));
          setShowAddStaff(false);
          setTab("staff");
        }
      }
    ),
    editingShift && permissions.canManage && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ShiftEditModal,
      {
        shift: editingShift,
        onClose: () => setEditingShift(null),
        onSave: (next) => {
          const updated = shiftTemplates.map((row) => row.id === next.id ? next : row);
          setShiftTemplates(updated);
          setEditingShift(null);
          showSuccess(t("Shift updated.", "ሽፍት ተሻሽሏል።"));
        }
      }
    )
  ] });
}
function OverviewCard({
  label,
  value,
  tone = "default",
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick, className: "surface-card !p-3 text-left hover:border-ember/35 hover:-translate-y-0.5 transition-all", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label, value, tone }) });
}
function SectionTab({ active, onClick, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      className: `px-3 h-8 rounded-md text-xs font-medium ${active ? "bg-ember text-ember-foreground" : "text-muted-foreground hover:bg-surface-2"}`,
      children
    }
  );
}
function MoreAction({ icon: Icon, label, onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick, className: "w-full px-3 py-2.5 text-left hover:bg-surface-2 inline-flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 text-muted-foreground" }),
    label
  ] });
}
function EmptyState({ message }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-12 text-center text-sm text-muted-foreground", children: message });
}
function StaffDirectoryTable({
  rows,
  prefs,
  canManage,
  onOpen,
  onClock,
  pagination
}) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden hidden md:block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[900px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Staff", "ሰራተኛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Role", "ሚና") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Branch / Station", "ቅርንጫፍ / ጣቢያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Today’s Shift", "የዛሬ ሽፍት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Attendance", "ተገኝነት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Account", "መለያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: t("Actions", "እርምጃ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-surface-2/60 cursor-pointer", onClick: () => onOpen(member), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-full bg-gradient-to-br from-ember to-teff grid place-items-center text-ember-foreground text-xs font-semibold shrink-0", children: member.avatar || staffInitials(member.name) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: member.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: member.employmentStatus })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: member.jobTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: member.branch }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs", children: member.station || "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: hasAssignedShift(member) ? formatShiftRange(member.startTime, member.endTime, prefs) : t("No shift today", "ዛሬ ሽፍት የለም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: attendanceStatusTone(member.attendanceStatus), children: member.attendanceStatus }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: member.hasLoginAccount ? accountStatusTone(member.accountStatus) : "gold", children: accountLabel(member) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1", children: [
            canManage && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onClock(member), className: "h-8 px-3 rounded-lg text-xs border border-border hover:bg-surface-2", children: member.status === "On shift" ? t("Out", "ውጣ") : t("In", "ግባ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onOpen(member), className: "h-8 px-3 rounded-lg text-xs border border-border hover:bg-surface-2", children: t("Open", "ክፈት") })
          ] }) })
        ] }, member.id)) })
      ] }) }),
      rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { message: t("No staff found", "ሰራተኞች የሉም") }),
      pagination && pagination.totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(PaginationBar, { pagination, ofLabel: t("of", "ከ") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:hidden space-y-2", children: [
      rows.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => onOpen(member), className: "w-full text-left space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: member.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: member.jobTitle })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: attendanceStatusTone(member.attendanceStatus), children: member.attendanceStatus })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            member.station || member.branch,
            " ·",
            " ",
            hasAssignedShift(member) ? formatShiftRange(member.startTime, member.endTime, prefs) : t("No shift today", "ዛሬ ሽፍት የለም")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: member.hasLoginAccount ? accountStatusTone(member.accountStatus) : "gold", children: accountLabel(member) })
        ] }),
        canManage && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onClock(member), className: "h-8 px-3 rounded-lg text-xs border border-border hover:bg-surface-2", children: member.status === "On shift" ? t("Clock out", "ውጣ") : t("Clock in", "ግባ") }) })
      ] }, member.id)),
      rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { message: t("No staff found", "ሰራተኞች የሉም") }),
      pagination && pagination.totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaginationBar, { pagination, ofLabel: t("of", "ከ") }) })
    ] })
  ] });
}
function PaginationBar({
  pagination,
  ofLabel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-t border-border px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
      pagination.start,
      "–",
      pagination.end,
      " ",
      ofLabel,
      " ",
      pagination.total
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: pagination.currentPage === 1, onClick: () => pagination.onPage(pagination.currentPage - 1), className: "size-8 grid place-items-center rounded-lg border border-border disabled:opacity-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }) }),
      pagination.pageSteps.map(
        (step, index) => step === "ellipsis" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-1 text-muted-foreground", children: "…" }, `e-${index}`) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => pagination.onPage(step), className: `size-8 rounded-lg text-xs border ${step === pagination.currentPage ? "bg-ember text-ember-foreground border-ember" : "border-border"}`, children: step }, step)
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: pagination.currentPage === pagination.totalPages, onClick: () => pagination.onPage(pagination.currentPage + 1), className: "size-8 grid place-items-center rounded-lg border border-border disabled:opacity-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" }) })
    ] })
  ] });
}
function AddStaffWizard({
  branch,
  authMode,
  jobTitles,
  shifts,
  onClose,
  onCreateStaffOnly,
  onCreateWithAccount
}) {
  const t = useT();
  const [step, setStep] = reactExports.useState(1);
  const [needsAccess, setNeedsAccess] = reactExports.useState(null);
  const [saving, setSaving] = reactExports.useState(false);
  const branchOptions = reactExports.useMemo(() => {
    const configured = activeBranchNames(loadCachedBranches());
    if (branch.trim() && !configured.includes(branch.trim())) {
      return [...configured, branch.trim()].sort((a, b) => a.localeCompare(b));
    }
    return configured;
  }, [branch]);
  const firstJob = jobTitles[0];
  const firstShift = shifts[0];
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    jobTitle: firstJob?.name ?? "Waiter",
    branch,
    employmentStatus: "Active",
    station: firstJob?.defaultStation ?? "Main Hall",
    department: firstJob?.department ?? "Service",
    shiftId: firstShift?.id ?? "morning",
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    email: "",
    username: "",
    role: "Waiter",
    password: "",
    accountStatus: "Active"
  });
  const selectedShift = shifts.find((s) => s.id === form.shiftId) ?? firstShift;
  function toggleDay(day) {
    setForm((current) => {
      const has = current.workingDays.includes(day);
      return {
        ...current,
        workingDays: has ? current.workingDays.filter((d) => d !== day) : [...current.workingDays, day]
      };
    });
  }
  function buildPayload() {
    const id = `staff-${Date.now()}`;
    const member = {
      id,
      name: form.name.trim(),
      phone: form.phone,
      branch: form.branch,
      jobTitle: form.jobTitle,
      department: form.department,
      employmentStatus: form.employmentStatus
    };
    const schedule = {
      id,
      phone: form.phone,
      shift: selectedShift?.name.includes("Evening") ? "Evening" : selectedShift?.name.includes("Morning") ? "Morning" : "All day",
      startTime: selectedShift?.startTime ?? "07:00",
      endTime: selectedShift?.endTime ?? "15:00",
      daysWorked: 0,
      status: "Off",
      jobTitle: form.jobTitle,
      department: form.department,
      station: form.station,
      employeeId: id.slice(0, 8).toUpperCase(),
      username: form.username || form.name.trim().split(/\s+/)[0]?.toLowerCase() || id,
      employmentStatus: form.employmentStatus,
      accountStatus: needsAccess ? "Active" : "Pending Activation",
      workingDays: form.workingDays
    };
    return { member, schedule };
  }
  async function submit() {
    if (!form.name.trim()) return;
    setSaving(true);
    const { member, schedule } = buildPayload();
    try {
      if (needsAccess) {
        await onCreateWithAccount(member, schedule, {
          name: form.name.trim(),
          role: form.role,
          branch: form.branch,
          email: form.email || void 0,
          password: form.password || "changeme"
        });
      } else {
        onCreateStaffOnly(member, schedule);
      }
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Add Staff", "ሰራተኛ ጨምር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          t("Step", "ደረጃ"),
          " ",
          step,
          " / 3"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "size-9 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-5", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-1.5 flex-1 rounded-full ${step >= n ? "bg-ember" : "bg-border"}` }, n)) }),
    step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("Staff information", "የሰራተኛ መረጃ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Full name", "ሙሉ ስም"), value: form.name, onChange: (v) => setForm({ ...form, name: v }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Phone", "ስልክ"), value: form.phone, onChange: (v) => setForm({ ...form, phone: v }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        WizardSelect,
        {
          label: t("Job title", "የስራ መደብ"),
          value: form.jobTitle,
          options: jobTitles.map((j) => j.name),
          onChange: (v) => {
            const job = jobTitles.find((j) => j.name === v);
            setForm({
              ...form,
              jobTitle: v,
              department: job?.department ?? form.department,
              station: job?.defaultStation && job.defaultStation !== "—" ? job.defaultStation : form.station
            });
          }
        }
      ),
      branchOptions.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        WizardSelect,
        {
          label: t("Branch", "ቅርንጫፍ"),
          value: form.branch,
          options: branchOptions,
          onChange: (v) => setForm({ ...form, branch: v })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Branch", "ቅርንጫፍ"), value: form.branch, onChange: (v) => setForm({ ...form, branch: v }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        WizardSelect,
        {
          label: t("Employment status", "የቅጥር ሁኔታ"),
          value: form.employmentStatus,
          options: ["Active", "Probation", "On Leave", "Suspended"],
          onChange: (v) => setForm({ ...form, employmentStatus: v })
        }
      )
    ] }),
    step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("Work assignment", "የስራ ምደባ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Station / Department", "ጣቢያ / ክፍል"), value: form.station, onChange: (v) => setForm({ ...form, station: v }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Department", "ክፍል"), value: form.department, onChange: (v) => setForm({ ...form, department: v }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        WizardSelect,
        {
          label: t("Default shift", "ነባሪ ሽፍት"),
          value: form.shiftId,
          options: shifts.map((s) => s.id),
          optionLabels: Object.fromEntries(shifts.map((s) => [s.id, `${s.name} (${s.startTime}–${s.endTime})`])),
          onChange: (v) => setForm({ ...form, shiftId: v })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Working days", "የስራ ቀናት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-1.5", children: WEEKDAY_KEYS.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => toggleDay(day),
            className: `h-8 px-2.5 rounded-lg text-xs border ${form.workingDays.includes(day) ? "bg-ember text-ember-foreground border-ember" : "border-border bg-card text-muted-foreground"}`,
            children: day
          },
          day
        )) })
      ] })
    ] }),
    step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: t("Does this staff member need access to the system?", "ይህ ሰራተኛ የስርዓት መዳረሻ ያስፈልገዋል?") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setNeedsAccess(false),
            className: `h-11 rounded-lg border text-sm font-medium ${needsAccess === false ? "border-ember bg-ember/10 text-ember" : "border-border"}`,
            children: t("No — staff only", "አይ — ሰራተኛ ብቻ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setNeedsAccess(true),
            className: `h-11 rounded-lg border text-sm font-medium ${needsAccess === true ? "border-ember bg-ember/10 text-ember" : "border-border"}`,
            children: t("Yes — create login", "አዎ — መለያ ፍጠር")
          }
        )
      ] }),
      needsAccess && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WizardField,
          {
            label: authMode === "backend" ? t("Email (optional)", "ኢሜይል (አማራጭ)") : t("Username / email", "ተጠቃሚ ስም / ኢሜይል"),
            value: form.email,
            onChange: (v) => setForm({ ...form, email: v, username: v.split("@")[0] ?? v })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(WizardSelect, { label: t("System role", "ሚና"), value: form.role, options: USER_ROLES, onChange: (v) => setForm({ ...form, role: v }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Temporary password", "ጊዜያዊ በይለፍ ቃል"), value: form.password, onChange: (v) => setForm({ ...form, password: v }), type: "password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("Permissions follow the selected system role.", "ፈቃዶች ከተመረጠው የስርዓት ሚና ይከተላሉ።") })
      ] }),
      needsAccess === false && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground rounded-lg border border-border bg-surface-2 px-3 py-2", children: t(
        "They will appear in Staff, Schedule, and Attendance without an app login.",
        "ያለ መተግበሪያ መግቢያ በሰራተኞች፣ መርሐ ግብር እና ተገኝነት ይታያሉ።"
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-6", children: [
      step > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setStep((s) => s - 1), className: "flex-1 h-10 rounded-lg border border-border", children: t("Back", "ተመለስ") }),
      step < 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setStep((s) => s + 1),
          disabled: step === 1 && !form.name.trim(),
          className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground font-semibold disabled:opacity-50",
          children: t("Next", "ቀጣይ")
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: submit,
          disabled: saving || needsAccess === null || needsAccess && !form.password.trim(),
          className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground font-semibold disabled:opacity-50",
          children: saving ? t("Creating", "እየተፈጠረ") : t("Complete setup", "ማዋቀር ጨርስ")
        }
      )
    ] })
  ] }) });
}
function ShiftEditModal({
  shift,
  onClose,
  onSave
}) {
  const t = useT();
  const [draft, setDraft] = reactExports.useState(shift);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold mb-4", children: t("Edit shift", "ሽፍት አስተካክል") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Name", "ስም"), value: draft.name, onChange: (v) => setDraft({ ...draft, name: v }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("Start", "መጀመሪያ"), value: draft.startTime, onChange: (v) => setDraft({ ...draft, startTime: v }), type: "time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(WizardField, { label: t("End", "መጨረሻ"), value: draft.endTime, onChange: (v) => setDraft({ ...draft, endTime: v }), type: "time" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onSave(draft), className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground font-semibold", children: t("Save", "አስቀምጥ") })
    ] })
  ] }) });
}
function WizardField({ label, value, onChange, type = "text" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, onChange: (e) => onChange(e.target.value), className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
  ] });
}
function WizardSelect({
  label,
  value,
  options,
  optionLabels,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value, onChange: (e) => onChange(e.target.value), className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm", children: options.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option, children: optionLabels?.[option] ?? option }, option)) })
  ] });
}
function StaffRoute() {
  const {
    tab: tabParam
  } = useSearch({
    from: "/app/staff"
  });
  const initialTab = normalizeStaffTab(tabParam);
  const {
    user,
    users,
    authMode,
    addUser,
    updateUser,
    removeUser
  } = useAuth();
  const store = useStore();
  const {
    records: scheduleMetadata,
    setRecords: setScheduleMetadata
  } = useModuleRecords("staff", EMPTY_MODULE_RECORDS);
  const {
    records: staffOnly,
    setRecords: setStaffOnly
  } = useModuleRecords("staff-members", EMPTY_MODULE_RECORDS);
  if (!user) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StaffShell, { initialTab, branch: user.branch, currentUserId: user.id, currentUserName: user.name, currentUserRole: user.role, users, authMode, realtimeStatus: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt, scheduleMetadata, staffOnly, onSaveScheduleMetadata: setScheduleMetadata, onSaveStaffOnly: setStaffOnly, addUser, updateUser, removeUser });
}
export {
  StaffRoute as component
};
