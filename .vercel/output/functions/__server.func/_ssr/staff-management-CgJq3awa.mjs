import { cQ as CENTRAL_STOCK_LOCATIONS, df as formatTime$1, a8 as loadSystemSettings, dc as isStoreAssignmentRole } from "./router-Vb911OjB.mjs";
const STAFF_TABS = [
  { id: "overview", labelEn: "Overview", labelAm: "አጠቃላይ" },
  { id: "staff", labelEn: "Staff", labelAm: "ሰራተኞች" },
  { id: "schedule", labelEn: "Schedule", labelAm: "መርሐ ግብር" },
  { id: "attendance", labelEn: "Attendance", labelAm: "ተገኝነት" },
  { id: "access", labelEn: "Access & Roles", labelAm: "መዳረሻ እና ሚና" }
];
function normalizeStaffTab(tab) {
  switch (tab) {
    case "directory":
      return "staff";
    case "shifts":
      return "schedule";
    case "roles":
    case "accounts":
      return "access";
    case "performance":
    case "audit":
      return "staff";
    case "overview":
    case "staff":
    case "schedule":
    case "attendance":
    case "access":
      return tab;
    default:
      return "overview";
  }
}
const STAFF_ATTENDANCE_STATUSES = [
  "Working",
  "On Break",
  "Late",
  "Absent",
  "Shift Completed",
  "Off Today",
  "Not Scheduled"
];
const WEEKDAY_KEYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DEFAULT_SHIFTS = [
  { id: "morning", name: "Morning Shift", code: "MORN", startTime: "07:00", endTime: "15:00", breakMinutes: 30, lateToleranceMinutes: 10, branch: "All", department: "All", active: true },
  { id: "evening", name: "Evening Shift", code: "EVE", startTime: "15:00", endTime: "23:00", breakMinutes: 30, lateToleranceMinutes: 10, branch: "All", department: "All", active: true }
];
const ROLE_DEPARTMENT = {
  Waiter: "Service",
  Cashier: "Front of House",
  Bartender: "VIP Bar",
  "Bar Staff": "Main Bar",
  "Kitchen Staff": "Kitchen",
  Chef: "Kitchen",
  Storekeeper: "Store",
  "Store Manager": "Store",
  "Butcher House Staff": "Butcher House",
  "Butcher Staff": "Butcher House",
  "Coffee House Staff": "Coffee House",
  Accountant: "Finance",
  Auditor: "Finance"
};
const ROLE_STATION = {
  Waiter: "Main Hall",
  Bartender: "VIP Bar",
  "Bar Staff": "Main Bar",
  "Kitchen Staff": "Kitchen",
  Chef: "Kitchen",
  Storekeeper: "Store 1",
  "Butcher House Staff": "Butcher House",
  "Coffee House Staff": "Coffee House"
};
const ROLE_INVENTORY = {
  Bartender: "VIP Bar",
  "Bar Staff": "Main Bar",
  "Kitchen Staff": "Kitchen",
  Chef: "Kitchen",
  Storekeeper: "Store 1",
  "Butcher House Staff": "Butcher",
  "Coffee House Staff": "Coffee House"
};
const CENTRAL_STORE_ASSIGNMENT_OPTIONS = [...CENTRAL_STOCK_LOCATIONS];
function defaultInventoryLocationForUser(user) {
  if (user.assignedInventoryLocations?.length) {
    return user.assignedInventoryLocations.map((loc) => loc === "Butcher" ? "Butcher House" : loc).join(", ");
  }
  if (user.assignedStore) return user.assignedStore;
  return ROLE_INVENTORY[user.role] ?? "—";
}
function validateStoreRoleAssignment(role, assignedStore) {
  if (!isStoreAssignmentRole(role)) return null;
  if (!assignedStore) return "Store roles must be assigned to Store 1 or Store 2.";
  if (!CENTRAL_STOCK_LOCATIONS.includes(assignedStore)) return "Assigned store must be Store 1 or Store 2.";
  return null;
}
function defaultStaffSchedule(user) {
  return {
    id: user.id,
    phone: "",
    shift: "Morning",
    startTime: "07:00",
    endTime: "15:00",
    daysWorked: 0,
    status: "Off",
    jobTitle: user.role,
    department: ROLE_DEPARTMENT[user.role] ?? "General",
    station: ROLE_STATION[user.role] ?? "—",
    inventoryLocation: defaultInventoryLocationForUser(user),
    employeeId: user.id.slice(0, 8).toUpperCase(),
    username: user.name.split(/\s+/)[0]?.toLowerCase() ?? user.id,
    employmentStatus: "Active",
    accountStatus: "Active"
  };
}
function defaultStaffFilters() {
  return {
    search: "",
    branch: "All",
    department: "All",
    station: "All",
    jobTitle: "All",
    role: "All",
    shift: "All",
    attendance: "All",
    employment: "All",
    account: "All",
    quick: "all"
  };
}
function dateTimePrefs() {
  try {
    return loadSystemSettings().calendar;
  } catch {
    return void 0;
  }
}
function formatHmTo12h(hm, prefs = dateTimePrefs()) {
  const [h, m] = hm.split(":").map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return hm;
  const date = new Date(2e3, 0, 1, h, m);
  return formatTime$1(date, prefs);
}
function formatShiftRange(start, end, prefs = dateTimePrefs()) {
  return `${formatHmTo12h(start, prefs)}–${formatHmTo12h(end, prefs)}`;
}
function parseHmMinutes(hm) {
  const [hRaw, mRaw] = hm.split(":");
  const h = Number(hRaw);
  const m = Number(mRaw);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
  return h * 60 + m;
}
function isSameCalendarDay(iso, now = /* @__PURE__ */ new Date()) {
  if (!iso) return false;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}
