import { cQ as CENTRAL_STOCK_LOCATIONS } from "./router-Vb911OjB.mjs";
const BRANCHES_MODULE_KEY = "restaurant-branches";
const BRANCHES_CACHE_KEY = "ethio_plate_branches_cache";
const DEFAULT_BRANCH_ADJUSTMENTS = {
  inventoryStore: "Store 1"
};
function branchRecordId(name) {
  return `br-${name.trim().toLowerCase().replace(/\s+/g, "-") || "branch"}`;
}
function defaultBranchAdjustments(partial) {
  const store = partial?.inventoryStore && CENTRAL_STOCK_LOCATIONS.includes(partial.inventoryStore) ? partial.inventoryStore : DEFAULT_BRANCH_ADJUSTMENTS.inventoryStore;
  const vat = partial?.vatRateOverride == null || Number.isNaN(Number(partial.vatRateOverride)) ? null : Math.max(0, Math.min(100, Number(partial.vatRateOverride)));
  const service = partial?.serviceChargeRateOverride == null || Number.isNaN(Number(partial.serviceChargeRateOverride)) ? null : Math.max(0, Math.min(100, Number(partial.serviceChargeRateOverride)));
  return {
    receiptPrefix: (partial?.receiptPrefix ?? "").trim().toUpperCase().slice(0, 8),
    vatRateOverride: vat,
    serviceChargeRateOverride: service,
    inventoryStore: store,
    shareMenuWithHq: partial?.shareMenuWithHq !== false,
    shareInventoryWithHq: partial?.shareInventoryWithHq !== false,
    useBranchPrinter: partial?.useBranchPrinter !== false,
    opsNotes: (partial?.opsNotes ?? "").trim().slice(0, 500)
  };
}
function defaultBranchRecord(name, extras) {
  const trimmed = name.trim() || "Main";
  return {
    id: branchRecordId(trimmed),
    name: trimmed,
    code: (extras?.code ?? trimmed.slice(0, 4)).trim().toUpperCase() || "MAIN",
    city: extras?.city?.trim() ?? "",
    address: extras?.address?.trim() ?? "",
    phone: extras?.phone?.trim() ?? "",
    timezone: extras?.timezone?.trim() || "Africa/Addis_Ababa",
    active: extras?.active !== false,
    isHeadquarters: extras?.isHeadquarters === true,
    adjustments: defaultBranchAdjustments(extras?.adjustments),
    updatedAtIso: extras?.updatedAtIso ?? (/* @__PURE__ */ new Date()).toISOString(),
    updatedBy: extras?.updatedBy
  };
}
function normalizeBranchRecord(value, fallbackName = "Main") {
  const base = defaultBranchRecord(fallbackName);
  if (!value || typeof value !== "object") return base;
  const row = value;
  const name = typeof row.name === "string" && row.name.trim() ? row.name.trim() : base.name;
  return {
    id: typeof row.id === "string" && row.id.trim() ? row.id : branchRecordId(name),
    name,
    code: typeof row.code === "string" && row.code.trim() ? row.code.trim().toUpperCase().slice(0, 8) : base.code,
    city: typeof row.city === "string" ? row.city.trim() : "",
    address: typeof row.address === "string" ? row.address.trim() : "",
    phone: typeof row.phone === "string" ? row.phone.trim() : "",
    timezone: typeof row.timezone === "string" && row.timezone.trim() ? row.timezone.trim() : base.timezone,
    active: row.active !== false,
    isHeadquarters: row.isHeadquarters === true,
    adjustments: defaultBranchAdjustments(row.adjustments),
    updatedAtIso: typeof row.updatedAtIso === "string" && row.updatedAtIso ? row.updatedAtIso : base.updatedAtIso,
    updatedBy: typeof row.updatedBy === "string" ? row.updatedBy : void 0
  };
}
function upsertBranchRecord(records, next) {
  const normalized = normalizeBranchRecord(next, next.name);
  let list = records.map((row) => normalizeBranchRecord(row, row.name));
  if (normalized.isHeadquarters) {
    list = list.map(
      (row) => row.id === normalized.id ? row : { ...row, isHeadquarters: false }
    );
  }
  const exists = list.some((row) => row.id === normalized.id);
  return exists ? list.map((row) => row.id === normalized.id ? normalized : row) : [...list, normalized];
}
function ensureSeedBranches(records, seed) {
  if (records.length > 0) return records.map((row) => normalizeBranchRecord(row, row.name));
  const name = seed?.name?.trim() || "Main";
  return [
    defaultBranchRecord(name, {
      address: seed?.address,
      phone: seed?.phone,
      timezone: seed?.timezone,
      isHeadquarters: true,
      active: true
    })
  ];
}
function activeBranchNames(records) {
  return records.filter((row) => row.active).map((row) => row.name).sort((a, b) => a.localeCompare(b));
}
function cacheBranches(records) {
  if (typeof window === "undefined") return;
  const normalized = records.map((row) => normalizeBranchRecord(row, row.name));
  window.localStorage.setItem(BRANCHES_CACHE_KEY, JSON.stringify(normalized));
}
function loadCachedBranches() {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(BRANCHES_CACHE_KEY) ?? "null");
    if (!Array.isArray(parsed)) return [];
    return parsed.map((row) => normalizeBranchRecord(row));
  } catch {
    return [];
  }
}
function validateBranchRecord(draft, existing) {
  const errors = [];
  if (!draft.name.trim()) errors.push("Branch name is required.");
  if (!draft.code.trim()) errors.push("Branch code is required.");
  const nameKey = draft.name.trim().toLowerCase();
  const codeKey = draft.code.trim().toLowerCase();
  if (existing.some((row) => row.id !== draft.id && row.name.trim().toLowerCase() === nameKey)) {
    errors.push("Another branch already uses this name.");
  }
  if (existing.some((row) => row.id !== draft.id && row.code.trim().toLowerCase() === codeKey)) {
    errors.push("Another branch already uses this code.");
  }
  const vat = draft.adjustments.vatRateOverride;
  if (vat != null && (vat < 0 || vat > 100)) errors.push("VAT override must be between 0 and 100.");
  const service = draft.adjustments.serviceChargeRateOverride;
  if (service != null && (service < 0 || service > 100)) {
    errors.push("Service charge override must be between 0 and 100.");
  }
  return errors;
}
export {
  BRANCHES_MODULE_KEY as B,
  activeBranchNames as a,
  branchRecordId as b,
  cacheBranches as c,
  defaultBranchRecord as d,
  ensureSeedBranches as e,
  loadCachedBranches as l,
  normalizeBranchRecord as n,
  upsertBranchRecord as u,
  validateBranchRecord as v
};
