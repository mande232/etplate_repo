/**
 * Seed opening stock for the bar menu (Main Bar + VIP Bar).
 *
 * Step 1 of 2. For every menu item sold from a bar station it:
 *   - creates the stock item if it does not exist yet, with the same id
 *     "Integrate with POS" (Stock page) looks for: stk-<menu item id>;
 *   - posts an OPENING_BALANCE ledger entry at each bar location.
 * It does NOT link menu items to stock. Step 2: once the numbers look right
 * on the Stock page, press "Integrate with POS" there.
 *
 * Writes the same places the app does (module records + inventory tables),
 * through the API, as an Administrator or Branch Manager of the restaurant.
 * Safe to re-run: an item/location already seeded is skipped (ids are fixed).
 *
 * Dry run (default, writes nothing):
 *   SEED_API_URL=https://100.31.224.159.sslip.io SEED_EMAIL=admin@x.com SEED_PASSWORD=... \
 *     node --experimental-strip-types scripts/seed-bar-stock.ts --qty 1000
 * With a POS staff password instead of an email login, leave out SEED_EMAIL
 * (SEED_TENANT = restaurant code, default "default").
 * Write:
 *   ... same ... --qty 1000 --apply
 * Options:
 *   --qty <n>              opening quantity per item and location (default 1000)
 *   --main-qty / --vip-qty  different quantity for Main Bar / VIP Bar
 *   --locations "Main Bar,VIP Bar"   where to seed (default both)
 *   --exclude "test,test item"       menu item names to leave out
 */
import type { MenuItem } from "../src/lib/demo-data.ts";
import { newStockItemForMenuItem, stockIdForMenuItem } from "../src/lib/pos-stock-integration.ts";
import {
  isPosStockDisconnectedMenuItem,
  resolveMenuItemStockItemCandidates,
  resolveMenuStockLocation,
  stationToOperationalLocation,
  type StockLedgerEntry,
  type StockManagedItem,
} from "../src/lib/stock-management.ts";

const BAR_LOCATIONS = ["Main Bar", "VIP Bar"] as const;
type BarLocation = (typeof BAR_LOCATIONS)[number];

// --- options ---------------------------------------------------------------

function arg(name: string) {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}
const apply = process.argv.includes("--apply");
const baseQty = Number(arg("qty") ?? 1000);
const qtyFor: Record<BarLocation, number> = {
  "Main Bar": Number(arg("main-qty") ?? baseQty),
  "VIP Bar": Number(arg("vip-qty") ?? baseQty),
};
const locations = (arg("locations") ?? BAR_LOCATIONS.join(","))
  .split(",")
  .map((value) => value.trim())
  .filter((value): value is BarLocation => (BAR_LOCATIONS as readonly string[]).includes(value));

const API_URL = (process.env.SEED_API_URL ?? "").replace(/\/+$/, "");
// Email + password, or (no SEED_EMAIL) the POS staff password with the restaurant code.
const EMAIL = process.env.SEED_EMAIL ?? "";
const PASSWORD = process.env.SEED_PASSWORD ?? "";
const TENANT = process.env.SEED_TENANT || "default";
/** Same roles as "Integrate with POS" (pos-stock-integration.ts). */
const SEED_ROLES = ["Administrator", "Branch Manager"];

function fail(message: string): never {
  console.error(`\n✖ ${message}`);
  process.exit(1);
}
if (!API_URL || !PASSWORD) {
  fail("Set SEED_API_URL and SEED_PASSWORD (plus SEED_EMAIL, or SEED_TENANT for a staff password).");
}
if (locations.length === 0) fail('--locations must list "Main Bar" and/or "VIP Bar".');
for (const location of locations) {
  const qty = qtyFor[location];
  // Bar stock is counted in bottles: whole numbers only.
  if (!Number.isInteger(qty) || qty <= 0) fail(`Quantity for ${location} must be a whole number above 0.`);
}

// --- API -------------------------------------------------------------------