function weekdayKey(date = /* @__PURE__ */ new Date()) {
  return WEEKDAY_KEYS[date.getDay()] ?? "Mon";
}
function hasAssignedShift(member) {
  const shift = member.shift?.trim();
  if (!shift || shift.toLowerCase() === "unassigned") return false;
  return Boolean(parseHmMinutes(member.startTime) != null && parseHmMinutes(member.endTime) != null);
}
function isScheduledToday(member, now = /* @__PURE__ */ new Date()) {
  if (member.employmentStatus === "Terminated" || member.employmentStatus === "Resigned" || member.employmentStatus === "Archived") {
    return false;
  }
  if (!hasAssignedShift(member)) return false;
  const days = member.workingDays;
  if (!days || days.length === 0) return true;
  return days.includes(weekdayKey(now));
}
function resolveOperationalAttendanceStatus(member, now = /* @__PURE__ */ new Date(), lateToleranceMinutes = 10) {
  if (member.employmentStatus === "On Leave") return "Off Today";
  if (member.employmentStatus === "Terminated" || member.employmentStatus === "Resigned" || member.employmentStatus === "Archived") {
    return "Not Scheduled";
  }
  if (!isScheduledToday(member, now)) {
    return hasAssignedShift(member) ? "Off Today" : "Not Scheduled";
  }
  if (member.status === "On shift") {
    return member.onBreak ? "On Break" : "Working";
  }
  const start = parseHmMinutes(member.startTime);
  const end = parseHmMinutes(member.endTime);
  if (start == null || end == null) return "Not Scheduled";
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const overnight = end <= start;
  const clockedInToday = isSameCalendarDay(member.lastClockIn, now);
  const clockedOutToday = isSameCalendarDay(member.lastClockOut, now);
  const clockOutAfterIn = clockedInToday && clockedOutToday && member.lastClockIn && member.lastClockOut && new Date(member.lastClockOut).getTime() >= new Date(member.lastClockIn).getTime();
  const withinShift = overnight ? nowMin >= start || nowMin < end : nowMin >= start && nowMin < end;
  const afterShift = overnight ? nowMin >= end && nowMin < start : nowMin >= end;
  const beforeShift = !withinShift && !afterShift;
  if (clockOutAfterIn) return "Shift Completed";
  if (clockedInToday && !clockedOutToday) {
    return afterShift ? "Shift Completed" : "Working";
  }
  if (beforeShift) return "Off Today";
  if (withinShift) {
    if (!clockedInToday) {
      const lateAfter = start + lateToleranceMinutes;
      if (overnight) {
        if (nowMin >= start && nowMin > lateAfter) return "Late";
        if (nowMin < end) return "Late";
        return "Off Today";
      }
      return nowMin > lateAfter ? "Late" : "Off Today";
    }
    return "Working";
  }
  if (!clockedInToday) return "Absent";
  return "Shift Completed";
}
function buildViewFields(base) {
  const scheduledToday = isScheduledToday(base);
  const attendanceStatus = resolveOperationalAttendanceStatus(base);
  return { ...base, scheduledToday, attendanceStatus };
}
function mergeStaffMember(user, metadata) {
  const base = defaultStaffSchedule(user);
  const record = { ...base, ...metadata, id: user.id };
  const workingDays = record.workingDays?.length ? record.workingDays : [...WEEKDAY_KEYS];
  return buildViewFields({
    id: user.id,
    name: user.name,
    avatar: user.avatar,
    email: user.email,
    role: user.role,
    branch: user.branch,
    phone: record.phone,
    shift: record.shift,
    startTime: record.startTime,
    endTime: record.endTime,
    daysWorked: record.daysWorked,
    status: record.status,
    jobTitle: record.jobTitle ?? user.role,
    department: record.department ?? ROLE_DEPARTMENT[user.role] ?? "General",
    station: record.station ?? ROLE_STATION[user.role] ?? "—",
    inventoryLocation: record.inventoryLocation ?? defaultInventoryLocationForUser(user),
    employeeId: record.employeeId ?? user.id.slice(0, 8).toUpperCase(),
    username: record.username ?? user.name.split(/\s+/)[0]?.toLowerCase() ?? user.id,
    employmentStatus: record.employmentStatus ?? "Active",
    accountStatus: record.accountStatus ?? "Active",
    hasLoginAccount: true,
    workingDays,
    lastClockIn: record.lastClockIn,
    lastClockOut: record.lastClockOut,
    password: user.password,
    staffSalesAll: user.staffSalesAll,
    onBreak: record.onBreak
  });
}
function mergeStaffOnly(member, metadata) {
  const id = member.id;
  const record = {
    ...defaultStaffSchedule({ id, name: member.name, role: "Waiter", branch: member.branch }),
    ...metadata
  };
  const workingDays = record.workingDays?.length ? record.workingDays : [...WEEKDAY_KEYS];
  return buildViewFields({
    id,
    name: member.name,
    avatar: member.name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase(),
    role: "—",
    branch: member.branch,
    phone: member.phone ?? record.phone,
    shift: record.shift,
    startTime: record.startTime,
    endTime: record.endTime,
    daysWorked: record.daysWorked,
    status: record.status,
    jobTitle: member.jobTitle ?? record.jobTitle ?? "Staff",
    department: member.department ?? record.department ?? "General",
    station: record.station ?? "—",
    inventoryLocation: record.inventoryLocation ?? "—",
    employeeId: record.employeeId ?? id.slice(0, 8).toUpperCase(),
    username: record.username ?? member.name.split(/\s+/)[0]?.toLowerCase() ?? id,
    employmentStatus: member.employmentStatus,
    accountStatus: member.linkedUserId ? record.accountStatus ?? "Active" : "Pending Activation",
    hasLoginAccount: Boolean(member.linkedUserId),
    workingDays,
    lastClockIn: record.lastClockIn,
    lastClockOut: record.lastClockOut,
    onBreak: record.onBreak
  });
}
function buildStaffDirectory(users, metadata, staffOnly = []) {
  const metadataById = new Map(metadata.map((row) => [row.id, row]));
  const linked = new Set(staffOnly.map((row) => row.linkedUserId).filter(Boolean));
  const fromUsers = users.map((user) => mergeStaffMember(user, metadataById.get(user.id)));
  const fromStaffOnly = staffOnly.filter((row) => !row.linkedUserId || !linked.has(row.linkedUserId)).map((row) => mergeStaffOnly(row, metadataById.get(row.id)));
  return [...fromUsers, ...fromStaffOnly].sort((a, b) => a.name.localeCompare(b.name));
}
function computeStaffSummary(staff) {
  const scheduledToday = staff.filter((row) => row.scheduledToday).length;
  const workingNow = staff.filter((row) => row.attendanceStatus === "Working" || row.attendanceStatus === "On Break").length;
  const lateAbsent = staff.filter((row) => row.attendanceStatus === "Late" || row.attendanceStatus === "Absent").length;
  const completedShifts = staff.filter((row) => row.attendanceStatus === "Shift Completed").length;
  const offToday = staff.filter((row) => row.attendanceStatus === "Off Today" || row.attendanceStatus === "Not Scheduled").length;
  const noLogin = staff.filter((row) => !row.hasLoginAccount).length;
  const unassigned = staff.filter((row) => !hasAssignedShift(row)).length;
  return {
    total: staff.length,
    scheduledToday,
    workingNow,
    lateAbsent,
    completedShifts,
    offToday,
    noLogin,
    unassigned,
    /** Legacy aliases used by older UI fragments */
    onShift: workingNow,
    offDuty: staff.length - workingNow,
    morning: staff.filter((row) => row.shift === "Morning").length,
    evening: staff.filter((row) => row.shift === "Evening").length,
    unassignedShift: unassigned,
    activeAccounts: staff.filter((row) => row.hasLoginAccount && row.accountStatus === "Active").length,
    disabledAccounts: staff.filter((row) => row.accountStatus === "Disabled" || row.accountStatus === "Archived").length
  };
}
function filterStaffMembers(staff, filters) {
  const query = filters.search.trim().toLowerCase();
  return staff.filter((row) => {
    if (filters.branch !== "All" && row.branch !== filters.branch) return false;
    if (filters.department !== "All" && row.department !== filters.department) return false;
    if (filters.station !== "All" && row.station !== filters.station) return false;
    if (filters.jobTitle !== "All" && row.jobTitle !== filters.jobTitle) return false;
    if (filters.role !== "All" && row.role !== filters.role) return false;
    if (filters.shift !== "All" && row.shift !== filters.shift) return false;
    if (filters.employment !== "All" && row.employmentStatus !== filters.employment) return false;
    if (filters.account === "No Account") {
      if (row.hasLoginAccount) return false;
    } else if (filters.account !== "All" && row.accountStatus !== filters.account) {
      return false;
    }
    if (filters.attendance !== "All" && row.attendanceStatus !== filters.attendance) return false;
    if (query) {
      const haystack = [row.name, row.employeeId, row.phone, row.email ?? "", row.username, row.role, row.jobTitle, row.station].join(" ").toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    switch (filters.quick) {
      case "working":
      case "on_shift":
        if (row.attendanceStatus !== "Working" && row.attendanceStatus !== "On Break") return false;
        break;
      case "scheduled_today":
        if (!row.scheduledToday) return false;
        break;
      case "late_absent":
        if (row.attendanceStatus !== "Late" && row.attendanceStatus !== "Absent") return false;
        break;
      case "off_today":
      case "off_duty":
        if (row.attendanceStatus !== "Off Today" && row.attendanceStatus !== "Not Scheduled") return false;
        break;
      case "morning":
        if (row.shift !== "Morning") return false;
        break;
      case "evening":
        if (row.shift !== "Evening") return false;
        break;
      case "no_login":
        if (row.hasLoginAccount) return false;
        break;
      case "disabled_account":
        if (row.accountStatus !== "Disabled" && row.accountStatus !== "Archived") return false;
        break;
      case "unassigned_shift":
        if (hasAssignedShift(row)) return false;
        break;
    }
    return true;
  });
}
function exportStaffCsv(staff) {
  const headers = ["name", "employeeId", "jobTitle", "role", "branch", "department", "shift", "phone", "email", "accountStatus"];
  const rows = staff.map(
    (row) => [row.name, row.employeeId, row.jobTitle, row.role, row.branch, row.department, row.shift, row.phone, row.email ?? "", row.accountStatus].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
function loadStaffAudit() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("ethioplate.staff-audit");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function appendStaffAudit(entry) {
  if (typeof window === "undefined") return;
  const next = {
    ...entry,
    id: `staff-audit-${Date.now()}`,
    atIso: (/* @__PURE__ */ new Date()).toISOString()
  };
  const log = [next, ...loadStaffAudit()].slice(0, 300);
  window.localStorage.setItem("ethioplate.staff-audit", JSON.stringify(log));
}
const DEFAULT_JOB_TITLES = [
  { id: "branch-manager", name: "Branch Manager", description: "Branch operations lead", department: "Management", defaultStation: "—", defaultShift: "Morning", active: true },
  { id: "cashier", name: "Cashier", description: "Front-of-house payments", department: "Front of House", defaultStation: "POS", defaultShift: "Morning", active: true },
  { id: "waiter", name: "Waiter", description: "Table service", department: "Service", defaultStation: "Main Hall", defaultShift: "Morning", active: true },
  { id: "bartender", name: "Bartender", description: "Bar service", department: "VIP Bar", defaultStation: "VIP Bar", defaultShift: "Evening", active: true },
  { id: "kitchen", name: "Kitchen Staff", description: "Kitchen production", department: "Kitchen", defaultStation: "Kitchen", defaultShift: "Morning", active: true },
  { id: "chef", name: "Chef", description: "Kitchen lead", department: "Kitchen", defaultStation: "Kitchen", defaultShift: "Morning", active: true },
  { id: "storekeeper", name: "Storekeeper", description: "Inventory control", department: "Store", defaultStation: "Store 1", defaultShift: "Morning", active: true },
  { id: "butcher", name: "Butcher", description: "Butcher house", department: "Butcher House", defaultStation: "Butcher House", defaultShift: "Morning", active: true },
  { id: "coffee", name: "Coffee House Staff", description: "Coffee service", department: "Coffee House", defaultStation: "Coffee House", defaultShift: "Morning", active: true },
  { id: "events", name: "Event Coordinator", description: "Events and catering", department: "Events", defaultStation: "—", defaultShift: "All day", active: true },
  { id: "cleaner", name: "Cleaner", description: "Cleaning and hygiene", department: "Facilities", defaultStation: "—", defaultShift: "Evening", active: true },
  { id: "accountant", name: "Accountant", description: "Finance and reporting", department: "Finance", defaultStation: "—", defaultShift: "Morning", active: true },
  { id: "security", name: "Security", description: "Premises security", department: "Security", defaultStation: "—", defaultShift: "Evening", active: true }
];
const PERMISSION_MODULES = [
  "Dashboard",
  "POS",
  "Orders",
  "Tables",
  "KDS",
  "Payments",
  "Refunds",
  "Voids",
  "Discounts",
  "Menu",
  "Pricing",
  "Inventory",
  "Goods Receiving",
  "Stock Requests",
  "Transfers",
  "Stock Counts",
  "Reports",
  "Staff",
  "Settings",
  "Audit Logs"
];
const PERMISSION_ACTIONS = [
  "View",
  "Create",
  "Edit",
  "Approve",
  "Cancel",
  "Void",
  "Export",
  "Delete Draft",
  "Manage Settings"
];
function loadShiftTemplates() {
  if (typeof window === "undefined") return DEFAULT_SHIFTS;
  try {
    const raw = window.localStorage.getItem("ethioplate.staff-shifts");
    return raw ? JSON.parse(raw) : DEFAULT_SHIFTS;
  } catch {
    return DEFAULT_SHIFTS;
  }
}
function saveShiftTemplates(templates) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("ethioplate.staff-shifts", JSON.stringify(templates));
}
function loadJobTitles() {
  if (typeof window === "undefined") return DEFAULT_JOB_TITLES;
  try {
    const raw = window.localStorage.getItem("ethioplate.job-titles");
    return raw ? JSON.parse(raw) : DEFAULT_JOB_TITLES;
  } catch {
    return DEFAULT_JOB_TITLES;
  }
}
function accountStatusTone(status) {
  if (status === "Active") return "teff";
  if (status === "Disabled" || status === "Archived") return "muted";
  if (status === "Locked") return "destructive";
  return "gold";
}
function attendanceStatusTone(status) {
  if (status === "Working") return "teff";
  if (status === "Late" || status === "Absent") return "destructive";
  if (status === "On Break" || status === "Shift Completed") return "gold";
  if (status === "Off Today") return "ember";
  return "muted";
}
function accountLabel(member) {
  if (!member.hasLoginAccount) return "No Account";
  if (member.accountStatus === "Active") return "Account Active";
  return member.accountStatus;
}
export {
  CENTRAL_STORE_ASSIGNMENT_OPTIONS as C,
  PERMISSION_ACTIONS as P,
  STAFF_TABS as S,
  WEEKDAY_KEYS as W,
  loadStaffAudit as a,
  buildStaffDirectory as b,
  computeStaffSummary as c,
  defaultStaffFilters as d,
  formatShiftRange as e,
  filterStaffMembers as f,
  attendanceStatusTone as g,
  hasAssignedShift as h,
  accountStatusTone as i,
  PERMISSION_MODULES as j,
  appendStaffAudit as k,
  loadShiftTemplates as l,
  defaultStaffSchedule as m,
  normalizeStaffTab as n,
  loadJobTitles as o,
  exportStaffCsv as p,
  STAFF_ATTENDANCE_STATUSES as q,
  accountLabel as r,
  saveShiftTemplates as s,
  resolveOperationalAttendanceStatus as t,
  validateStoreRoleAssignment as v
};
