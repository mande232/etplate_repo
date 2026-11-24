import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { a as useAuth, a6 as useT, b as useLang, u as useStore, l as useStockManagementModule, i as useModuleRecords, E as EMPTY_MODULE_RECORDS, dk as canManageStaffConsumption, dl as todayStaffConsumptionTotals, dm as buildStaffConsumptionReport, dn as buildStaffConsumptionLines, P as PageHeader, G as Chip, D as Stat, L as formatETB, dp as STAFF_CONSUMPTION_TYPES, cG as Button, dq as defaultServingVariantsForMenuItem, dr as quantityStepForMenuItem, ds as STAFF_CONSUMPTION_STATIONS, cF as STOCK_LOCATIONS, F as Card, ac as formatDateTime$1, dt as Dialog, du as DialogContent, dv as DialogHeader, dw as DialogTitle, dx as DialogDescription, dy as DialogFooter, aJ as cn, dz as defaultStaffConsumptionQuantityForMenuItem, dA as stationToDeductionLocation, J as showError, dB as createStaffConsumptionDocument, dC as postStaffConsumptionDocument, K as showSuccess, dD as buildStaffConsumptionStationOrder, dE as reverseStaffConsumptionDocument, dF as rejectStaffConsumptionDocument, dg as nextInventoryDocumentNumber, dh as validateStockLedgerEntry, di as appendImmutableLedgerEntries, dj as createCancellationReversalVoucher } from "./router-Vb911OjB.mjs";
import { R as Root } from "../_libs/radix-ui__react-label.mjs";
import { c as cva } from "../_libs/class-variance-authority.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, T as Table, e as TableHeader, f as TableRow, g as TableHead, h as TableBody, i as TableCell } from "./table-Bve4Hk_5.mjs";
import { b as buildStaffDirectory } from "./staff-management-CgJq3awa.mjs";
import { S as StationTicketPreviewDialog } from "./station-ticket-preview-Dsum7Czn.mjs";
import "../_libs/sonner.mjs";
import { bc as Utensils, bd as GlassWater, H as History, i as ChartColumn, k as Plus, o as Search, T as Trash2, aJ as Minus, ag as Send, aj as Check, al as Printer } from "../_libs/lucide-react.mjs";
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
const Input = reactExports.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type,
        className: cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";