let token = "";
async function signIn() {
  const res = await fetch(`${API_URL}${EMAIL ? "/auth/login" : "/auth/login/password"}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(EMAIL ? { email: EMAIL, password: PASSWORD } : { password: PASSWORD, tenant: TENANT }),
  });
  const body = (await res.json().catch(() => null)) as
    | { accessToken?: string; user?: { role?: string; name?: string }; message?: string }
    | null;
  if (!res.ok || !body?.accessToken) fail(`Sign-in failed: ${body?.message ?? res.status}`);
  if (!SEED_ROLES.includes(body.user?.role ?? "")) {
    fail(`This account is ${body.user?.role ?? "unknown"}; sign in as an Administrator or Branch Manager.`);
  }
  token = body.accessToken;
  return body.user;
}

async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  const send = () =>
    fetch(`${API_URL}${path}`, {
      method,
      headers: {
        authorization: `Bearer ${token}`,
        ...(body === undefined ? {} : { "content-type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  let res = await send();
  if (res.status === 401) {
    await signIn();
    res = await send();
  }
  const data = (await res.json().catch(() => null)) as (T & { message?: string }) | null;
  if (!res.ok) fail(`${method} ${path} failed (${res.status}): ${data?.message ?? ""}`);
  return data as T;
}

const chunks = <T,>(rows: T[], size: number) =>
  Array.from({ length: Math.ceil(rows.length / size) }, (_, i) => rows.slice(i * size, i * size + size));

// --- data ------------------------------------------------------------------

type MenuRow = {
  id: string;
  name_en: string;
  category: string;
  station: string;
  price?: number | string | null;
  cost?: number | string | null;
  vip_price?: number | string | null;
  vvip_price?: number | string | null;
  stock_sku?: string | null;
};

const num = (value: unknown) => (value === null || value === undefined || value === "" ? undefined : Number(value));

/** Just the fields the stock planning reads (same rules as pos-backend's menuItemFromRow). */
function menuItemFromRow(row: MenuRow): MenuItem {
  const rawSku = row.stock_sku?.trim() || undefined;
  return {
    id: row.id,
    name_en: row.name_en,
    category: row.category,
    station: row.station || "Kitchen",
    price: num(row.price) ?? 0,
    cost: num(row.cost) ?? 0,
    vipPrice: num(row.vip_price),
    vvipPrice: num(row.vvip_price),
    stockSku: rawSku && rawSku !== row.id && rawSku.startsWith("stk-") ? rawSku : undefined,
  } as MenuItem;
}

function barLocationOf(item: MenuItem): BarLocation | null {
  const location =
    resolveMenuStockLocation({
      station: item.station,
      stockDeductionLocation: item.stockDeductionLocation,
      menuCategory: item.category,
    }) ?? stationToOperationalLocation(item.station);
  return (BAR_LOCATIONS as readonly string[]).includes(location ?? "") ? (location as BarLocation) : null;
}

const normalizeName = (value: string) =>
  value.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Ethiopia business day (UTC+3), the day the app files ledger entries under. */
function addisDateKey(date = new Date()) {
  return new Date(date.getTime() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

const locationSlug = (location: BarLocation) => location.toLowerCase().replace(/\s+/g, "-");

// --- main ------------------------------------------------------------------

const user = await signIn();
console.log(`Signed in as ${user?.name ?? EMAIL} at ${API_URL}`);

const { rows: menuRows } = await api<{ rows: MenuRow[] }>("GET", "/catalog/menu-items");
const { rows: moduleRows } = await api<{ rows: { module_key: string; data: unknown }[] }>(
  "GET",
  "/modules/records?keys=stock-items,stock-ledger",
);
const stockItems = moduleRows.filter((r) => r.module_key === "stock-items").map((r) => r.data as StockManagedItem);
const ledger = moduleRows.filter((r) => r.module_key === "stock-ledger").map((r) => r.data as StockLedgerEntry);
const ledgerIds = new Set(ledger.map((entry) => entry.id));

// --exclude "test,Telba fitfit": menu item names (case-insensitive) to leave out.
const excluded = new Set(
  (arg("exclude") ?? "")
    .split(",")
    .map((name) => normalizeName(name))
    .filter(Boolean),
);
const barMenu = menuRows
  .map(menuItemFromRow)
  .filter(
    (item) =>
      !isPosStockDisconnectedMenuItem(item.id, item.name_en) &&
      barLocationOf(item) &&
      !excluded.has(normalizeName(item.name_en)),
  );

if (barMenu.length === 0) fail("No menu items are sold from a bar station (station name containing \"bar\" or \"vip\").");

// Resolve each bar menu item to its stock item exactly as "Integrate with POS" will:
// an existing link/id first, then an exact name match, else a new stk-<menu id>.
const byId = new Map(stockItems.map((item) => [item.id, item]));
const byName = new Map<string, StockManagedItem>();
for (const item of stockItems) {
  const key = normalizeName(item.name);
  if (key && !byName.has(key)) byName.set(key, item);
}

const now = new Date().toISOString();
const toCreate: StockManagedItem[] = [];
const seededItems = new Map<string, { item: StockManagedItem; menuNames: string[]; isNew: boolean }>();

// A menu item already pointing at another item's stock id (e.g. "1liter water"
// → stk-one-liter-water) is resolved last, once that item has been planned:
// otherwise it would get its own duplicate stock item now, and "Integrate with
// POS" would later link it to the other one, leaving the duplicate orphaned.
const pointsElsewhere = (item: MenuItem) =>
  Boolean(item.stockSku && item.stockSku !== stockIdForMenuItem(item.id));
const ordered = [...barMenu.filter((item) => !pointsElsewhere(item)), ...barMenu.filter(pointsElsewhere)];

for (const menuItem of ordered) {
  let stockItem: StockManagedItem | undefined;
  for (const candidate of resolveMenuItemStockItemCandidates(menuItem)) {
    stockItem = byId.get(candidate);
    if (stockItem) break;
  }
  stockItem ??= byName.get(normalizeName(menuItem.name_en));
  let isNew = false;
  if (!stockItem) {
    // Home = the first seeded bar, where its stock is: an empty Store 1 home row
    // would raise a "low stock at Store 1" alert for every bar item.
    stockItem =
      byId.get(stockIdForMenuItem(menuItem.id)) ??
      { ...newStockItemForMenuItem(menuItem, now), preferredLocation: locations[0] };
    if (!byId.has(stockItem.id)) {
      toCreate.push(stockItem);
      byId.set(stockItem.id, stockItem);
      byName.set(normalizeName(stockItem.name), stockItem);
      isNew = true;
    }
  }
  const entry = seededItems.get(stockItem.id) ?? { item: stockItem, menuNames: [], isNew };
  entry.menuNames.push(menuItem.name_en);
  seededItems.set(stockItem.id, entry);
}

const date = addisDateKey();
const newEntries: StockLedgerEntry[] = [];
let alreadySeeded = 0;
for (const { item } of seededItems.values()) {
  for (const location of locations) {
    const id = `sled-seed-${locationSlug(location)}-${item.id}`;
    if (ledgerIds.has(id)) {
      alreadySeeded++;
      continue;
    }
    const quantity = qtyFor[location];
    const unitPrice = Number(item.purchasePrice) || 0;
    newEntries.push({
      id,
      type: "OPENING_BALANCE",
      date,
      itemId: item.id,
      itemName: item.name,
      category: item.category,
      location,
      quantity,
      unit: item.baseUnit,
      unitPrice,
      totalCost: Math.round(quantity * unitPrice * 100) / 100,
      enteredBy: user?.name ?? "Opening stock seed",
      notes: "Opening stock seed (bar)",
      referenceNo: `OB-SEED-${locationSlug(location).toUpperCase()}`,
      transactionAt: now,
      quantityIn: quantity,
      quantityOut: 0,
      immutable: true,
    });
  }
}

// --- report ----------------------------------------------------------------

console.log(`\nBar menu items: ${barMenu.length} → ${seededItems.size} stock items`);
console.log(`  stock items to create: ${toCreate.length}`);
console.log(`  opening balances to post: ${newEntries.length}  (already seeded, skipped: ${alreadySeeded})`);
console.log(`  locations: ${locations.map((l) => `${l} × ${qtyFor[l]}`).join(", ")}\n`);
for (const { item, menuNames, isNew } of [...seededItems.values()].sort((a, b) => a.item.name.localeCompare(b.item.name))) {
  const posting = newEntries.filter((e) => e.itemId === item.id).map((e) => `${e.location} +${e.quantity}`);
  const linkNote = menuNames.length > 1 || menuNames[0] !== item.name ? `  ← menu: ${menuNames.join(", ")}` : "";
  console.log(
    `  ${isNew ? "NEW " : "    "}${item.name} [${item.id}, ${item.baseUnit}]  ${posting.join(", ") || "already seeded"}${linkNote}`,
  );
}

if (!apply) {
  console.log("\nDry run: nothing was written. Add --apply to write.");
  process.exit(0);
}
if (toCreate.length === 0 && newEntries.length === 0) {
  console.log("\nNothing to write.");
  process.exit(0);
}

// --- write (same stores the app writes) -------------------------------------

for (const batch of chunks(toCreate, 500)) {
  await api("PUT", "/modules/stock-items/records", { records: batch, removedIds: [] });
  await api("PUT", "/inventory/items", {
    rows: batch.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      base_unit: item.baseUnit,
      purchase_price: item.purchasePrice,
      selling_price: item.sellingPrice,
      vip_selling_price: item.vipSellingPrice ?? null,
      vvip_selling_price: item.vvipSellingPrice ?? null,
      standard_cost: item.standardCost ?? null,
      reorder_level: item.reorderLevel,
      preferred_location: item.preferredLocation,
      supplier_name: item.supplierName ?? null,
      conversions: item.conversions ?? [],
      track_batch_expiry: Boolean(item.trackBatchExpiry),
      notes: item.notes ?? null,
      opening_stock: item.currentStock,
      active: true,
    })),
  });
}
console.log(`\n✔ Created ${toCreate.length} stock items`);

for (const batch of chunks(newEntries, 500)) {
  await api("PUT", "/modules/stock-ledger/records", { records: batch, removedIds: [] });
  await api("POST", "/inventory/ledger", {
    rows: batch.map((entry) => ({
      id: entry.id,
      entry_type: entry.type,
      entry_date: entry.date,
      item_id: entry.itemId ?? null,
      item_name: entry.itemName,
      category: entry.category ?? null,
      location: String(entry.location),
      quantity: entry.quantity,
      unit: entry.unit,
      unit_price: entry.unitPrice ?? null,
      total_cost: entry.totalCost,
      quantity_in: entry.quantityIn ?? 0,
      quantity_out: entry.quantityOut ?? 0,
      entered_by: entry.enteredBy,
      notes: entry.notes ?? null,
      reference_no: entry.referenceNo ?? null,
      transaction_at: entry.transactionAt,
      immutable: true,
    })),
  });
}
console.log(`✔ Posted ${newEntries.length} opening balances`);
console.log('\nNext: check Stock → Main Bar / VIP Bar, then press "Integrate with POS" on the Stock page.');