const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
const Label = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ref, className: cn(labelVariants(), className), ...props }));
Label.displayName = Root.displayName;
function money(value) {
  return Math.round((Number.isFinite(value) ? value : 0) * 100) / 100;
}
function qty(value) {
  return Math.round((Number.isFinite(value) ? value : 0) * 1e3) / 1e3;
}
function nowIso() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function historyEntry(action, actedBy, notes) {
  return {
    id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    action,
    actedBy,
    actedAt: nowIso(),
    notes
  };
}
const STAFF_BREAKAGE_REASONS = [
  "Broken glass",
  "Dropped bottle",
  "Cracked plate",
  "Chipped cup",
  "Broken cutlery",
  "Other"
];
function createStaffBreakageDocument(input) {
  if (!(input.quantity > 0)) throw new Error("Breakage quantity must be greater than zero.");
  if (!input.reason.trim()) throw new Error("Breakage reason is required.");
  const recordedAt = nowIso();
  const breakageNumber = nextInventoryDocumentNumber("SB", input.existingNumbers, new Date(recordedAt));
  const quantity = qty(input.quantity);
  const unitCost = money(input.item.purchasePrice);
  const totalCost = money(quantity * unitCost);
  return {
    id: `staff-breakage-${Date.now()}`,
    documentType: "Staff Breakage Voucher",
    documentNumber: breakageNumber,
    breakageNumber,
    status: "Submitted",
    recordedAt,
    submittedById: input.submittedById,
    submittedByName: input.submittedByName,
    staffMemberId: input.staffMemberId,
    staffMemberName: input.staffMemberName,
    employeeId: input.employeeId,
    department: input.department,
    role: input.role,
    branch: input.branch,
    location: input.location,
    itemId: input.item.id,
    itemName: input.item.name,
    unit: input.unit,
    quantity,
    unitCost,
    totalCost,
    reason: input.reason.trim(),
    chargeToStaff: input.chargeToStaff,
    createdAt: recordedAt,
    createdBy: input.submittedByName,
    notes: input.notes?.trim() || void 0,
    approvalHistory: [historyEntry("Submitted", input.submittedByName, "Staff breakage submitted")],
    ledgerEntryIds: []
  };
}
function rejectStaffBreakageDocument(input) {
  if (input.document.status !== "Submitted") {
    throw new Error("Only submitted breakage vouchers can be rejected.");
  }
  if (!input.rejectionReason.trim()) throw new Error("Rejection reason is required.");
  return {
    ...input.document,
    status: "Rejected",
    rejectedBy: input.rejectedBy,
    rejectedAt: nowIso(),
    rejectionReason: input.rejectionReason.trim(),
    approvalHistory: [
      ...input.document.approvalHistory,
      historyEntry("Rejected", input.rejectedBy, input.rejectionReason.trim())
    ]
  };
}
function postStaffBreakageDocument(input) {
  if (input.document.status === "Reversed") {
    throw new Error("Cannot post a reversed breakage voucher.");
  }
  if (input.document.status === "Rejected") {
    throw new Error("Cannot post a rejected breakage voucher.");
  }
  if (input.document.status === "Posted" && input.document.ledgerEntryIds.length > 0) {
    throw new Error("This breakage voucher is already posted.");
  }
  const item = input.items.find((row) => row.id === input.document.itemId);
  if (!item) throw new Error("Broken stock item was not found.");
  const entry = {
    id: `sled-sb-${input.document.id}`,
    type: "DAMAGE",
    date: input.document.recordedAt.slice(0, 10),
    itemId: item.id,
    itemName: item.name,
    category: item.category,
    location: input.document.location,
    quantity: input.document.quantity,
    unit: input.document.unit,
    unitPrice: input.document.unitCost,
    totalCost: input.document.totalCost,
    enteredBy: input.postedBy,
    approvedBy: input.postedBy,
    reason: "Breakage",
    notes: `Staff breakage ${input.document.breakageNumber} (${input.document.staffMemberName}): ${input.document.reason}${input.document.chargeToStaff ? " · charge to staff" : ""}`,
    referenceNo: input.document.breakageNumber,
    transactionAt: nowIso(),
    immutable: true
  };
  const validation = validateStockLedgerEntry(input.items, input.ledger, entry, {
    allowNegativeStock: false
  });
  if (!validation.ok) throw new Error(validation.error);
  const ledger = appendImmutableLedgerEntries(input.ledger, [entry]);
  const postedAt = nowIso();
  return {
    ledger,
    ledgerEntries: [entry],
    document: {
      ...input.document,
      status: "Posted",
      approvedBy: input.postedBy,
      approvedAt: postedAt,
      ledgerEntryIds: [entry.id],
      totalCost: money(entry.totalCost),
      approvalHistory: [
        ...input.document.approvalHistory,
        historyEntry("Posted", input.postedBy, "Breakage posted to stock as damage")
      ]
    }
  };
}
function reverseStaffBreakageDocument(input) {
  if (input.document.status !== "Posted") {
    throw new Error("Only posted breakage vouchers can be reversed.");
  }
  if (!input.reversalReason.trim()) throw new Error("Reversal reason is required.");
  const sourceEntries = input.ledger.filter(
    (entry) => entry.referenceNo === input.document.breakageNumber && entry.type === "DAMAGE"
  );
  if (sourceEntries.length === 0) {
    throw new Error("No ledger entries found for this breakage voucher.");
  }
  const { voucher, reversalEntries } = createCancellationReversalVoucher(
    input.document.breakageNumber,
    "Staff Breakage Voucher",
    input.reversedBy,
    input.reversalReason.trim(),
    sourceEntries
  );
  return {
    ledger: appendImmutableLedgerEntries(input.ledger, reversalEntries),
    reversalVoucher: voucher,
    document: {
      ...input.document,
      status: "Reversed",
      reversedBy: input.reversedBy,
      reversedAt: nowIso(),
      reversalReason: input.reversalReason.trim(),
      approvalHistory: [
        ...input.document.approvalHistory,
        historyEntry("Reversed", input.reversedBy, input.reversalReason.trim())
      ]
    }
  };
}
function statusTone(status) {
  if (status === "Submitted") return "ember";
  if (status === "Posted") return "teff";
  if (status === "Rejected" || status === "Reversed") return "destructive";
  return "muted";
}
function resolveSelfStaffMember(user, directory) {
  const byId = directory.find((member) => member.id === user.id);
  if (byId) return byId;
  const name = user.name.trim().toLowerCase();
  const byName = directory.find((member) => member.name.trim().toLowerCase() === name);
  if (byName) return byName;
  return {
    id: user.id,
    name: user.name,
    avatar: user.name.slice(0, 2).toUpperCase(),
    role: user.role,
    branch: user.branch,
    phone: "",
    shift: "",
    startTime: "",
    endTime: "",
    daysWorked: 0,
    status: "Off",
    attendanceStatus: "Not Scheduled",
    scheduledToday: false,
    jobTitle: user.role,
    department: user.role,
    station: "",
    inventoryLocation: "",
    employeeId: user.id,
    username: "",
    employmentStatus: "Active",
    accountStatus: "Active",
    hasLoginAccount: true,
    workingDays: []
  };
}
const ALL_FILTER = "__all__";
function mapMenuStationToConsumptionStation(station) {
  const key = station.trim().toLowerCase();
  if (key.includes("vip")) return "VIP Bar";
  if (key.includes("bar") || key.includes("beverage")) return "Main Bar";
  if (key.includes("butcher") || key.includes("siga")) return "Butcher House";
  if (key.includes("coffee") || key.includes("buna")) return "Coffee House";
  if (key.includes("kitchen")) return "Kitchen";
  return "Kitchen";
}
function Field({
  label,
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `space-y-1.5 w-full min-w-0 ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: label }),
    children
  ] });
}
function TabButton({
  active,
  onClick,
  icon: Icon,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick, className: `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`, children: [
    Icon ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 shrink-0" }) : null,
    children
  ] });
}
function StaffConsumptionPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const stockModule = useStockManagementModule();
  const user = auth.user;
  const {
    records: scheduleMetadata
  } = useModuleRecords("staff", EMPTY_MODULE_RECORDS);
  const {
    records: staffOnly
  } = useModuleRecords("staff-members", EMPTY_MODULE_RECORDS);
  const [tab, setTab] = reactExports.useState("record");
  const [staffMemberId, setStaffMemberId] = reactExports.useState("");
  const [menuSearch, setMenuSearch] = reactExports.useState("");
  const [consumptionType, setConsumptionType] = reactExports.useState("Meal");
  const [reason, setReason] = reactExports.useState("");
  const [draftLines, setDraftLines] = reactExports.useState([{
    menuItemId: "",
    quantity: "1",
    unitLabel: "Plate",
    station: "Kitchen",
    stockDeductionLocation: "Kitchen",
    notes: ""
  }]);
  const [viewDoc, setViewDoc] = reactExports.useState(null);
  const [viewBreakage, setViewBreakage] = reactExports.useState(null);
  const [reverseDoc, setReverseDoc] = reactExports.useState(null);
  const [reverseBreakage, setReverseBreakage] = reactExports.useState(null);
  const [rejectDoc, setRejectDoc] = reactExports.useState(null);
  const [rejectBreakage, setRejectBreakage] = reactExports.useState(null);
  const [reversalReason, setReversalReason] = reactExports.useState("");
  const [rejectionReason, setRejectionReason] = reactExports.useState("");
  const [breakageItemId, setBreakageItemId] = reactExports.useState("");
  const [breakageQuantity, setBreakageQuantity] = reactExports.useState("1");
  const [breakageLocation, setBreakageLocation] = reactExports.useState("Kitchen");
  const [breakageReason, setBreakageReason] = reactExports.useState("Broken glass");
  const [breakageNotes, setBreakageNotes] = reactExports.useState("");
  const [chargeToStaff, setChargeToStaff] = reactExports.useState(false);
  const [reportFrom, setReportFrom] = reactExports.useState(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [reportTo, setReportTo] = reactExports.useState(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [reportStaffId, setReportStaffId] = reactExports.useState(ALL_FILTER);
  const [reportDepartment, setReportDepartment] = reactExports.useState(ALL_FILTER);
  const [reportStation, setReportStation] = reactExports.useState(ALL_FILTER);
  const [reportType, setReportType] = reactExports.useState(ALL_FILTER);
  const [ticketPreview, setTicketPreview] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!user) navigate({
      to: "/login"
    });
  }, [user, navigate]);
  const isManager = canManageStaffConsumption(user?.role);
  const staffDirectory = reactExports.useMemo(() => buildStaffDirectory(auth.users, scheduleMetadata, staffOnly).filter((member) => member.employmentStatus !== "Terminated"), [auth.users, scheduleMetadata, staffOnly]);
  const selfStaff = reactExports.useMemo(() => user ? resolveSelfStaffMember(user, staffDirectory) : null, [user, staffDirectory]);
  reactExports.useEffect(() => {
    if (!selfStaff) return;
    if (!isManager) {
      setStaffMemberId(selfStaff.id);
      return;
    }
    setStaffMemberId((current) => current || selfStaff.id);
  }, [isManager, selfStaff]);
  const selectedStaff = reactExports.useMemo(() => {
    if (!isManager && selfStaff) return selfStaff;
    return staffDirectory.find((member) => member.id === staffMemberId) ?? (staffMemberId === selfStaff?.id ? selfStaff : void 0);
  }, [isManager, selfStaff, staffDirectory, staffMemberId]);
  const menuItems = reactExports.useMemo(() => [...store.menuItems].sort((a, b) => a.name_en.localeCompare(b.name_en)), [store.menuItems]);
  const filteredMenuItems = reactExports.useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    if (!q) return menuItems;
    return menuItems.filter((item) => item.name_en.toLowerCase().includes(q) || item.name_am.toLowerCase().includes(q) || item.category.toLowerCase().includes(q));
  }, [menuItems, menuSearch]);
  const filteredMenuCategories = reactExports.useMemo(() => Array.from(new Set(filteredMenuItems.map((item) => item.category))).sort(), [filteredMenuItems]);
  const departments = reactExports.useMemo(() => Array.from(new Set(staffDirectory.map((member) => member.department).filter(Boolean))).sort(), [staffDirectory]);
  const todayTotals = reactExports.useMemo(() => todayStaffConsumptionTotals(stockModule.staffConsumptions), [stockModule.staffConsumptions]);
  const visibleConsumptions = reactExports.useMemo(() => {
    const rows = [...stockModule.staffConsumptions].filter((doc) => !doc.reversalOf).sort((a, b) => b.recordedAt.localeCompare(a.recordedAt));
    if (isManager) return rows;
    return rows.filter((doc) => doc.staffMemberId === selfStaff?.id || doc.submittedById === user?.id);
  }, [isManager, selfStaff?.id, stockModule.staffConsumptions, user?.id]);
  const visibleBreakages = reactExports.useMemo(() => {
    const rows = [...stockModule.staffBreakages].sort((a, b) => b.recordedAt.localeCompare(a.recordedAt));
    if (isManager) return rows;
    return rows.filter((doc) => doc.staffMemberId === selfStaff?.id || doc.submittedById === user?.id);
  }, [isManager, selfStaff?.id, stockModule.staffBreakages, user?.id]);
  const pendingConsumptions = reactExports.useMemo(() => visibleConsumptions.filter((doc) => doc.status === "Submitted"), [visibleConsumptions]);
  const pendingBreakages = reactExports.useMemo(() => visibleBreakages.filter((doc) => doc.status === "Submitted"), [visibleBreakages]);
  const pendingCount = pendingConsumptions.length + pendingBreakages.length;
  const breakageItem = reactExports.useMemo(() => stockModule.items.find((item) => item.id === breakageItemId), [breakageItemId, stockModule.items]);
  const breakageBalance = reactExports.useMemo(() => stockModule.balances.find((row) => row.itemId === breakageItemId && row.location === breakageLocation), [breakageItemId, breakageLocation, stockModule.balances]);
  const breakageItems = reactExports.useMemo(() => [...stockModule.items].sort((a, b) => a.name.localeCompare(b.name)), [stockModule.items]);
  const reportRows = reactExports.useMemo(() => buildStaffConsumptionReport({
    documents: stockModule.staffConsumptions,
    from: reportFrom,
    to: reportTo,
    staffMemberId: reportStaffId === ALL_FILTER ? void 0 : reportStaffId,
    department: reportDepartment === ALL_FILTER ? void 0 : reportDepartment,
    station: reportStation === ALL_FILTER ? "ALL" : reportStation,
    consumptionType: reportType === ALL_FILTER ? "ALL" : reportType
  }), [stockModule.staffConsumptions, reportFrom, reportTo, reportStaffId, reportDepartment, reportStation, reportType]);
  const reportSummary = reactExports.useMemo(() => {
    const cost = reportRows.reduce((sum, row) => sum + row.inventoryCost, 0);
    const quantity = reportRows.reduce((sum, row) => sum + row.quantity, 0);
    const staffCount = new Set(reportRows.map((row) => row.staffMemberName)).size;
    return {
      cost,
      quantity,
      staffCount,
      lines: reportRows.length
    };
  }, [reportRows]);
  const previewLines = reactExports.useMemo(() => {
    const validDrafts = draftLines.filter((line) => line.menuItemId && Number(line.quantity) > 0).map((line) => ({
      menuItemId: line.menuItemId,
      quantity: Number(line.quantity),
      unitLabel: line.unitLabel,
      station: line.station,
      stockDeductionLocation: line.stockDeductionLocation,
      notes: line.notes.trim() || void 0
    }));
    if (validDrafts.length === 0) return [];
    try {
      return buildStaffConsumptionLines({
        draftLines: validDrafts,
        menuItems,
        items: stockModule.items
      });
    } catch {
      return [];
    }
  }, [draftLines, menuItems, stockModule.items]);
  const previewCost = reactExports.useMemo(() => previewLines.reduce((sum, line) => sum + line.inventoryCost, 0), [previewLines]);
  if (!user) return null;
  function resetForm() {
    setStaffMemberId(isManager ? selfStaff?.id ?? "" : selfStaff?.id ?? "");
    setMenuSearch("");
    setConsumptionType("Meal");
    setReason("");
    setDraftLines([{
      menuItemId: "",
      quantity: "1",
      unitLabel: "Plate",
      station: "Kitchen",
      stockDeductionLocation: "Kitchen",
      notes: ""
    }]);
  }
  function resetBreakageForm() {
    setBreakageItemId("");
    setBreakageQuantity("1");
    setBreakageLocation("Kitchen");
    setBreakageReason("Broken glass");
    setBreakageNotes("");
    setChargeToStaff(false);
  }
  function updateDraftLine(index, patch) {
    setDraftLines((current) => current.map((line, i) => {
      if (i !== index) return line;
      const next = {
        ...line,
        ...patch
      };
      if (patch.menuItemId) {
        const menuItem = menuItems.find((item) => item.id === patch.menuItemId);
        if (menuItem) {
          const station = mapMenuStationToConsumptionStation(menuItem.station);
          const variants = defaultServingVariantsForMenuItem(menuItem);
          const defaultQuantity = defaultStaffConsumptionQuantityForMenuItem(menuItem);
          next.station = station;
          next.stockDeductionLocation = stationToDeductionLocation(station);
          next.unitLabel = variants[0] ?? "Plate";
          next.quantity = String(defaultQuantity);
          if (menuItem.stockDeductionLocation) {
            next.stockDeductionLocation = menuItem.stockDeductionLocation;
          }
        }
      }
      if (patch.station) {
        next.stockDeductionLocation = stationToDeductionLocation(patch.station);
      }
      return next;
    }));
  }
  function addDraftLine() {
    setDraftLines((current) => [...current, {
      menuItemId: "",
      quantity: "1",
      unitLabel: "Plate",
      station: "Kitchen",
      stockDeductionLocation: "Kitchen",
      notes: ""
    }]);
  }
  function removeDraftLine(index) {
    setDraftLines((current) => current.length <= 1 ? current : current.filter((_, i) => i !== index));
  }
  function sendConsumptionToStations(document) {
    const stationOrder = buildStaffConsumptionStationOrder(document);
    const alreadyQueued = store.orders.some((order) => order.id === stationOrder.id);
    if (!alreadyQueued) {
      store.addOrder(stationOrder);
    }
    setTicketPreview({
      orders: [stationOrder]
    });
    return stationOrder;
  }
  function handleSubmitConsumption() {
    if (!selectedStaff) {
      showError(t("Select a staff member.", "ሰራተኛ ይምረጡ።"));
      return;
    }
    const lines = draftLines.filter((line) => line.menuItemId && Number(line.quantity) > 0).map((line) => ({
      menuItemId: line.menuItemId,
      quantity: Number(line.quantity),
      unitLabel: line.unitLabel,
      station: line.station,
      stockDeductionLocation: line.stockDeductionLocation,
      notes: line.notes.trim() || void 0
    }));
    if (lines.length === 0) {
      showError(t("Add at least one menu item with quantity.", "ቢያንስ አንድ ሜኑ እቃ ከብዛት ያክሉ።"));
      return;
    }
    try {
      const draft = createStaffConsumptionDocument({
        staffMemberId: selectedStaff.id,
        staffMemberName: selectedStaff.name,
        employeeId: selectedStaff.employeeId,
        department: selectedStaff.department,
        role: selectedStaff.role,
        branch: selectedStaff.branch,
        shift: selectedStaff.shift,
        consumptionType,
        reason,
        recordedByManagerId: user.id,
        recordedByManagerName: user.name,
        menuItems,
        items: stockModule.items,
        lines,
        existingNumbers: stockModule.staffConsumptions.map((row) => row.consumptionNumber)
      });
      const result = postStaffConsumptionDocument({
        document: draft,
        menuItems,
        items: stockModule.items,
        recipes: stockModule.recipes,
        ledger: stockModule.ledger,
        lots: stockModule.lots,
        settings: stockModule.settings,
        postedBy: user.name
      });
      stockModule.setLedger(result.ledger);
      stockModule.saveLots(result.lots);
      stockModule.saveStaffConsumption(result.document);
      sendConsumptionToStations(result.document);
      showSuccess(t("Posted, sent to stations, and Bono ready under staff name.", "ተለጠፈ፣ ወደ ጣቢያዎች ተልኳል፣ ቦኖ በሰራተኛ ስም ዝግጁ ነው።"), result.document.consumptionNumber);
      resetForm();
      setTab("history");
    } catch (error) {
      showError(t("Could not save staff consumption.", "የሰራተኞች ፍጆታ ማስቀመጥ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  function handleApproveConsumption(document) {
    try {
      const result = postStaffConsumptionDocument({
        document,
        menuItems,
        items: stockModule.items,
        recipes: stockModule.recipes,
        ledger: stockModule.ledger,
        lots: stockModule.lots,
        settings: stockModule.settings,
        postedBy: user.name
      });
      stockModule.setLedger(result.ledger);
      stockModule.saveLots(result.lots);
      stockModule.saveStaffConsumption(result.document);
      sendConsumptionToStations(result.document);
      showSuccess(t("Consumption posted and sent to stations.", "ፍጆታ ተለጠፈ እና ወደ ጣቢያዎች ተልኳል።"), result.document.consumptionNumber);
      if (viewDoc?.id === document.id) setViewDoc(result.document);
    } catch (error) {
      showError(t("Could not approve consumption.", "ፍጆታ ማጽደቅ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  function handleRejectConsumption() {
    if (!rejectDoc || !rejectionReason.trim()) {
      showError(t("Rejection reason is required.", "የውድቅ ምክንያት ያስፈልጋል።"));
      return;
    }
    try {
      const next = rejectStaffConsumptionDocument({
        document: rejectDoc,
        rejectedBy: user.name,
        rejectionReason: rejectionReason.trim()
      });
      stockModule.saveStaffConsumption(next);
      showSuccess(t("Consumption rejected.", "ፍጆታ ውድቅ ሆኗል።"), next.consumptionNumber);
      setRejectDoc(null);
      setRejectionReason("");
      if (viewDoc?.id === rejectDoc.id) setViewDoc(next);
    } catch (error) {
      showError(t("Could not reject consumption.", "ፍጆታ ውድቅ ማድረግ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  function handleSubmitBreakage(postImmediately) {
    if (!selectedStaff) {
      showError(t("Select a staff member.", "ሰራተኛ ይምረጡ።"));
      return;
    }
    if (!breakageItem) {
      showError(t("Select the broken stock item.", "የተሰበረውን ክምችት እቃ ይምረጡ።"));
      return;
    }
    try {
      const draft = createStaffBreakageDocument({
        staffMemberId: selectedStaff.id,
        staffMemberName: selectedStaff.name,
        employeeId: selectedStaff.employeeId,
        department: selectedStaff.department,
        role: selectedStaff.role,
        branch: selectedStaff.branch,
        submittedById: user.id,
        submittedByName: user.name,
        location: breakageLocation,
        item: breakageItem,
        quantity: Number(breakageQuantity),
        unit: breakageItem.baseUnit,
        reason: breakageReason,
        notes: breakageNotes,
        chargeToStaff,
        existingNumbers: stockModule.staffBreakages.map((row) => row.breakageNumber)
      });
      if (!postImmediately) {
        stockModule.saveStaffBreakage(draft);
        showSuccess(t("Breakage voucher submitted for approval.", "የመሰባበር ቫውቸር ለማጽደቅ ተልኳል።"), draft.breakageNumber);
        resetBreakageForm();
        setTab("history");
        return;
      }
      const result = postStaffBreakageDocument({
        document: draft,
        items: stockModule.items,
        ledger: stockModule.ledger,
        postedBy: user.name
      });
      stockModule.setLedger(result.ledger);
      stockModule.saveStaffBreakage(result.document);
      showSuccess(t("Breakage voucher posted.", "የመሰባበር ቫውቸር ተለጠፈ።"), result.document.breakageNumber);
      resetBreakageForm();
      setTab("history");
    } catch (error) {
      showError(t("Could not save breakage voucher.", "የመሰባበር ቫውቸር ማስቀመጥ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  function handleApproveBreakage(document) {
    try {
      const result = postStaffBreakageDocument({
        document,
        items: stockModule.items,
        ledger: stockModule.ledger,
        postedBy: user.name
      });
      stockModule.setLedger(result.ledger);
      stockModule.saveStaffBreakage(result.document);
      showSuccess(t("Breakage approved.", "መሰባበር ጸድቋል።"), result.document.breakageNumber);
      if (viewBreakage?.id === document.id) setViewBreakage(result.document);
    } catch (error) {
      showError(t("Could not approve breakage.", "መሰባበር ማጽደቅ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  function handleRejectBreakage() {
    if (!rejectBreakage || !rejectionReason.trim()) {
      showError(t("Rejection reason is required.", "የውድቅ ምክንያት ያስፈልጋል።"));
      return;
    }
    try {
      const next = rejectStaffBreakageDocument({
        document: rejectBreakage,
        rejectedBy: user.name,
        rejectionReason: rejectionReason.trim()
      });
      stockModule.saveStaffBreakage(next);
      showSuccess(t("Breakage rejected.", "መሰባበር ውድቅ ሆኗል።"), next.breakageNumber);
      setRejectBreakage(null);
      setRejectionReason("");
      if (viewBreakage?.id === rejectBreakage.id) setViewBreakage(next);
    } catch (error) {
      showError(t("Could not reject breakage.", "መሰባበር ውድቅ ማድረግ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  function handleReverse() {
    if (!reverseDoc || !reversalReason.trim()) {
      showError(t("Reversal reason is required.", "የመመለስ ምክንያት ያስፈልጋል።"));
      return;
    }
    try {
      const result = reverseStaffConsumptionDocument({
        document: reverseDoc,
        ledger: stockModule.ledger,
        reversedBy: user.name,
        reversalReason: reversalReason.trim()
      });
      stockModule.setLedger(result.ledger);
      stockModule.saveCancellationReversal(result.reversalVoucher);
      stockModule.saveStaffConsumption(result.document);
      stockModule.saveStaffConsumption(result.reversalDocument);
      showSuccess(t("Staff consumption reversed.", "የሰራተኞች ፍጆታ ተመለሰ።"), result.reversalDocument.consumptionNumber);
      setReverseDoc(null);
      setReversalReason("");
      if (viewDoc?.id === reverseDoc.id) setViewDoc(result.document);
    } catch (error) {
      showError(t("Could not reverse record.", "መመለስ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  function handleReverseBreakage() {
    if (!reverseBreakage || !reversalReason.trim()) {
      showError(t("Reversal reason is required.", "የመመለስ ምክንያት ያስፈልጋል።"));
      return;
    }
    try {
      const result = reverseStaffBreakageDocument({
        document: reverseBreakage,
        ledger: stockModule.ledger,
        reversedBy: user.name,
        reversalReason: reversalReason.trim()
      });
      stockModule.setLedger(result.ledger);
      stockModule.saveCancellationReversal(result.reversalVoucher);
      stockModule.saveStaffBreakage(result.document);
      showSuccess(t("Breakage reversed.", "መሰባበር ተመለሰ።"), result.document.breakageNumber);
      setReverseBreakage(null);
      setReversalReason("");
      if (viewBreakage?.id === reverseBreakage.id) setViewBreakage(result.document);
    } catch (error) {
      showError(t("Could not reverse breakage.", "መሰባበር መመለስ አልተሳካም።"), error instanceof Error ? error.message : String(error));
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full min-w-0 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: "Staff Consumption", action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: user.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "teff", children: [
        todayTotals.count,
        " ",
        t("posted today", "ዛሬ የተለጠፉ")
      ] }),
      pendingCount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "ember", children: [
        pendingCount,
        " ",
        t("pending", "በመጠባበቅ")
      ] }) : null
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Today's posted", value: String(todayTotals.count), icon: "ClipboardList", tone: "ember" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Pending (breakage / legacy)", value: String(pendingCount), icon: "Clock" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Today's internal cost", value: formatETB(todayTotals.cost, lang), icon: "Wallet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Revenue", value: formatETB(0, lang), icon: "Receipt" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabButton, { active: tab === "record", onClick: () => setTab("record"), icon: Utensils, children: t("My consumption", "የእኔ ፍጆታ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabButton, { active: tab === "breakage", onClick: () => setTab("breakage"), icon: GlassWater, children: t("Breakage", "መሰባበር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabButton, { active: tab === "history", onClick: () => setTab("history"), icon: History, children: [
        t("History", "ታሪክ"),
        pendingCount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "ember", children: pendingCount }) : null
      ] }),
      isManager ? /* @__PURE__ */ jsxRuntimeExports.jsx(TabButton, { active: tab === "reports", onClick: () => setTab("reports"), icon: ChartColumn, children: t("Reports", "ሪፖርቶች") }) : null
    ] }),
    tab === "record" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full min-w-0 space-y-6 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-lg border border-border/80 bg-muted/20 px-3 py-2 text-sm text-muted-foreground", children: t("Posts stock immediately, sends items to stations, and prints Bono under the staff member who will use the items.", "ክምችት ወዲያውኑ ይለጠፋል፣ እቃዎች ወደ ጣቢያዎች ይላካሉ፣ ቦኖም በሚጠቀሙት ሰራተኛ ስም ይታተማል።") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3 rounded-xl border border-border/80 bg-muted/10 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-full bg-ember/15 text-xs font-semibold text-ember", children: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Staff member", "ሰራተኛ") })
        ] }),
        isManager ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: staffMemberId, onValueChange: setStaffMemberId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("Select staff member", "ሰራተኛ ይምረጡ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            staffDirectory.length === 0 && selfStaff ? /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: selfStaff.id, children: selfStaff.name }) : null,
            staffDirectory.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: member.id, children: member.name }, member.id))
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium", children: selectedStaff?.name ?? user.name }),
        selectedStaff ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: selectedStaff.department || t("General", "አጠቃላይ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: selectedStaff.role || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: selectedStaff.shift || t("No shift", "ሽፍት የለም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: selectedStaff.branch })
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3 rounded-xl border border-border/80 bg-muted/10 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-full bg-ember/15 text-xs font-semibold text-ember", children: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Type & reason", "አይነት እና ምክንያት") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: STAFF_CONSUMPTION_TYPES.map((value) => {
          const selected = consumptionType === value;
          return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setConsumptionType(value), className: `rounded-full border px-3.5 py-2 text-sm transition-colors ${selected ? "border-ember bg-ember text-white shadow-sm" : "border-border bg-background hover:border-ember/40 hover:bg-ember/5"}`, children: value }, value);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: reason, onChange: (e) => setReason(e.target.value), placeholder: t("Why? e.g. staff meal on shift", "ለምን? ለምሳሌ በሽፍት ላይ ምግብ"), className: "h-12" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4 rounded-xl border border-border/80 bg-muted/10 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-full bg-ember/15 text-xs font-semibold text-ember", children: "3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("What was consumed?", "ምን ተጠቀመ?") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: addDraftLine, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
            t("Add item", "እቃ ጨምር")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: menuSearch, onChange: (e) => setMenuSearch(e.target.value), placeholder: t("Search by menu name or category…", "በሜኑ ስም ወይም ክፍል ይፈልጉ…"), className: "h-12 pl-9" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: draftLines.map((line, index) => {
          const menuItem = menuItems.find((item) => item.id === line.menuItemId);
          const variants = menuItem ? defaultServingVariantsForMenuItem(menuItem) : ["Plate"];
          const step = menuItem ? quantityStepForMenuItem(menuItem) : 1;
          const qtyNum = Number(line.quantity) || 0;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/15 p-3 sm:p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [
                t("Item", "እቃ"),
                " ",
                index + 1
              ] }),
              draftLines.length > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "ghost", size: "sm", className: "h-8 text-destructive", onClick: () => removeDraftLine(index), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }),
                t("Remove", "አስወግድ")
              ] }) : null
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 lg:grid-cols-12", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 lg:col-span-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: t("Menu item", "ሜኑ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: line.menuItemId, onValueChange: (value) => updateDraftLine(index, {
                  menuItemId: value
                }), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-11", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("Choose menu item", "ሜኑ ይምረጡ") }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: filteredMenuCategories.map((category) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1.5 text-xs font-semibold text-muted-foreground", children: category }),
                    filteredMenuItems.filter((item) => item.category === category).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: item.id, children: item.name_en }, item.id))
                  ] }, category)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 lg:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: t("Serving", "አገልገሎት") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: variants.map((variant) => {
                  const selected = line.unitLabel === variant;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => updateDraftLine(index, {
                    unitLabel: variant
                  }), className: `rounded-md border px-2.5 py-2 text-xs sm:text-sm transition-colors ${selected ? "border-ember bg-ember/10 font-medium text-ember" : "border-border bg-background hover:bg-muted"}`, children: variant }, variant);
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 lg:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: t("Quantity", "ብዛት") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-11 items-center overflow-hidden rounded-md border border-input bg-background", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "grid h-full w-11 place-items-center border-r border-input hover:bg-muted", onClick: () => updateDraftLine(index, {
                    quantity: String(Math.max(0, Math.round((qtyNum - step) * 1e3) / 1e3))
                  }), "aria-label": t("Decrease", "ቀንስ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-4" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", min: 0, step, value: line.quantity, onChange: (e) => updateDraftLine(index, {
                    quantity: e.target.value
                  }), className: "h-full border-0 shadow-none focus-visible:ring-0 text-center" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "grid h-full w-11 place-items-center border-l border-input hover:bg-muted", onClick: () => updateDraftLine(index, {
                    quantity: String(Math.round((qtyNum + step) * 1e3) / 1e3)
                  }), "aria-label": t("Increase", "ጨምር"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 lg:col-span-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: t("Station", "ጣቢያ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: line.station, onValueChange: (value) => updateDraftLine(index, {
                  station: value
                }), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-11", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STAFF_CONSUMPTION_STATIONS.map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: station, children: station }, station)) })
                ] })
              ] })
            ] })
          ] }, index);
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky bottom-0 z-10 -mx-4 flex flex-col gap-3 border-t border-border bg-card/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:flex-row sm:items-center sm:justify-between sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          t("By", "በ"),
          ": ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: user.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "·" }),
          t("Cost", "ወጪ"),
          ": ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatETB(previewCost, lang) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "·" }),
          t("Revenue", "ገቢ"),
          ": ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formatETB(0, lang) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", className: "h-11 px-5", onClick: resetForm, children: t("Clear", "አጽዳ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", className: "h-11 px-6", onClick: handleSubmitConsumption, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
            t("Send to stations & print Bono", "ወደ ጣቢያዎች ላክ እና ቦኖ አትም")
          ] })
        ] })
      ] })
    ] }),
    tab === "breakage" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full min-w-0 space-y-6 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3 rounded-xl border border-border/80 bg-muted/10 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-full bg-ember/15 text-xs font-semibold text-ember", children: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Staff member", "ሰራተኛ") })
        ] }),
        isManager ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: staffMemberId, onValueChange: setStaffMemberId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("Select staff member", "ሰራተኛ ይምረጡ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: staffDirectory.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: member.id, children: member.name }, member.id)) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium", children: selectedStaff?.name ?? user.name }),
        selectedStaff ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: selectedStaff.department || t("General", "አጠቃላይ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: selectedStaff.role || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: selectedStaff.branch })
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3 rounded-xl border border-border/80 bg-muted/10 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-7 place-items-center rounded-full bg-ember/15 text-xs font-semibold text-ember", children: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Broken item", "የተሰበረ እቃ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Stock item", "የክምችት እቃ"), className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: breakageItemId, onValueChange: setBreakageItemId, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("Select glass, plate, bottle…", "ብርጭቆ፣ ሳህን፣ ጠርሙስ ይምረጡ…") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: breakageItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: item.id, children: [
              item.name,
              " · ",
              item.category
            ] }, item.id)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Location", "ቦታ"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: breakageLocation, onValueChange: (value) => setBreakageLocation(value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STOCK_LOCATIONS.map((location) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: location, children: location }, location)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Quantity", "ብዛት"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", min: "0.001", step: "1", className: "h-12", value: breakageQuantity, onChange: (e) => setBreakageQuantity(e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Reason", "ምክንያት"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: breakageReason, onValueChange: (value) => setBreakageReason(value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STAFF_BREAKAGE_REASONS.map((reasonOption) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: reasonOption, children: reasonOption }, reasonOption)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Notes", "ማስታወሻ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { className: "h-12", value: breakageNotes, onChange: (e) => setBreakageNotes(e.target.value), placeholder: t("Optional details", "ተጨማሪ ዝርዝር") }) })
        ] }),
        breakageItem ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
            t("Unit", "መለኪያ"),
            ": ",
            breakageItem.baseUnit
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
            t("On hand", "ያለው"),
            ": ",
            breakageBalance?.availableQuantity ?? 0,
            " ",
            breakageItem.baseUnit
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
            t("Cost", "ወጪ"),
            ": ",
            formatETB(Number(breakageQuantity || 0) * breakageItem.purchasePrice, lang)
          ] })
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4 rounded border-border", checked: chargeToStaff, onChange: (e) => setChargeToStaff(e.target.checked) }),
          t("Charge this breakage to the staff member", "ይህ መሰባበር በሰራተኛው ላይ ይከፈል")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky bottom-0 z-10 -mx-4 flex flex-col gap-3 border-t border-border bg-card/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:flex-row sm:items-center sm:justify-between sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          t("By", "በ"),
          ": ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: user.name }),
          breakageItem ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "·" }),
            t("Write-off", "መሰረዝ"),
            ":",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatETB(Number(breakageQuantity || 0) * breakageItem.purchasePrice, lang) })
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", className: "h-11 px-5", onClick: resetBreakageForm, children: t("Clear", "አጽዳ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", className: "h-11 px-6", onClick: () => handleSubmitBreakage(false), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
            t("Submit for approval", "ለማጽደቅ ላክ")
          ] }),
          isManager ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", className: "h-11 px-6", onClick: () => handleSubmitBreakage(true), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }),
            t("Post now", "አሁን ለጥፍ")
          ] }) : null
        ] })
      ] })
    ] }),
    tab === "history" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      isManager && pendingCount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: t("Pending (breakage / legacy consumption)", "በመጠባበቅ (መሰባበር / የድሮ ፍጆታ)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "ember", children: pendingCount })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          pendingConsumptions.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
                doc.consumptionNumber,
                " · ",
                doc.staffMemberName
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                doc.consumptionType,
                " · ",
                doc.lines.map((line) => line.menuItemName).join(", ")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", onClick: () => handleApproveConsumption(doc), children: t("Post & print Bono", "ለጥፍ እና ቦኖ አትም") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", variant: "outline", onClick: () => {
                setRejectDoc(doc);
                setRejectionReason("");
              }, children: t("Reject", "ውድቅ") })
            ] })
          ] }, doc.id)),
          pendingBreakages.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
                doc.breakageNumber,
                " · ",
                doc.staffMemberName
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                doc.quantity,
                " ",
                doc.unit,
                " ",
                doc.itemName,
                " · ",
                doc.reason
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", onClick: () => handleApproveBreakage(doc), children: t("Approve", "አጽድቅ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", variant: "outline", onClick: () => {
                setRejectBreakage(doc);
                setRejectionReason("");
              }, children: t("Reject", "ውድቅ") })
            ] })
          ] }, doc.id))
        ] })
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: t("Consumption records", "የፍጆታ መዝገቦች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
            visibleConsumptions.length,
            " ",
            t("records", "መዝገቦች")
          ] })
        ] }),
        visibleConsumptions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("No staff consumption recorded yet.", "እስካሁን የሰራተኞች ፍጆታ አልተመዘገበም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Reference", "ማጣቀሻ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Date", "ቀን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Staff", "ሰራተኛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Type", "አይነት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Items", "እቃዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Cost", "ወጪ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Status", "ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: t("Actions", "እርምጃዎች") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: visibleConsumptions.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: doc.consumptionNumber }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatDateTime$1(doc.recordedAt, {}, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: doc.staffMemberName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: doc.department })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: doc.consumptionType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: doc.lines.map((line) => line.menuItemName).join(", ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatETB(doc.totalInventoryCost, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: statusTone(doc.status), children: doc.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => setViewDoc(doc), children: t("View", "እይ") }),
              isManager && doc.status === "Submitted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => handleApproveConsumption(doc), children: t("Post & print Bono", "ለጥፍ እና ቦኖ አትም") }) : null,
              doc.status === "Posted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => sendConsumptionToStations(doc), children: t("Print Bono", "ቦኖ አትም") }) : null,
              isManager && doc.status === "Posted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "sm", className: "text-destructive", onClick: () => {
                setReverseDoc(doc);
                setReversalReason("");
              }, children: t("Reverse", "መለስ") }) : null
            ] }) })
          ] }, doc.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: t("Breakage vouchers", "የመሰባበር ቫውቸሮች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
            visibleBreakages.length,
            " ",
            t("records", "መዝገቦች")
          ] })
        ] }),
        visibleBreakages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("No staff breakage recorded yet.", "እስካሁን የሰራተኛ መሰባበር አልተመዘገበም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Reference", "ማጣቀሻ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Date", "ቀን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Staff", "ሰራተኛ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Item", "እቃ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Qty", "ብዛት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Cost", "ወጪ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Charge", "ክፍያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Status", "ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: t("Actions", "እርምጃዎች") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: visibleBreakages.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: doc.breakageNumber }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatDateTime$1(doc.recordedAt, {}, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: doc.staffMemberName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: doc.location })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: doc.itemName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
              doc.quantity,
              " ",
              doc.unit
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: formatETB(doc.totalCost, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: doc.chargeToStaff ? t("Staff", "ሰራተኛ") : t("House", "ቤት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: statusTone(doc.status), children: doc.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => setViewBreakage(doc), children: t("View", "እይ") }),
              isManager && doc.status === "Submitted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => handleApproveBreakage(doc), children: t("Approve", "አጽድቅ") }) : null,
              isManager && doc.status === "Posted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "sm", className: "text-destructive", onClick: () => {
                setReverseBreakage(doc);
                setReversalReason("");
              }, children: t("Reverse", "መለስ") }) : null
            ] }) })
          ] }, doc.id)) })
        ] }) })
      ] })
    ] }),
    tab === "reports" && isManager && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("From", "ከ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "date", value: reportFrom, onChange: (e) => setReportFrom(e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("To", "እስከ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "date", value: reportTo, onChange: (e) => setReportTo(e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Staff", "ሰራተኛ"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: reportStaffId, onValueChange: setReportStaffId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ALL_FILTER, children: t("All staff", "ሁሉም ሰራተኞች") }),
            staffDirectory.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: member.id, children: member.name }, member.id))
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Department", "ክፍል"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: reportDepartment, onValueChange: setReportDepartment, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ALL_FILTER, children: t("All departments", "ሁሉም ክፍሎች") }),
            departments.map((dept) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: dept, children: dept }, dept))
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Station", "ጣቢያ"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: reportStation, onValueChange: setReportStation, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ALL_FILTER, children: t("All stations", "ሁሉም ጣቢያዎች") }),
            STAFF_CONSUMPTION_STATIONS.map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: station, children: station }, station))
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Consumption type", "የፍጆታ አይነት"), className: "sm:col-span-2 lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: reportType, onValueChange: setReportType, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ALL_FILTER, children: t("All types", "ሁሉም አይነቶች") }),
            STAFF_CONSUMPTION_TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: type, children: type }, type))
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Report lines", value: String(reportSummary.lines), icon: "List" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Staff covered", value: String(reportSummary.staffCount), icon: "Users" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Internal cost", value: formatETB(reportSummary.cost, lang), icon: "Wallet", tone: "ember" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: reportRows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("No staff consumption in this period.", "በዚህ ጊዜ የሰራተኞች ፍጆታ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Date", "ቀን") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Reference", "ማጣቀሻ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Staff", "ሰራተኛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Department", "ክፍል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Item", "እቃ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Serving", "አገልገሎት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Qty", "ብዛት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Station", "ጣቢያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Recorded by", "የመዘገበው") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: t("Cost", "ወጪ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: reportRows.map((row, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.date }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs", children: row.referenceNo }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.staffMemberName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.department }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.itemName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.unitLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.quantity }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.station }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: row.recordedBy }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: formatETB(row.inventoryCost, lang) })
        ] }, `${row.referenceNo}-${row.itemName}-${index}`)) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: viewDoc != null, onOpenChange: (open) => !open && setViewDoc(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContent, { className: "max-w-2xl max-h-[90vh] overflow-y-auto", children: viewDoc ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: viewDoc.consumptionNumber }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
          viewDoc.staffMemberName,
          " · ",
          formatDateTime$1(viewDoc.recordedAt, {}, lang)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 text-sm sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Employee ID", "የሰራተኛ መለያ"),
            ": "
          ] }),
          viewDoc.employeeId
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Department", "ክፍል"),
            ": "
          ] }),
          viewDoc.department
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Role", "ሚና"),
            ": "
          ] }),
          viewDoc.role
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Branch", "ቅርንጫፍ"),
            ": "
          ] }),
          viewDoc.branch
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Type", "አይነት"),
            ": "
          ] }),
          viewDoc.consumptionType
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Status", "ሁኔታ"),
            ": "
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: statusTone(viewDoc.status), children: viewDoc.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Submitted by", "ያቀረበው"),
            ": "
          ] }),
          viewDoc.submittedByName ?? viewDoc.recordedByManagerName
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Reason", "ምክንያት"),
            ": "
          ] }),
          viewDoc.reason
        ] }),
        viewDoc.notes ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Notes", "ማስታወሻ"),
            ": "
          ] }),
          viewDoc.notes
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Revenue", "ገቢ"),
            ": "
          ] }),
          formatETB(0, lang)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Inventory cost", "የክምችት ወጪ"),
            ": "
          ] }),
          formatETB(viewDoc.totalInventoryCost, lang)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Item", "እቃ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Serving", "አገልገሎት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Qty", "ብዛት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Deduction", "ቅነሳ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: t("Station", "ጣቢያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: t("Cost", "ወጪ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: viewDoc.lines.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: line.menuItemName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: line.unitLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: line.quantity }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
            line.deductionQuantity,
            " ",
            line.deductionUnit
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: line.station }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: formatETB(line.inventoryCost, lang) })
        ] }, line.id)) })
      ] }),
      viewDoc.status === "Posted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DialogFooter, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", onClick: () => sendConsumptionToStations(viewDoc), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
        t("Print Bono", "ቦኖ አትም")
      ] }) }) : null
    ] }) : null }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: reverseDoc != null, onOpenChange: (open) => !open && setReverseDoc(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: t("Reverse staff consumption", "የሰራተኞች ፍጆታ መመለስ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: reverseDoc ? t(`Reverse ${reverseDoc.consumptionNumber} for ${reverseDoc.staffMemberName}. Posted records cannot be edited — only reversed.`, `${reverseDoc.consumptionNumber} ለ ${reverseDoc.staffMemberName} መመለስ። የተለጠፉ መዝገቦች ሊቀየር አይችሉም — ተመልሰው ይቀራል።`) : null })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Reversal reason", "የመመለስ ምክንያት"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: reversalReason, onChange: (e) => setReversalReason(e.target.value), placeholder: t("Required", "አስፈላጊ") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: () => setReverseDoc(null), children: t("Cancel", "ይቅር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "destructive", onClick: handleReverse, children: t("Confirm reversal", "መመለስ አረጋግጥ") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: viewBreakage != null, onOpenChange: (open) => !open && setViewBreakage(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContent, { className: "max-w-lg", children: viewBreakage ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: viewBreakage.breakageNumber }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
          viewBreakage.staffMemberName,
          " · ",
          formatDateTime$1(viewBreakage.recordedAt, {}, lang)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 text-sm sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Item", "እቃ"),
            ": "
          ] }),
          viewBreakage.itemName
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Qty", "ብዛት"),
            ": "
          ] }),
          viewBreakage.quantity,
          " ",
          viewBreakage.unit
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Location", "ቦታ"),
            ": "
          ] }),
          viewBreakage.location
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Status", "ሁኔታ"),
            ": "
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: statusTone(viewBreakage.status), children: viewBreakage.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Reason", "ምክንያት"),
            ": "
          ] }),
          viewBreakage.reason
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Charge", "ክፍያ"),
            ": "
          ] }),
          viewBreakage.chargeToStaff ? t("Staff", "ሰራተኛ") : t("House", "ቤት")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Cost", "ወጪ"),
            ": "
          ] }),
          formatETB(viewBreakage.totalCost, lang)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Submitted by", "ያቀረበው"),
            ": "
          ] }),
          viewBreakage.submittedByName
        ] }),
        viewBreakage.notes ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Notes", "ማስታወሻ"),
            ": "
          ] }),
          viewBreakage.notes
        ] }) : null,
        viewBreakage.rejectionReason ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            t("Rejection", "ውድቅ"),
            ": "
          ] }),
          viewBreakage.rejectionReason
        ] }) : null
      ] })
    ] }) : null }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: rejectDoc != null || rejectBreakage != null, onOpenChange: (open) => {
      if (!open) {
        setRejectDoc(null);
        setRejectBreakage(null);
        setRejectionReason("");
      }
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: t("Reject request", "ጥያቄ ውድቅ አድርግ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: rejectDoc ? t(`Reject ${rejectDoc.consumptionNumber} for ${rejectDoc.staffMemberName}.`, `${rejectDoc.consumptionNumber} ለ ${rejectDoc.staffMemberName} ውድቅ።`) : rejectBreakage ? t(`Reject ${rejectBreakage.breakageNumber} for ${rejectBreakage.staffMemberName}.`, `${rejectBreakage.breakageNumber} ለ ${rejectBreakage.staffMemberName} ውድቅ።`) : null })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Rejection reason", "የውድቅ ምክንያት"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: rejectionReason, onChange: (e) => setRejectionReason(e.target.value), placeholder: t("Required", "አስፈላጊ") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: () => {
          setRejectDoc(null);
          setRejectBreakage(null);
        }, children: t("Cancel", "ይቅር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "destructive", onClick: rejectDoc ? handleRejectConsumption : handleRejectBreakage, children: t("Confirm reject", "ውድቅ አረጋግጥ") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: reverseBreakage != null, onOpenChange: (open) => {
      if (!open) setReverseBreakage(null);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: t("Reverse staff breakage", "የሰራተኛ መሰባበር መመለስ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: reverseBreakage ? t(`Reverse ${reverseBreakage.breakageNumber} for ${reverseBreakage.staffMemberName}.`, `${reverseBreakage.breakageNumber} ለ ${reverseBreakage.staffMemberName} መመለስ።`) : null })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("Reversal reason", "የመመለስ ምክንያት"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: reversalReason, onChange: (e) => setReversalReason(e.target.value), placeholder: t("Required", "አስፈላጊ") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: () => setReverseBreakage(null), children: t("Cancel", "ይቅር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "destructive", onClick: handleReverseBreakage, children: t("Confirm reversal", "መመለስ አረጋግጥ") })
      ] })
    ] }) }),
    ticketPreview ? /* @__PURE__ */ jsxRuntimeExports.jsx(StationTicketPreviewDialog, { view: ticketPreview, onClose: () => setTicketPreview(null) }) : null
  ] });
}
export {
  StaffConsumptionPage as component
};
